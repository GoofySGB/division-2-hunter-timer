import {cleanEventMasks} from './event-masks.js?v=2';
import {cleanSeasonTasks} from './seasonal-progress.js';
import {MANHUNTS} from './manhunt-data.js?v=1';
import {HUNTS,MAPS} from './data.js?v=3';
export const PROGRESS_KEY='division2-hunter-planner-v1';
export function cleanProgress(value){
 if(!value||typeof value!=='object'||!value.collected||typeof value.collected!=='object'||Array.isArray(value.collected))throw new Error('Choose a Hunter Timer progress backup.');
 const collected={},steps={},indexes={};
 for(const h of HUNTS){for(const mask of h.masks)if(value.collected[mask]===true)collected[mask]=true;
 for(let i=0;i<h.steps.length;i++)if(value.steps?.[h.id+':'+i]===true)steps[h.id+':'+i]=true;
 const index=value.indexes?.[h.id];if(Number.isInteger(index)&&index>=0&&index<h.steps.length)indexes[h.id]=index;}
 for(const h of MANHUNTS)if(value.collected[h.mask]===true)collected[h.mask]=true;
 const result={collected,steps,indexes};
 if(HUNTS.some(h=>h.id===value.selected))result.selected=value.selected;
 if(value.map==='all'||MAPS[value.map])result.map=value.map;
 if(value.overrides&&typeof value.overrides==='object'&&!Array.isArray(value.overrides)){
  result.overrides={};for(const h of HUNTS)for(let i=0;i<h.steps.length;i++){
   const key=h.id+':'+i,w=value.overrides[key];
   if(Array.isArray(w)&&w.length===2&&w.every(n=>Number.isInteger(n)&&n>=0&&n<1440)&&w[0]!==w[1])result.overrides[key]=[...w];
  }
 }if(value.seasonTasks)result.seasonTasks=cleanSeasonTasks(value.seasonTasks);
 if(value.eventMasks)result.eventMasks=cleanEventMasks(value.eventMasks);
 return result;
}

export function createBackup(state,now=new Date()){
 return {app:'division2-hunter-timer',version:2,exportedAt:now.toISOString(),...cleanProgress(state)};
}
export function restoreBackup(data){
 if(!data||data.app!=='division2-hunter-timer'||![1,2].includes(data.version))throw new Error('Choose a Hunter Timer progress backup.');
 return cleanProgress(data);
}
