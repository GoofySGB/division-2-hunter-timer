import {maskThumbnails} from './mask-thumbnails.js?v=2';
import {MANHUNTS} from './manhunt-data.js?v=1';
const $=id=>document.getElementById(id);
let completed={};
try{completed=JSON.parse(localStorage.getItem('division2-hunter-planner-v1'))?.collected||{}}catch{}
const make=(tag,text,cls)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node};
function render(){
 const list=$('manhuntList');list.replaceChildren();
 $('manhuntCount').textContent=MANHUNTS.filter(h=>completed[h.mask]).length+' / '+MANHUNTS.length+' collected';
 const all=$('manhuntCompleteAll'),count=MANHUNTS.filter(h=>completed[h.mask]).length;
 all.checked=count===MANHUNTS.length;all.indeterminate=count>0&&count<MANHUNTS.length;
 for(const h of MANHUNTS){
  const card=make('article',null,'panel manhunt-card');card.classList.toggle('collected',completed[h.mask]===true);
  card.append(make('span','LEGACY MANHUNT · ANY GAME TIME','eyebrow'));
  const heading=make('div',null,'manhunt-card-heading'),intro=make('div');
  intro.append(make('h3',h.mask),make('p',h.target,'manhunt-target'),make('p',h.mission));
  heading.append(intro,maskThumbnails([h.mask]));
  card.append(heading,make('strong',h.difficulty,'manhunt-difficulty'));
  const steps=make('ol');for(const text of h.steps)steps.append(make('li',text));card.append(steps,make('p',h.note,'muted'));
  const label=make('label',null,'mask-check'),check=make('input');check.type='checkbox';check.checked=completed[h.mask]===true;
  check.onchange=()=>document.dispatchEvent(new CustomEvent('hunter:complete',{detail:{mask:h.mask,checked:check.checked}}));
  label.append(check,make('span',h.mask+' completed'));card.append(label);
  const guide=make('a','Mission walkthrough ↗');guide.href=h.guide;guide.target='_blank';guide.rel='noopener';card.append(guide);list.append(card);
 }
}
$('manhuntCompleteAll').onchange=()=>document.dispatchEvent(new CustomEvent('hunter:complete-manhunts',{detail:$('manhuntCompleteAll').checked}));
document.addEventListener('hunter:progress',e=>{completed=e.detail||{};render()});
window.addEventListener('storage',e=>{if(e.key==='division2-hunter-planner-v1'){try{completed=JSON.parse(e.newValue)?.collected||{}}catch{completed={}}render()}});
render();document.dispatchEvent(new Event('hunter:progress-request'));
