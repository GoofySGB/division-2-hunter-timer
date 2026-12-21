import {scheduleDue,validateSchedule} from '../update-schedule.mjs';
import {readFile} from 'node:fs/promises';
import {appendFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const hours=value=>{const result=(value||'').split(',').map(s=>s.trim()).filter(Boolean).map(Number);if(!result.length||result.some(n=>!Number.isInteger(n)||n<0||n>23))throw new Error('Update hours must be comma-separated UTC hours from 0 to 23.');return [...new Set(result)]};
export function shouldUpdate(env,now=new Date(),lastCheckedAt=null){
 if(env.HUNTER_UPDATE_SCHEDULE){const schedule=validateSchedule(JSON.parse(env.HUNTER_UPDATE_SCHEDULE));if(!schedule.enabled)return false;if(env.GITHUB_EVENT_NAME==='workflow_dispatch')return true;return scheduleDue(schedule,now,lastCheckedAt)}
 const enabled=(env.AUTO_UPDATE_ENABLED||'true').trim().toLowerCase();if(!['true','false'].includes(enabled))throw new Error('AUTO_UPDATE_ENABLED must be true or false.');
 if(enabled==='false')return false;
 const normal=hours(env.AUTO_UPDATE_HOURS_UTC||'8,14,20'),tuesday=hours(env.AUTO_UPDATE_TUESDAY_HOURS_UTC||'8,9,10,11,12,14,17,20');
 if(env.GITHUB_EVENT_NAME==='workflow_dispatch')return true;
 return scheduleDue({enabled:true,mode:'release',hoursUtc:normal,tuesdayHoursUtc:tuesday},now,lastCheckedAt);
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 try{const last=JSON.parse(await readFile(new URL('../data/live-intel.json',import.meta.url),'utf8')).lastCheckedAt;const run=shouldUpdate(process.env,new Date(),last);if(process.env.GITHUB_OUTPUT)await appendFile(process.env.GITHUB_OUTPUT,'run='+run+'\n');console.log(run?'Update check enabled for this run.':'No update check scheduled for this hour.')}catch(error){console.error(error.message);process.exitCode=1}
}
