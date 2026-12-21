import {validateIntel} from './intel-model.js';
import {cleanSeasonTasks,weekProgress} from './seasonal-progress.js';
const $=id=>document.getElementById(id),make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
let data=null,completed={},loading=false,first=true;
try{completed=cleanSeasonTasks(JSON.parse(localStorage.getItem('division2-hunter-planner-v1'))?.seasonTasks)}catch{}
function change(ids,checked){document.dispatchEvent(new CustomEvent('hunter:season-complete',{detail:{ids,checked}}))}
function renderSeason(season,openWeeks){
 const section=make('section',null,'panel season-card'),all=season.weeks.flatMap(w=>w.tasks),count=all.filter(t=>completed[t.id]).length;
 section.append(make('span',season.status==='active'?'CURRENT SEASON':'ARCHIVED WEEKLY GUIDE','eyebrow'),make('h3',season.title),make('p',count+' / '+all.length+' published objectives completed','season-progress'));
 if(season.status==='active'){
  const latest=season.weeks.at(-1)?.number||0;
  section.append(make('p','Scout '+season.currentWeek+' is the latest published week.'+(season.totalWeeks?' '+season.weeks.length+' / '+season.totalWeeks+' weeks published.':'')));
  section.append(make('p',count===all.length&&all.length?'You’re caught up. New objectives will appear here when a guide is published.':'Activate the matching Scout in the game and complete its objectives in order.','muted'));
  if(!season.totalWeeks||latest<season.totalWeeks)section.append(make('p','Next: Scout '+(latest+1)+' · Waiting for published objectives.','next-scout'));
 }else section.append(make('p','Your weekly checks are kept here. Legacy Manhunts usually replay the finale, rather than every old scout objective.','muted'));
 for(const week of season.weeks){
  const id=season.id+':w'+week.number,progress=weekProgress(week,completed),details=make('details',null,'scout-week');details.dataset.week=id;details.open=openWeeks.has(id)||(first&&season.status==='active'&&week.number===season.currentWeek);
  details.append(make('summary',week.title+' · '+progress.done+' / '+progress.total));
  const bulk=make('label',null,'mask-check week-complete'),allCheck=make('input');allCheck.type='checkbox';allCheck.checked=progress.done===progress.total;allCheck.indeterminate=progress.done>0&&progress.done<progress.total;allCheck.onchange=()=>change(week.tasks.map(t=>t.id),allCheck.checked);bulk.append(allCheck,make('span','Scout '+week.number+' completed'));details.append(bulk);
  const tasks=make('ol',null,'scout-tasks');
  for(const task of week.tasks){const row=make('li'),label=make('label',null,'mask-check'),check=make('input');check.type='checkbox';check.checked=completed[task.id]===true;check.onchange=()=>change([task.id],check.checked);label.append(check,make('span',task.text));row.append(label);tasks.append(row)}
  const source=make('a','Objective guide ↗');source.href=week.sourceUrl;source.target='_blank';source.rel='noopener';details.append(tasks,source);section.append(details);
 }
 return section;
}
function render(){
 if(!data)return;const openWeeks=new Set([...document.querySelectorAll('.scout-week[open]')].map(n=>n.dataset.week));
 $('seasonalList').replaceChildren();$('seasonalArchive').replaceChildren();
 for(const season of data.seasons){const node=renderSeason(season,openWeeks);if(season.status==='active')$('seasonalList').append(node);else{const archive=make('details',null,'season-archive');archive.append(make('summary',season.title+' · Archived season'),node);$('seasonalArchive').append(archive)}}
 first=false;
}
async function refresh(){
 if(loading)return;loading=true;$('refreshIntel').disabled=true;
 try{const response=await fetch('data/live-intel.json',{cache:'no-store'});if(!response.ok)throw new Error('Unavailable');data=validateIntel(await response.json());render();
 const stamp=data.lastCheckedAt?new Date(data.lastCheckedAt):null,stale=stamp&&Date.now()-stamp.getTime()>48*3600000;
 $('intelStatus').textContent=(stale?'Update checks are delayed. Last successful check: ':'Updates last checked: ')+(stamp?stamp.toLocaleString():'Not yet checked')+'. New published weeks appear automatically; your checks are kept.';
 }catch{$('intelStatus').textContent=data?'Could not check for updates. Keeping the last loaded guide and your progress.':'The weekly guide could not load. Your saved progress is safe. Try Check for updates.'}
 finally{loading=false;$('refreshIntel').disabled=false}
}
$('refreshIntel').onclick=refresh;
document.addEventListener('hunter:season-progress',e=>{completed=cleanSeasonTasks(e.detail);render()});
document.dispatchEvent(new Event('hunter:progress-request'));
window.addEventListener('storage',e=>{if(e.key==='division2-hunter-planner-v1'){try{completed=cleanSeasonTasks(JSON.parse(e.newValue)?.seasonTasks)}catch{completed={}}render()}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh()});
refresh();setInterval(()=>{if(document.visibilityState==='visible')refresh()},15*60000);
