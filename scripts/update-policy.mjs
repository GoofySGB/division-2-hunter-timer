import {appendFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const hours=value=>{const result=(value||'').split(',').map(s=>s.trim()).filter(Boolean).map(Number);if(!result.length||result.some(n=>!Number.isInteger(n)||n<0||n>23))throw new Error('Update hours must be comma-separated UTC hours from 0 to 23.');return [...new Set(result)]};
export function shouldUpdate(env,now=new Date()){
 const enabled=(env.AUTO_UPDATE_ENABLED||'true').trim().toLowerCase();if(!['true','false'].includes(enabled))throw new Error('AUTO_UPDATE_ENABLED must be true or false.');
 if(enabled==='false')return false;
 const normal=hours(env.AUTO_UPDATE_HOURS_UTC||'8,14,20'),tuesday=hours(env.AUTO_UPDATE_TUESDAY_HOURS_UTC||'8,9,10,11,12,14,17,20');
 if(env.GITHUB_EVENT_NAME==='workflow_dispatch')return true;
 return(now.getUTCDay()===2?tuesday:normal).includes(now.getUTCHours());
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 try{const run=shouldUpdate(process.env);if(process.env.GITHUB_OUTPUT)await appendFile(process.env.GITHUB_OUTPUT,'run='+run+'\n');console.log(run?'Update check enabled for this run.':'No update check scheduled for this hour.')}catch(error){console.error(error.message);process.exitCode=1}
}
