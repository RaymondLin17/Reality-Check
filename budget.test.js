const test=require('node:test');
const assert=require('node:assert/strict');
const {examples,calculate}=require('./model');
const {offers,budget}=examples();
const ny=(overrides={},b={})=>calculate({...offers[0],...overrides},{...budget,...b});
test('separates wages, net stipend, spending and refundable deposit',()=>{
  const m=ny();
  assert.equal(m.gross,21600);
  assert.equal(m.net,17280);
  assert.equal(m.savings,18780-7350-1350-390-750-550);
  assert.equal(m.upfront,2450+1000+550+415);
  assert.equal(m.cashGap,1215);
});
test('timing changes the bridge amount, not final savings',()=>{
  const early=ny({timing:'advance'});
  assert.equal(early.savings,ny().savings);
  assert.equal(early.upfront,2915);
  assert.equal(early.cashGap,0);
  assert.equal(ny({stipend:8000,timing:'advance'}).upfront,0);
});
test('free housing waives deposit and makes the New York example the top saver',()=>{
  const home=ny({housing:'free'});
  assert.equal(home.savings,ny().savings+7350);
  assert.equal(home.deposit,0);
  assert.ok(home.savings>calculate(offers[2],budget).savings);
  assert.equal(ny({housing:'split'}).deposit,500);
});
test('handles delayed paychecks, short terms, and partial last months',()=>{
  assert.equal(ny({firstPay:5}).firstRent,4900);
  assert.equal(ny({weeks:2,firstPay:4}).firstRent,1225);
  assert.equal(ny({weeks:2,firstPay:4}).living,415);
  assert.equal(ny({weeks:10}).rent,6125);
});
test('starting cash only affects coverage, not earnings',()=>{
  assert.equal(ny({},{cash:50000}).savings,ny().savings);
  assert.equal(ny({},{cash:0}).cashGap,ny().upfront);
  assert.equal(ny({},{bills:200}).savings,ny().savings-300);
});
test('unpaid and fully subsidized internships work',()=>{
  assert.ok(ny({wage:0,stipend:0}).savings<0);
  assert.equal(ny({wage:0,stipend:25000}).breakEven,0);
});
test('break-even and target wages are sufficient to the cent',()=>{
  for(const offer of offers){
    const m=calculate(offer,budget);
    for(const [pay,goal] of [[m.breakEven,0],[m.goalWage,budget.goal]]){
      assert.ok(calculate({...offer,wage:pay},budget).savings>=goal);
      assert.ok(calculate({...offer,wage:pay-0.01},budget).savings<goal);
    }
  }
});
test('rent ceiling respects both goals and cash before the first paycheck',()=>{
  const tight=ny();
  assert.equal(tight.rentLimit,1235);
  assert.equal(tight.limitReason,'cash before payday');
  assert.equal(ny({rent:tight.rentLimit}).cashGap,0);
  assert.equal(ny({rent:tight.rentLimit+1}).cashGap,1);
  const funded=ny({},{cash:10000});
  assert.equal(funded.rentLimit,2413);
  assert.equal(funded.limitReason,'savings goal');
  assert.ok(ny({rent:funded.rentLimit}).goalDelta>=0);
  assert.ok(ny({rent:funded.rentLimit+1}).goalDelta<0);
  assert.ok(ny({wage:0}).rentLimit<0);
});
