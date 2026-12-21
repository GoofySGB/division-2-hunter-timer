import {cleanSeasonTasks} from './seasonal-progress.js';
import {MANHUNTS} from './manhunt-data.js?v=1';
import {HUNTS} from './data.js?v=2';
export const PROGRESS_KEY='division2-hunter-planner-v1';
export function cleanProgress(value){
 if(!value||typeof value!=='object'||!value.collected||typeof value.collected!=='object'||Array.isArray(value.collected))throw new Error('Choose a Hunter Timer progress backup.');
 const collected={},steps={},indexes={};
 for(const h of HUNTS){for(const mask of h.masks)if(value.collected[mask]===true)collected[mask]=true;
 for(let i=0;i<h.steps.length;i++)if(value.steps?.[h.id+':'+i]===true)steps[h.id+':'+i]=true;
 const index=value.indexes?.[h.id];if(Number.isInteger(index)&&index>=0&&index<h.steps.length)indexes[h.id]=index;}
 for(const h of MANHUNTS)if(value.collected[h.mask]===true)collected[h.mask]=true;
 const result={collected,steps,indexes};if(value.seasonTasks)result.seasonTasks=cleanSeasonTasks(value.seasonTasks);
 return result;
}
