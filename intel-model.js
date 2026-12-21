const GUIDE='https://www.ratblastards.com/guides/scout-objectives';
export function validateIntel(data){
 if(data.schemaVersion!==1||!Array.isArray(data.seasons)||data.seasons.length>60)throw new Error('Invalid intel schema');
 const ids=new Set(),tasks=new Set();let active=0;
 for(const season of data.seasons){
  if(!/^[a-z0-9][a-z0-9-]{0,70}$/.test(season.id)||ids.has(season.id)||!['active','archived'].includes(season.status)||!Array.isArray(season.weeks))throw new Error('Invalid season');
  ids.add(season.id);if(season.status==='active')active++;
  for(const week of season.weeks){
   if(!Number.isInteger(week.number)||week.number<1||week.number>60||!Array.isArray(week.tasks)||week.tasks.length<1||week.tasks.length>10||!week.sourceUrl?.startsWith(GUIDE+'#'))throw new Error('Invalid week');
   for(const task of week.tasks){if(!/^[a-z0-9][a-z0-9-]{0,70}:w\d{1,2}:t\d{1,2}$/.test(task.id)||tasks.has(task.id)||typeof task.text!=='string'||task.text.length<5||task.text.length>500)throw new Error('Invalid objective');tasks.add(task.id)}
  }
 }
 if(active!==1)throw new Error('Exactly one active season is required');return data;
}
