import {maskThumbnails} from './mask-thumbnails.js?v=2';
import {EVENT_MASKS,cleanEventMasks} from './event-masks.js?v=2';
let completed={};try{completed=cleanEventMasks(JSON.parse(localStorage.getItem('division2-hunter-planner-v1'))?.eventMasks)}catch{}
const dateLabel=value=>new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
const make=(tag,text,cls)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node};
function render(){const host=document.getElementById('eventMaskList');host.replaceChildren();const today=new Date().toISOString().slice(0,10);
 for(const event of EVENT_MASKS){const card=make('article',null,'panel manhunt-event');card.append(make('span',today>event.ends?'EVENT ENDED · CHECKLIST KEPT':today<event.starts?'UPCOMING EVENT':'LIMITED-TIME EVENT','eyebrow'));const heading=make('div',null,'manhunt-card-heading'),intro=make('div');intro.append(make('h3',event.name+' · '+event.event),make('p',event.location+' · '+dateLabel(event.starts)+'–'+dateLabel(event.ends)));heading.append(intro,maskThumbnails([event.name]));card.append(heading,make('p',event.description),make('p','Mark this after collecting the mask. A fixed spawn location or exact spawn countdown is not confirmed; the tracker cannot detect your game.','muted'));
 const label=make('label',null,'mask-check'),check=make('input');check.type='checkbox';check.checked=completed[event.id]===true;check.onchange=()=>document.dispatchEvent(new CustomEvent('hunter:event-complete',{detail:{id:event.id,checked:check.checked}}));label.append(check,make('span',event.name+' mask collected'));card.append(label);
 const actions=make('div',null,'event-actions'),timer=make('a','Open Freeze timer'),guide=make('a',event.guideLabel||'Polar Light event guide');timer.href='https://goofysgb.github.io/division-2-timer/';guide.href=event.guide;for(const link of [timer,guide]){link.target='_blank';link.rel='noopener';actions.append(link)}card.append(actions,make('p','Event completion is saved and included in Back Up Progress.','muted'));host.append(card)}
}
document.addEventListener('hunter:event-progress',e=>{completed=cleanEventMasks(e.detail);render()});
window.addEventListener('storage',e=>{if(e.key==='division2-hunter-planner-v1'){try{completed=cleanEventMasks(JSON.parse(e.newValue)?.eventMasks)}catch{completed={}}render()}});
render();document.dispatchEvent(new Event('hunter:progress-request'));
