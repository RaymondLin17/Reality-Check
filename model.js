/* All inputs are fictional until edited. All dollar amounts are USD. */
(function (root) {
  'use strict';
  const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
  function examples() {
    const base = {role:'Software Engineer Intern', hours:40, weeks:12, firstPay:2, housing:'rent', timing:'payday'};
    return {
      profile:sampleProfile(),
      budget:{cash:3200, bills:100, personal:150, goal:8500},
      offers:[
        {...base,id:'ny',company:'Google',city:'New York, NY',wage:45,tax:20,stipend:1500,rent:2450,food:450,transit:130,move:550,deposit:1000},
        {...base,id:'sf',company:'Figma',city:'San Francisco, CA',wage:52,tax:22,stipend:1000,rent:2950,food:480,transit:115,move:450,deposit:950},
        {...base,id:'sea',company:'Microsoft',city:'Seattle, WA',wage:42,tax:18,stipend:2000,rent:1600,food:400,transit:90,move:600,deposit:700,timing:'advance'}
      ],
      selected:['ny','sf','sea']
    };
  }
  function calculate(o,b) {
    // One budget period is four weeks, with a prorated final period.
    const months = o.weeks / 4;
    const paidHours = o.hours * o.weeks;
    const gross = round(o.wage * paidHours);
    const withheld = round(gross * o.tax / 100);
    const net = round(gross - withheld);
    const income = round(net + o.stipend);
    const rentRate = o.housing==='free' ? 0 : o.housing==='split' ? o.rent/2 : o.rent;
    const deposit = o.housing==='free' ? 0 : o.housing==='split' ? round(o.deposit/2) : o.deposit;
    const rent = round(rentRate * months);
    const food = round(o.food * months);
    const transit = round(o.transit * months);
    const personal = round(b.personal * months);
    const bills = round(b.bills * months);
    const other = round(food + transit + personal + bills + o.move);
    const expenses = round(rent + other);
    const savings = round(income - expenses);
    const goalDelta = round(savings - b.goal);
    // Rent is due at the beginning of each period. Living costs accrue weekly.
    const wait = Math.min(o.firstPay,o.weeks);
    const firstRent = round(rentRate * Math.min(months,Math.ceil(wait/4)));
    const living = round((o.food + o.transit + b.personal + b.bills) * wait / 4);
    const advance = o.timing==='advance' ? o.stipend : 0;
    const upfront = round(Math.max(0,firstRent + deposit + o.move + living - advance));
    const cashGap = round(Math.max(0,upfront - b.cash));
    // The rent ceiling is for the student's own share, assuming a fixed deposit.
    const goalLimit = (income - other - b.goal) / months;
    const cashLimit = (b.cash + advance - deposit - o.move - living) / Math.min(months, Math.ceil(wait / 4));
    const rentLimit = Math.floor(Math.min(goalLimit, cashLimit) + 1e-8);
    const limitReason = goalLimit < cashLimit ? 'savings goal' : 'cash before payday';
    // Round the required wage UP to a payable cent, never down.
    const requiredWage = goal => Math.max(0,Math.ceil(100*(expenses+goal-o.stipend)/(paidHours*(1-o.tax/100))-1e-8)/100);
    return {months,paidHours,gross,withheld,net,income,rent,food,transit,personal,bills,other,expenses,savings,
      goalDelta,rentLimit,limitReason,wait,firstRent,deposit,living,advance,upfront,cashGap,breakEven:requiredWage(0),goalWage:requiredWage(b.goal)};
  }
  function sampleProfile() {
    return {name:'Jamie Lee',city:'',minPay:45,maxHours:40,maxWeeks:12,priority:'balanced',custom:false};
  }

  function cityName(value) {
    const place = value.split(',')[0].toLowerCase().trim().replace(/\s+/g,' ');
    if (['nyc','new york city'].includes(place)) return 'new york';
    if (place === 'sf') return 'san francisco';
    return place;
  }

  // Each offer is measured against the same personal targets, independently of its peers.
  function compatibility(offer,budget,profile=sampleProfile()) {
    const m = calculate(offer,budget);
    const covers = (amount,target) => target === 0 ? Number(amount>=0) :
      Math.min(1,Math.max(0,amount/target));
    const parts = [
      {key:'savings',label:'Savings goal',weight:35,ratio:covers(m.savings,budget.goal)},
      {key:'cash',label:'Upfront cash',weight:30,ratio:covers(budget.cash,m.upfront)},
      {key:'pay',label:'Hourly pay',weight:15,ratio:covers(offer.wage,profile.minPay)},
      {key:'schedule',label:'Schedule',weight:10,
        ratio:(Number(offer.hours<=profile.maxHours)+Number(offer.weeks<=profile.maxWeeks))/2}
    ];
    if (cityName(profile.city)) {
      parts.push({key:'city',label:'Location',weight:10,ratio:Number(cityName(profile.city)===cityName(offer.city))});
    }
    let weights=0, earned=0;
    for (const part of parts) {
      if (part.key===profile.priority) part.weight*=2;
      part.earned=part.weight*part.ratio;
      weights+=part.weight;
      earned+=part.earned;
    }
    const perfect=parts.every(p=>p.ratio===1);
    const score=perfect ? 100 : Math.min(99,Math.round(100*earned/weights));
    return {score,parts,weights,earned};
  }

  const model = {examples,calculate,round,sampleProfile,compatibility};
  if (typeof module!=='undefined' && module.exports) module.exports=model;
  else root.RealityModel=model;
})(globalThis);
