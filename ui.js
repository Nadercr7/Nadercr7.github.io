const one=s=>document.querySelector(s)
const theme=one('#theme')
function mode(night){
 document.documentElement.classList.toggle('night',night)
 theme.textContent=night?'Light mode':'Dark mode'
}
let pref
try{pref=localStorage.getItem('mode')}catch{}
mode(pref?pref==='dark':matchMedia('(prefers-color-scheme: dark)').matches)
theme.onclick=()=>{
 mode(!document.documentElement.classList.contains('night'))
 try{localStorage.setItem('mode',document.documentElement.classList.contains('night')?'dark':'light')}catch{}
}
for(const button of document.querySelectorAll('[data-filter]')){
 button.onclick=()=>{
  for(const b of document.querySelectorAll('[data-filter]'))b.setAttribute('aria-pressed',String(button===b))
  for(const c of document.querySelectorAll('[data-topic]'))c.hidden=button.dataset.filter!=='All'&&!c.dataset.topic.split(' ').includes(button.dataset.filter)
 }
}
const payment=one('#payment')
if(payment)payment.oninput=()=>{
 const delta=12000-Math.round(payment.valueAsNumber*100)
 one('output').textContent=payment.validity.valid&&Number.isFinite(delta)?delta===0?'Paid in full':(delta>0?'Still due ':'Overpaid ')+'$'+(Math.abs(delta)/100).toFixed(2):'Check amount'
}
