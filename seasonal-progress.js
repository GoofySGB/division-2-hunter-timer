export const validSeasonTaskId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9-]{0,70}:w\d{1,2}:t\d{1,2}$/.test(id);
export function cleanSeasonTasks(value){
 const result={};if(!value||typeof value!=='object'||Array.isArray(value))return result;
 for(const [id,done]of Object.entries(value).slice(0,10000))if(validSeasonTaskId(id)&&done===true)result[id]=true;
 return result;
}
export const weekProgress=(week,completed)=>({done:week.tasks.filter(t=>completed[t.id]===true).length,total:week.tasks.length});
