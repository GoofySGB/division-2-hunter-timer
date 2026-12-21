import {validateIntel} from '../intel-model.js';
export {validateIntel} from '../intel-model.js';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
export const GUIDE='https://www.ratblastards.com/guides/scout-objectives';
export function text(html){return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/\s+/g,' ').trim()}
export function parseGuide(input){
 const html=input.replace(/<!--[\s\S]*?-->/g,''),current=html.search(/<a\b[^>]*\bid=["']current-week["']/i);
 const anchors=[...html.matchAll(/<a\b[^>]*\bid=["']([a-z0-9-]+)-week(\d{1,2})["'][^>]*>/gi)];
 if(current<0||!anchors.length)throw new Error('Released scout anchors/current-week marker missing; keeping the previous guide.');
 const active=anchors.find(a=>a.index>=current);
 if(!active)throw new Error('No released week follows current-week.');
 const sourceKey=active[1],weeks=[];
 for(let i=0;i<anchors.length;i++){
  const a=anchors[i];if(a[1]!==sourceKey)continue;
  const segment=html.slice(a.index,anchors[i+1]?.index??html.length),list=segment.match(/<(?:ol|ul)\b[^>]*>([\s\S]*?)<\/(?:ol|ul)>/i);
  if(!list)continue;
  const tasks=[...list[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map(m=>text(m[1]));
  if(tasks.length<1||tasks.length>10||tasks.some(t=>t.length<5||t.length>500))throw new Error('Unexpected scout objective format.');
  const number=Number(a[2]);if(number<1||number>60||weeks.some(w=>w.number===number))throw new Error('Invalid or duplicate scout number.');
  weeks.push({number,title:text(segment.match(/<h[2-6]\b[^>]*>([\s\S]*?)<\/h[2-6]>/i)?.[1]||'Scout '+number),sourceUrl:GUIDE+'#'+a[1]+'-week'+a[2],tasks});
 }
 const headings=[...html.slice(0,active.index).matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi)];
 const title=text(headings.at(-1)?.[1]||sourceKey).replace(/\s*Scout Objectives\s*$/i,'').trim();
 if(!weeks.length||!weeks.some(w=>w.number===Number(active[2])))throw new Error('Current released scout has no objectives.');
 return{sourceKey,title,currentWeek:Number(active[2]),weeks};
}
export function mergeIntel(previous,guide,now=new Date().toISOString()){
 const result=structuredClone(previous),seasons=result.seasons||[];
 let season=seasons.find(s=>s.sourceKey===guide.sourceKey);
 if(!season){season={id:guide.sourceKey,sourceKey:guide.sourceKey,title:guide.title,status:'active',weeks:[]};seasons.push(season)}
 for(const item of seasons)if(item.status==='active'&&item!==season)item.status='archived';
 season.status='active';season.currentWeek=guide.currentWeek;
 for(const week of guide.weeks){
  const existing=season.weeks.find(w=>w.number===week.number);
  const replacement={...existing,...week,tasks:week.tasks.map((label,i)=>({id:season.id+':w'+week.number+':t'+(i+1),text:label}))};
  if(existing)Object.assign(existing,replacement);else season.weeks.push(replacement);
 }
 season.weeks.sort((a,b)=>a.number-b.number);result.seasons=seasons;
 const before=JSON.stringify(previous.seasons),after=JSON.stringify(seasons);
 result.lastCheckedAt=now;if(before!==after)result.lastContentUpdate=now;
 validateIntel(result);return result;
}
async function fetchText(url){const r=await fetch(url,{signal:AbortSignal.timeout(25000),headers:{'User-Agent':'Division2HunterTimer/1.0 (+https://github.com/GoofySGB/division-2-hunter-timer)'}});if(!r.ok)throw new Error('Source returned '+r.status);return r.text()}
export async function update(){
 const file=new URL('../data/live-intel.json',import.meta.url),previous=JSON.parse(await readFile(file,'utf8'));
 const guide=parseGuide(await fetchText(GUIDE)),next=mergeIntel(previous,guide);
 await writeFile(file,JSON.stringify(next,null,2)+'\n');
 console.log('Checked '+guide.title+': '+guide.weeks.length+' published weeks; latest Scout '+guide.currentWeek+'.');
}
if(process.argv[1]===fileURLToPath(import.meta.url))update().catch(error=>{console.error(error.message);process.exitCode=1});
