'use strict';
const {calculate,examples,round,compatibility,sampleProfile}=RealityModel;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cash=(n,exact=Math.abs(n)>0 && Math.abs(n)<1)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:exact?2:0,minimumFractionDigits:exact?2:0}).format(Math.abs(n)<.005?0:n);
const wage=n=>cash(n,!Number.isInteger(n))+'/hr';
const shapes={
  play:'<circle cx="12" cy="12" r="9.5"/><path d="m10 8 6 4-6 4Z"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.3 9a2.8 2.8 0 1 1 4.3 2.4C12.4 12 12 12.5 12 13.7M12 17h.01"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-5m0-3h.01"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  edit:'<path d="m3 21 5-1 12-12c3-3-1-7-4-4L4 16l-1 5ZM14 6l4 4"/>',
  adjust:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.3"/><circle cx="15" cy="17" r="2.3"/>',
  more:'<g fill="currentColor" stroke="none"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></g>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M7 3v4M17 3v4"/>',
  clock:'<circle cx="12" cy="12" r="9.3"/><path d="M12 7v5l3 2"/>',
  trophy:'<path d="M6 3h12v5c0 5-2.7 8-6 8s-6-3-6-8V3Zm0 2H2v2c0 3 2 5 5 5m11-7h4v2c0 3-2 5-5 5m-5 4v4m-5 1h10"/>',
  check:'<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12.2 3 3 6-6.2"/>',
  alert:'<circle cx="12" cy="12" r="9.5"/><path d="M12 7v6m0 3.5h.01"/>',
  wallet:'<path d="M20 8V6a2 2 0 0 0-2-2H5a2.5 2.5 0 0 0 0 5h15a1 1 0 0 1 1 1v9c0 1-1 2-2 2H5a2.5 2.5 0 0 1-2.5-2.5v-12M21 13h-4a2 2 0 1 0 0 4h4"/>',
  reset:'<path d="M3 4v6h6M4 9a8.8 8.8 0 1 1 .6 8"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15 4.5V4a1.5 1.5 0 0 0-1.5-1.5H4.5a2 2 0 0 0-2 2v9A1.5 1.5 0 0 0 4 15h.5"/>',
  remove:'<path d="M5 12h14"/>',
  trash:'<path d="M3 6h18M9 6V3h6v3m-10 0 1 13q0 2 2 2h8q2 0 2-2l1-13M10 10v7m4-7v7"/>',
  home:'<path d="M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9"/>',
  bars:'<path d="M4 20v-7m8 7V4m8 16V9"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  note:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.5m11 0h.5"/>',
  target:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/>',
  bag:'<rect x="3" y="7" width="18" height="14" rx="2.5"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 12c4 2 14 2 18 0M12 12v3"/>'
};
function icon(key,size=18){
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shapes[key]}</svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon,el.dataset.icon==='down'?16:19));
const logos={
  google:'<svg viewBox="0 0 24 24"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.09-1.92 3.28-4.74 3.28-8.09Z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23"/><path fill="#fbbc05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11.1 11.1 0 0 0 0 9.88Z"/><path fill="#ea4335" d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15C17.44 2.08 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9c.87-2.6 3.3-4.53 6.16-4.53Z"/></svg>',
  figma:'<svg viewBox="0 0 30 30"><path fill="#f24e1e" d="M15 0h-5a5 5 0 0 0 0 10h5Z"/><path fill="#ff7262" d="M15 0h5a5 5 0 0 1 0 10h-5Z"/><path fill="#a259ff" d="M15 10h-5a5 5 0 0 0 0 10h5Z"/><circle cx="20" cy="15" r="5" fill="#1abcfe"/><path fill="#0acf83" d="M15 20h-5a5 5 0 1 0 5 5Z"/></svg>',
  microsoft:'<svg viewBox="0 0 30 30"><path fill="#f35325" d="M1 1h13.3v13.3H1z"/><path fill="#81bc06" d="M15.7 1H29v13.3H15.7z"/><path fill="#05a6f0" d="M1 15.7h13.3V29H1z"/><path fill="#ffba08" d="M15.7 15.7H29V29H15.7z"/></svg>'
};
function logo(o,small=false){
  const key=o.company.toLowerCase();
  return `<span class="logo ${small?'mini':''} ${key==='figma'?'figma':''}" aria-hidden="true">${Object.hasOwn(logos,key)?logos[key]:esc(o.company.slice(0,1).toUpperCase())}</span>`;
}
function cityClass(city){
  if(/new york|nyc|brooklyn|manhattan/i.test(city))return 'ny';
  if(/san francisco|bay area|^sf\b/i.test(city))return 'sf';
  if(/seattle|redmond|bellevue/i.test(city))return 'sea';
  return 'custom';
}
const STORE='reality-check:saved:v1';
let db=examples(),local=true;
try{
  const data=JSON.parse(localStorage.getItem(STORE));
  if(data?.budget && Array.isArray(data.offers)&&Array.isArray(data.selected)) db=data;
}catch{ local=false; }
db.profile={...sampleProfile(),...db.profile};
let page='compare',section='summary',unit='total',toastTimer;
const modal=$('#modal'),popup=$('#popup');
const get=id=>db.offers.find(o=>o.id===id);
const selected=()=>db.selected.map(get).filter(Boolean);
const stats=o=>calculate(o,db.budget);
const act=(label,action,kind='secondary',key='',id='')=>`<button type="button" class="${kind}" data-action="${action}" data-id="${esc(id)}">${key?icon(key):''}${label}</button>`;
function toast(text){
  const node=$('#toast');
  node.textContent=text;node.classList.add('show');clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>node.classList.remove('show'),3200);
}
function save(message){
  try{localStorage.setItem(STORE,JSON.stringify(db));local=true;}catch{local=false;}
  render();
  toast(local?message:'Storage unavailable. Edits last until this tab closes.');
}
function titleBlock(){
  const compare=page==='compare';
  return `<div class="titlebar">
    <div><h1>${compare?'Reality Check':'Saved offers'}</h1>
    <p>${compare?(db.profile.custom?'Compare each offer against your budget and preferences.':'Match scores use a sample profile. Add yours to personalize them.'):'Choose up to three internships to compare side by side.'}</p></div>
    <div class="actions">${compare?act('My profile','budget','secondary','adjust'):act('Compare ('+selected().length+')','compare','secondary','bars')}${act('Add offer','add','primary','plus')}</div>
  </div>`;
}

const keys=['Savings','Housing','Other costs','Taxes'];
function allocation(m){
  const parts=[Math.max(m.savings,0),m.rent,m.other,m.withheld];
  const total=parts.reduce((a,b)=>a+b,0);
  return `<div class="bar" role="img" aria-label="${parts.map((n,i)=>keys[i]+' '+cash(n)).join(', ')}">${parts.map((n,i)=>n>0?`<span class="seg seg${i}" style="flex:${n/total*100}" title="${keys[i]} · ${cash(n)}"></span>`:'').join('')}</div>`;
}
function card(o,top){
  const m=stats(o);
  return `<article class="card">
    <div class="sky ${cityClass(o.city)}">${matchButton(o)}
      <button class="dots plain" data-action="menu" data-id="${esc(o.id)}" aria-label="Options for ${esc(o.company)}" aria-haspopup="menu">${icon('more',20)}</button>
    </div>
    <div class="inside">
      <div class="employer">${logo(o)}<div><h2>${esc(o.company)}</h2><p>${esc(o.role)}</p></div></div>
      <div class="meta"><span>${icon('pin',16)}${esc(o.city)}</span><b></b><span>${wage(o.wage)}</span><b></b><span>${o.weeks} ${o.weeks===1?'week':'weeks'}</span></div>
      <div class="result">
        <div class="quiet">${m.savings<0?'Estimated shortfall':'Estimated savings'} <button type="button" data-action="help" class="plain" aria-label="How estimated savings are calculated">${icon('info',16)}</button></div>
        <div class="value"><strong class="${m.savings<0?'negative':''}">${cash(m.savings)}</strong>${top?`<span class="tag">${icon('trophy',15)}Most savings</span>`:''}</div>
        ${allocation(m)}
        <button data-action="cash" class="cashline plain ${m.cashGap>0?'gap':''}">${m.cashGap>0?icon('alert',17)+cash(m.cashGap)+' short before payday':icon('check',17)+'Upfront costs covered'}</button>
      </div>
    </div>
    <button class="open-card" data-action="edit" data-id="${esc(o.id)}" aria-label="Edit ${esc(o.company)} offer"></button>
  </article>`;
}
function summary(){
  const entries=selected(),best=Math.max(...entries.map(o=>stats(o).savings));
  return `<section class="grid" aria-label="Selected internship offers">${entries.map(o=>card(o,entries.length>1&&best>0&&stats(o).savings===best)).join('')}
    ${entries.length<3?`<div class="missing">${act('Add an offer','add','secondary','plus')}${db.offers.length>entries.length?act('Choose a saved offer','saved','textbtn'):''}</div>`:''}
    </section>${entries.length?`<div class="legend">${keys.map((k,i)=>`<span><i class="seg${i}"></i>${k}</span>`).join('')}</div>
    <section class="analysis" id="analysis">${analysis()}</section>`:''}`;
}
function saved(){
  return `<div class="list">${db.offers.map(o=>{
    const on=db.selected.includes(o.id);
    return `<div class="savedrow"><div class="employer">${logo(o)}<div><h2>${esc(o.company)}</h2><p>${esc(o.role)} · ${esc(o.city)}</p></div></div>
      ${matchButton(o,true)}<div><small>${wage(o.wage)} · ${o.weeks} weeks</small><strong>${cash(stats(o).savings)} saved</strong></div>
      <div class="actions">${act(on?'Comparing':'Compare',on?'remove':'select',on?'secondary selected':'secondary',on?'check':'plus',o.id)}<button class="plain dots" data-action="menu" data-id="${esc(o.id)}" aria-label="Options for ${esc(o.company)}">${icon('more',22)}</button></div>
    </div>`;
  }).join('')||'<div class="missing">There are no saved offers yet.</div>'}</div>`;
}
function render(){
  $('.avatar span').textContent=db.profile.custom&&!db.profile.name?'ME':profileName().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase();
  $('#main').innerHTML=titleBlock()+(page==='compare'?summary():saved());
  initScenarios();
  for(const p of ['compare','saved'])$('#'+p).setAttribute('aria-current',p===page?'page':'false');
}
function tabset(name,opts,current,cls){
  return `<div class="${cls}">${opts.map(([id,label])=>`<button type="button" data-action="${name}" data-id="${id}" aria-pressed="${current===id}" class="plain">${label}</button>`).join('')}</div>`;
}
const timeline=[['total','Full term'],['month','Monthly'],['week','Weekly']];
const sections=[['summary','Cost breakdown'],['upfront','Upfront costs'],['scenario','What if?']];
function analysis(){
  return `<div class="switchrow">${tabset('section',sections,section,'sections')}
    ${section==='summary'?tabset('unit',timeline,unit,'units'):act('My budget','budget','secondary compact','adjust')}</div>
    ${section==='scenario'?scenario():comparisonTable()}`;
}
function dataRows(o,mode,period){
  const m=stats(o),b=db.budget;
  const factor=period==='week'?o.weeks:period==='month'?m.months:1;
  const amount=n=>cash(n/factor);
  const hr=n=>cash(n,true)+'/hr';
  if(mode==='upfront')return [
    ['Time to first pay',o.firstPay+(o.firstPay===1?' week':' weeks'),'clock'],
    ['Rent due',cash(m.firstRent),'home'],
    ['Refundable deposit',cash(m.deposit)],
    ['Moving expenses',cash(o.move)],
    ['Living costs until payday',cash(m.living)],
    ['Stipend paid in advance',cash(-m.advance)],
    ['Cash needed upfront',cash(m.upfront),'wallet','subtotal'],
    ['Cash available',cash(b.cash)],
    ['Cash gap',cash(m.cashGap),'',m.cashGap?'negative total':'positive total']
  ];
  return [
    ['Gross pay',amount(m.gross),'note'],
    ['Estimated taxes ('+o.tax+'%)',amount(-m.withheld)],
    ['Take-home pay',amount(m.net),'wallet','subtotal'],
    ['Net stipend',amount(o.stipend)],
    ['Housing',amount(m.rent),'home','line'],
    ['Food',amount(m.food)],
    ['Transportation',amount(m.transit)],
    ['Personal spending',amount(m.personal)],
    ['Recurring bills',amount(m.bills)],
    ['Moving expenses',amount(o.move)],
    ['Total expenses',amount(m.expenses),'bag','subtotal'],
    ['Estimated savings',amount(m.savings),'',m.savings<0?'negative total':'positive total'],
    ['Savings vs. goal',amount(m.goalDelta),'target'],
    ['Break-even wage',hr(m.breakEven),'clock','line'],
    ['Wage to reach goal',hr(m.goalWage)]
  ];
}
function comparisonTable(){
  const entries=selected(),rows=entries.map(o=>dataRows(o,section,unit)),up=section==='upfront';
  const note=up?'Rent is due at the start of each four-week period. The deposit is returned after the internship. Only stipends received before move-in reduce upfront costs.':'Monthly amounts use four weeks. Weekly and monthly figures spread one-time costs, stipends and your goal across the internship. Values are rounded for display.';
  return `<div class="tablewrap" tabindex="0" role="region" aria-label="Offer details"><table>
    <thead><tr><th scope="col">${up?'Before your first paycheck':'Category'}</th>${entries.map(o=>`<th scope="col"><span>${logo(o,true)}${esc(o.company)}</span></th>`).join('')}</tr></thead>
    <tbody>${rows[0].map(([label,,symbol,cls],i)=>{
      const tax=label.startsWith('Estimated taxes');
      return `<tr class="${cls?.split(' ').includes('total')?'total':cls||''}"><th scope="row"><span>${symbol?icon(symbol,17):''}${tax?'Estimated taxes':label}</span></th>${rows.map(data=>`<td class="${data[i][3]||''}">${tax?`<small>${data[i][0].split(' ')[2]}</small> `:''}${data[i][1]}</td>`).join('')}</tr>`;
    }).join('')}</tbody>
    </table></div><div class="explain"><p>${note}</p>${act('Export CSV','export','textbtn','download')}</div>`;
}
function scenario(){
  return `<div class="sim"><h2>What if your housing changed?</h2><p>Try splitting rent or living rent-free. Your rent limit accounts for both your savings goal and your cash before payday. It assumes the deposit stays fixed for the selected arrangement.</p>
    <div class="simgrid">${selected().map(o=>`<div class="testoffer" data-offer="${esc(o.id)}">
      <h3>${logo(o,true)}${esc(o.company)}</h3>
      ${housingOptions(o.housing,o.id)}
      <label>Rent per 4 weeks before splitting<input type="number" name="rent" min="0" max="99999" step="0.01" required value="${o.rent}"></label>
      <div class="outcome" aria-live="polite"></div>${act('Apply to offer','apply','secondary compact','',o.id)}
    </div>`).join('')}</div></div>`;
}
function whatIf(box,apply=false){
  const o=get(box.dataset.offer),field=box.querySelector('input'),housing=box.querySelector('select').value;
  field.disabled=housing==='free';
  const out=box.querySelector('.outcome');
  if(!field.validity.valid){out.textContent='Enter a valid monthly rent.';if(apply)field.reportValidity();return;}
  const changed={...o,housing,rent:field.disabled?o.rent:Number(field.value)},m=stats(changed);
  if(apply){Object.assign(o,changed);save('Housing updated');return;}
  const fit=compatibility(changed,db.budget,db.profile);
  const diff=round(m.savings-stats(o).savings);
  const advice = m.rentLimit < 0
    ? 'Even at $0 rent, check your '+m.limitReason+'.'
    : 'Keep your share of rent at or below '+cash(m.rentLimit)+' every four weeks. Your '+m.limitReason+' sets the limit.';
  out.innerHTML=`<strong>${cash(m.savings)} saved · ${fit.score}% match</strong><span>${diff===0?'Same savings':cash(Math.abs(diff))+(diff>0?' more':' less')} · ${m.cashGap?cash(m.cashGap)+' short upfront':'Upfront costs covered'}</span><p class="limit">${advice}</p>`;
}
function drawAnalysis(){
  if($('#analysis'))$('#analysis').innerHTML=analysis();
  initScenarios();
}
function initScenarios(){document.querySelectorAll('.testoffer').forEach(box=>whatIf(box));}


function field(label,name,value,unit='$',max=99999,min=0,step=.01){
  const text=unit==='text';
  return `<label>${label}<span class="field">${unit==='$'?'<span>$</span>':''}<input aria-label="${label}" name="${name}" required value="${esc(value)}" ${text?'type="text" maxlength="60" pattern=".*\\S.*"':'type="number" step="'+step+'" min="'+min+'" max="'+max+'" inputmode="decimal"'}>${unit!=='$'&&!text?`<span>${unit}</span>`:''}</span></label>`;
}
function options(label,name,current,values){
  return `<label>${label}<select name="${name}">${values.map(([val,text])=>`<option value="${esc(val)}" ${val===current?'selected':''}>${esc(text)}</option>`).join('')}</select></label>`;
}
function housingOptions(value){
  return options('Housing arrangement','housing',value,[['rent','Pay full rent'],['split','Split rent and deposit 50/50'],['free','Live rent-free']]);
}
function replaceChoice(id){
  if(db.selected.length<3)return '';
  return options('Replace in comparison', 'swap', db.selected[2], [...selected().map(o=>[o.id,o.company+' · '+o.city]),...(id?[]:[['none','Save without comparing']])])+'<p class="hint">Replaced offers stay in Saved offers.</p>';
}
function show(title,body,button,submit,danger=false,preview=null){
  modal.innerHTML=`<form id="editor">
    <div class="dialoghead"><h2 id="dialogTitle">${esc(title)}</h2><button type="button" class="plain dots" data-action="close" aria-label="Close">${icon('close',22)}</button></div>
    <div class="contents">${body}</div>
    <div class="dialogfoot">${preview?'<div id="estimate" aria-live="polite"></div>':''}
      <div class="actions">${submit?act('Cancel','close'):''}<button class="primary ${danger?'danger':''}" type="submit">${button}</button></div>
    </div></form>`;
  const form=$('#editor');
  function values(){
    return Object.fromEntries([...form.elements].filter(el=>el.name).map(el=>[el.name,el.type==='number'?Number(el.value):el.value.trim()]));
  }
  form.onsubmit=e=>{ e.preventDefault();const v=values();modal.close();if(submit)submit(v); };
  if(preview){
    form.oninput=()=>preview(values(),form);
    form.oninput();
  }
  modal.showModal();
  modal.querySelector('.contents').scrollTop=0;
}
const priorities=[['balanced','Balanced weighting'],['savings','Savings goal'],['cash','Upfront cash'],['pay','Hourly pay'],['schedule','Schedule'],['city','Location']];
function profileName(){
  return db.profile.name.trim() || 'My profile';
}
function matchButton(o,mini=false){
  const {score}=compatibility(o,db.budget,db.profile);
  return `<button type="button" class="match ${mini?'smallmatch':''}" data-action="score" data-id="${esc(o.id)}"
    aria-label="${esc(o.company)} compatibility score ${score} out of 100. Show breakdown">
    <span class="ring" style="--progress:${score}%"></span>${score}% match ${icon('info',15)}</button>`;
}
function editBudget(){
  const b=db.budget,p=db.profile;
  const cities=[...new Set(db.offers.map(o=>o.city))];
  const body=`<p class="hint privacy">${p.custom?'Your profile stays in this browser.':'Start with the sample budget or replace it with your own numbers.'} Scores update as you type.</p>
    <div class="profile-preview" id="budgetList" aria-live="polite"></div>
    <div class="fields">
      <label>First name (optional)<input autocomplete="off" type="text" name="name" maxlength="36" placeholder="Your name" value="${p.custom?esc(p.name):''}"></label>
      <label>Preferred city (optional)<input type="text" name="city" maxlength="60" list="cities" placeholder="Any city" value="${esc(p.city)}"></label>
    </div>
    <datalist id="cities">${cities.map(city=>`<option value="${esc(city)}"></option>`).join('')}</datalist>
    <h3>My budget</h3>
    <div class="fields">
      ${field('Cash before first paycheck','cash',b.cash,'$',1000000)}
      ${field('Savings goal for the term','goal',b.goal,'$',1000000)}
      ${field('Bills per 4 weeks','bills',b.bills)}
      ${field('Personal costs per 4 weeks','personal',b.personal)}
    </div>
    <p class="hint">Set rent, transportation and food on each offer.</p>
    <h3>What I’m looking for</h3>
    <div class="fields">
      ${field('Minimum hourly pay','minPay',p.minPay,'$',5000)}
      ${field('Max hours per week','maxHours',p.maxHours,'hrs',168,1,.5)}
      ${field('Max internship length','maxWeeks',p.maxWeeks,'weeks',52,1,1)}
      ${options('Top priority', 'priority',p.priority,priorities)}
    </div>
    <p class="hint">Choosing a priority doubles its weight. Leave the city blank to exclude location. Your answers are stored only in this browser.</p>`;
  const split=({cash,goal,bills,personal,...profile})=>({budget:{cash,goal,bills,personal},profile:{...profile,custom:true}});
  show('My profile',body,'Save profile',v=>{
    Object.assign(db,split(v));
    save('Profile saved. All scores updated.');
  },false,(v,form)=>{
    const {budget,profile}=split(v);
    const cityChoice=form.elements.priority.querySelector('[value="city"]');
    cityChoice.disabled=!profile.city;
    if(cityChoice.disabled && profile.priority==='city')profile.priority=form.elements.priority.value='balanced';
    const target=$('#budgetList');
    const offers=selected().length?selected():db.offers.slice(0,3);
    if(form.querySelector(':invalid')){
      target.textContent='Complete the highlighted fields to preview your scores.';
      $('#estimate').textContent='Check the required fields';
      return;
    }
    const ranked=offers.map(o=>({o,fit:compatibility(o,budget,profile),m:calculate(o,budget)}));
    const best=Math.max(...ranked.map(r=>r.fit.score));
    target.innerHTML=ranked.map(({o,fit,m})=>`<div class="previewcell ${fit.score===best?'leading':''}">
      <span>${esc(o.company)}</span><b>${fit.score}%</b>
      <small>${m.cashGap?cash(m.cashGap)+' gap':'Upfront covered'}</small></div>`).join('');
    const leaders=ranked.filter(r=>r.fit.score===best);
    $('#estimate').textContent=leaders.length>1?`${leaders.length} tied at ${best}%`:leaders.length?`${leaders[0].o.company} · ${best}% match`:'Add an offer to get a score';
  });
}
function showScore(o){
  const b=db.budget,p=db.profile,m=stats(o);
  const {parts,weights,score}=compatibility(o,b,p);
  const evidence={
    savings:`${cash(m.savings)} saved toward ${cash(b.goal)}`,
    cash:`${cash(b.cash)} available · ${cash(m.upfront)} needed`,
    pay:`${wage(o.wage)} offered · ${wage(p.minPay)} minimum`,
    schedule:`${o.hours} of ${p.maxHours} hrs/week · ${o.weeks} of ${p.maxWeeks} weeks`,
    city:`${o.city} · You prefer ${p.city}`
  };
  const scoreRows=parts.map(k=>`<div class="factor">
    <div><b>${k.label}</b><span>${round(k.earned).toLocaleString('en-US')} / ${k.weight} pts</span></div>
    <progress aria-label="${k.label}" max="1" value="${k.ratio}"></progress>
    <small>${esc(evidence[k.key])}</small></div>`).join('');
  const scenario=compatibility({...o,housing:'split'},b,p).score;
  let tip=m.cashGap?`You’d need another ${cash(m.cashGap)} before payday.`:
    m.savings<b.goal?`You’re ${cash(-m.goalDelta)} below your savings goal.`:
    'Your budget covers move-in and meets your savings goal.';
  if(o.housing==='rent'&&scenario>score)tip+=` Splitting rent and the deposit would bring this offer to ${scenario}%.`;
  const profile=p.custom?'Your profile':'Sample profile';
  show('Compatibility score',`<div class="scorehead">${logo(o)}<div><h3>${esc(o.company)}</h3><p>${profile} · ${esc(o.city)}</p></div><strong>${score}%</strong></div>
    <p class="scoretip">${tip}</p>
    ${scoreRows}
    <p class="hint">The score divides earned points by ${weights} available points. Savings, cash and pay earn proportional credit. Hours and weeks each count for half the schedule points. ${p.city?'City matches by name.':'Location is excluded.'} A top priority counts twice. Only fully met targets get 100%.</p>
    <p class="hint">This measures how well the offer fits your preferences. It doesn’t predict hiring chances.</p>`,
    'Edit profile',()=>editBudget());
}


function editOffer(source,copy=false){
  const edit=source&&!copy;
  const o=source||{company:'',role:'Software Engineer Intern',city:'',wage:30,hours:40,weeks:12,tax:20,firstPay:2,stipend:0,timing:'payday',housing:'rent',rent:1200,deposit:600,food:400,transit:100,move:300};
  show(edit?'Edit offer':copy?'Duplicate offer':'Add an offer',`
    ${edit?'':'<p>Start with these example costs and adjust them for your offer.</p>'}
    <div class="fields">${field('Company','company',o.company,'text')}${field('City and state','city',o.city,'text')}</div>
    ${field('Role','role',o.role,'text')}
    <h3>Pay and benefits</h3>
    <div class="fields">
    ${field('Hourly pay','wage',o.wage,'$',5000)}
    ${field('Hours per week','hours',o.hours,'hrs',168,1,.5)}
    ${field('Internship length','weeks',o.weeks,'weeks',52,1,1)}
    ${field('Estimated withholding','tax',o.tax,'%',99)}
    ${field('First paycheck after','firstPay',o.firstPay,'weeks',12,1,1)}
    ${field('Total stipend after tax','stipend',o.stipend,'$',1000000)}
    </div>
    ${options('When is the stipend paid?','timing',o.timing,[['payday','With or after the first paycheck'],['advance','Before move-in']])}
    <p class="hint">Use a combined withholding estimate from payroll. Enter the net amount of any housing or relocation benefit.</p>
    <h3>Living costs</h3>
    ${housingOptions(o.housing)}
    <div class="fields">
      ${field('Rent per 4 weeks','rent',o.rent)}
      ${field('Refundable deposit','deposit',o.deposit)}
      ${field('Food per 4 weeks','food',o.food)}
      ${field('Transit per 4 weeks','transit',o.transit)}
    </div>
    ${field('One-time moving expenses','move',o.move)}
    <p class="hint">Enter full rent and deposit before any split. Living rent-free removes both. Rent is prorated for partial periods.</p>
    ${edit?'':replaceChoice('')}`,edit?'Save changes':'Save offer',v=>{
      const {swap,...data}=v;
      if(edit) Object.assign(source,data);
      else {
        data.id='offer-'+Date.now();
        db.offers.push(data);
        if(swap!=='none'){
          if(swap)db.selected[db.selected.indexOf(swap)]=data.id;
          else db.selected.push(data.id);
          page='compare';
        }else page='saved';
      }
      save(edit?'Offer updated':'Offer saved');
    },false,(v,form)=>{
      for(const k of ['rent','deposit'])form.elements[k].disabled=v.housing==='free';
      const m=calculate(v,db.budget);
      $('#estimate').textContent=form.querySelector(':invalid')&&(!v.hours||!v.weeks||v.tax>=100)?'Check pay and duration':cash(m.savings)+' saved · '+cash(m.upfront)+' upfront · '+compatibility(v,db.budget,db.profile).score+'% match';
    });
}
function help(){
  show('How it works',`<div class="instructions">
    <p>This independent student prototype uses fictional offers. Edit a card or add your own offer, then enter your cash, bills and savings goal in <b>My profile</b>. Select a match score to see which goals are met. Try <b>Quick demo</b> to see how a roommate changes the comparison without editing your data.</p>
    <h3>Estimated savings</h3>
    <p>Hourly pay × hours a week × weeks gives gross pay. We deduct your estimated withholding, add the net stipend, then subtract housing, food, transit, personal spending, bills and moving expenses.</p>
    <p>The bar divides total funds before withholding among savings, rent, other costs and taxes. If costs exceed funds, the bar shows the outflows and the negative total shows the shortfall.</p>
    <h3>Before the first paycheck</h3>
    <p>We add rent due, the refundable deposit, moving expenses and living costs before payday, then deduct any advance stipend. A warning means that amount exceeds your available cash. Your starting cash and returned deposit don’t count toward savings.</p>
    <h3>Timing and pay</h3>
    <p>A month here is four weeks. Rent is paid in advance and prorated for partial periods. Other expenses accrue weekly until the internship ends. The calculation assumes a flat wage for every hour. The break-even rate is the lowest hourly wage that covers expenses after the stipend and estimated withholding.</p>
    <p>These are planning estimates. Example tax percentages and rents are illustrative. Use your own numbers and confirm withholding, pay dates and reimbursements with payroll.</p>
    <h3>Where your data goes</h3>
    <p>${local?'Edits are stored only in this browser. They don’t sync to your Handshake account.':'Browser storage is unavailable. Changes will disappear when the page closes.'} Use the profile menu to restore examples.</p></div>`,'Got it');
}
// Use a separate copy of the examples so replaying the tour cannot change saved offers.
let demoTimer;
function playDemo(){
  const sample=examples();
  const b={...sample.budget,cash:2800,goal:12000};
  const p={...sample.profile,city:'New York'};
  const ny=sample.offers[0],split={...ny,housing:'split'};
  const before=calculate(ny,b),after=calculate(split,b);
  const match=o=>compatibility(o,b,p).score;
  const comparison=sample.offers.map(o=>`<div class="demorow">${logo(o,true)}<b>${esc(o.company)}</b>
    <span>${wage(o.wage)}</span><strong>${match(o)}%</strong></div>`).join('');
  const pages=[
    ['Compare three offers',`Jamie prefers New York, has ${cash(b.cash)} for move-in and wants to save ${cash(b.goal)}. Seattle scores highest even though San Francisco pays more.`,comparison],
    ['Check the first payday',`New York pays ${wage(ny.wage)}, but rent, the deposit and other early expenses leave Jamie ${cash(before.cashGap)} short before payday.`,
      `<div class="demorow">Cash needed<strong>${cash(before.upfront)}</strong></div><div class="demorow">Cash available<strong>${cash(b.cash)}</strong></div><div class="demorow">New York match<strong>${match(ny)}%</strong></div>`],
    ['Split rent with a roommate',`Sharing rent and the deposit frees up ${cash(after.savings-before.savings)} over the summer. Now Jamie can afford the move and hit the savings goal in New York.`,
      `<div class="demorow">Cash needed<s>${cash(before.upfront)}</s><strong>${cash(after.upfront)}</strong></div><div class="demorow">Savings<s>${cash(before.savings)}</s><strong>${cash(after.savings)}</strong></div><div class="demorow">New York match<s>${match(ny)}%</s><strong>${match(split)}%</strong></div>`]
  ];
  let i=0,playing=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  clearTimeout(demoTimer);
  modal.innerHTML=`<div class="dialoghead"><h2 id="dialogTitle">Quick demo</h2>
    <button class="plain dots" data-action="close" aria-label="Close demo">${icon('close',22)}</button></div>
    <div class="contents demo-content"><div id="demoStage" aria-live="polite"></div>
    <div class="demo-actions"><button id="demoPlay" class="textbtn"></button><button id="demoBack" class="secondary">Back</button><button id="demoNext" class="primary"></button></div></div>`;
  function draw(){
    clearTimeout(demoTimer);
    const last=i===pages.length-1;
    const [title,desc,detail]=pages[i];
    $('#demoStage').innerHTML=`<div class="sky ${i?'ny':'sea'}"></div><small>Sample profile · ${i+1} of 3</small>
      <h3>${title}</h3><p>${desc}</p><div class="demolist">${detail}</div>`;
    $('#demoPlay').textContent=last?'Replay':playing?'Pause':'Play';
    $('#demoBack').disabled=!i;
    $('#demoNext').textContent=last?'Try my profile':'Next';
    if(playing&&!last)demoTimer=setTimeout(()=>{if(modal.open&&$('#demoStage')){i++;draw();}},6400);
  }
  $('#demoPlay').onclick=()=>{if(i===2){i=0;playing=true;}else playing=!playing;draw();};
  $('#demoNext').onclick=()=>{if(i<2){i++;draw();}else{modal.close();editBudget();}};
  $('#demoBack').onclick=()=>{i=Math.max(i-1,0);playing=false;draw();};
  draw();modal.showModal();
}
modal.addEventListener('close',()=>clearTimeout(demoTimer));


function exportData(){
  const offers=selected();
  const cols=offers.map(o=>dataRows(o,section,unit));
  const rows=[['Offer',...offers.map(o=>o.company)],['City',...offers.map(o=>o.city)],['Role',...offers.map(o=>o.role)],['Withholding (%)',...offers.map(o=>o.tax)],['Compatibility (%)',...offers.map(o=>compatibility(o,db.budget,db.profile).score)],
    ...cols[0].map((row,i)=>[row[0].split(' (')[0],...cols.map(col=>col[i][1])])];
  const quote=s=>'"'+String(s).replace(/^[\s]*[=+\-@]/,m=>"'"+m).replaceAll('"','""')+'"';
  const url=URL.createObjectURL(new Blob([rows.map(row=>row.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='reality-check-'+(section==='upfront'?'upfront':unit)+'.csv';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function more(button,o){
  const active=o&&db.selected.includes(o.id);
  const items=o?[['edit','Edit offer','edit'],['copy','Duplicate offer','copy'],active?['remove','Stop comparing','remove']:['select','Compare offer','plus'],['delete','Delete offer','trash']]:
    [['budget','My profile','wallet'],['demo','Quick demo','play'],['saved','Saved offers','bag'],['reset','Restore examples','reset']];
  popup.innerHTML=(o?'':'<div class="student">'+esc(profileName())+'<small>'+(db.profile.custom?'My profile':'Sample student')+'</small></div>')+items.map(([key,label,sym])=>act(label,key,'menuitem plain',sym,o?.id)).join('');
  popup.querySelectorAll('button').forEach(b=>b.setAttribute('role','menuitem'));
  popup.hidden=false;
  popup.anchor=button;
  const r=button.getBoundingClientRect();
  popup.style.left=Math.max(10,r.right-popup.offsetWidth)+'px';
  popup.style.top=(r.bottom+popup.offsetHeight+8>innerHeight?Math.max(6,r.top-popup.offsetHeight-6):r.bottom+6)+'px';
  popup.querySelector('button').focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{
  if(popup.hidden)return;
  if(e.key==='Escape'){popup.hidden=true;popup.anchor.focus();}
  if(e.key==='Tab')popup.hidden=true;
  if(['ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();const items=[...popup.querySelectorAll('button')];
    items[(items.indexOf(document.activeElement)+(e.key==='ArrowUp'?-1:1)+items.length)%items.length].focus();
  }
});
window.addEventListener('scroll',()=>popup.hidden=true);
window.addEventListener('resize',()=>popup.hidden=true);
document.addEventListener('input',e=>{const box=e.target.closest('.testoffer');if(box)whatIf(box);});
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-action]');
  const same=button===popup.anchor&&!popup.hidden;
  popup.hidden=true;
  if(!button||same)return;
  const {action,id}=button.dataset;
  const o=get(id);
  switch(action){
    case 'menu':case 'profile':more(button,o);break;
    case 'help':help();break;
    case 'demo':playDemo();break;
    case 'score':showScore(o);break;
    case 'close':modal.close();break;
    case 'compare':case 'saved':page=action;render();window.scrollTo(0,0);break;
    case 'budget':editBudget();break;
    case 'edit':editOffer(o);break;
    case 'copy':editOffer(o,true);break;
    case 'add':editOffer();break;
    case 'cash':section='upfront';drawAnalysis();$('#analysis').scrollIntoView({block:'start',behavior:'smooth'});break;
    case 'section':section=id;drawAnalysis();$('.sections [aria-pressed=true]').focus({preventScroll:true});break;
    case 'unit':unit=id;drawAnalysis();$('.units [aria-pressed=true]').focus({preventScroll:true});break;
    case 'export':exportData();break;
    case 'apply':whatIf(button.closest('.testoffer'),true);break;
    case 'remove':db.selected=db.selected.filter(key=>key!==id);save('Offer kept in Saved offers');break;
    case 'select':
      if(db.selected.length>=3)show('Compare '+o.company,replaceChoice(id),'Replace',({swap})=>{
        db.selected[db.selected.indexOf(swap)]=id;save('Comparison updated');
      });
      else {db.selected.push(id);save('Added to comparison');}
      break;
    case 'delete':show('Delete offer?',`<p>Remove the ${esc(o.company)} offer in ${esc(o.city)} from your saved offers and comparison?</p>`,'Delete',()=>{
      db.offers=db.offers.filter(x=>x.id!==id);db.selected=db.selected.filter(x=>x!==id);save('Offer deleted');
    },true);break;
    case 'reset':show('Restore examples?','<p>This replaces your profile, offers and budget on this device with the three original examples.</p>','Restore',()=>{
      db=examples();section='summary';unit='total';page='compare';save('Examples restored');
    },true);break;
  }
});
render();

if(location.hash==='#demo')playDemo();
