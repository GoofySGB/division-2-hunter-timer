export const TIMEZONES=['America/New_York','America/Chicago','America/Denver','America/Los_Angeles','UTC'];
export const DEFAULT_SCHEDULE={version:1,enabled:true,mode:'release',time:'11:00',timezone:'America/New_York',days:[2,5],everyWeeks:1,anchorWeek:'2026-12-21',hoursUtc:[8,14,20],tuesdayHoursUtc:[8,9,10,11,12,14,17,20]};
export function validateSchedule(input){
 const s={...DEFAULT_SCHEDULE,...input};
 if(typeof s.enabled!=='boolean'||!['release','daily','weekly'].includes(s.mode)||!TIMEZONES.includes(s.timezone)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(s.time)||!Number.isInteger(s.everyWeeks)||s.everyWeeks<1||s.everyWeeks>4)throw new Error('Choose a valid repeat, time, and time zone.');
 if(!Array.isArray(s.days)||!s.days.length||s.days.some(n=>!Number.isInteger(n)||n<0||n>6))throw new Error('Select at least one day.');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s.anchorWeek)||!Number.isFinite(Date.parse(s.anchorWeek+'T00:00:00Z')))throw new Error('Invalid starting week.');
 for(const name of ['hoursUtc','tuesdayHoursUtc'])if(!Array.isArray(s[name])||!s[name].length||s[name].some(n=>!Number.isInteger(n)||n<0||n>23))throw new Error('Check hours must be from 0 to 23.');
 return{version:1,enabled:s.enabled,mode:s.mode,time:s.time,timezone:s.timezone,days:[...new Set(s.days)].sort(),everyWeeks:s.everyWeeks,anchorWeek:s.anchorWeek,hoursUtc:[...new Set(s.hoursUtc)].sort((a,b)=>a-b),tuesdayHoursUtc:[...new Set(s.tuesdayHoursUtc)].sort((a,b)=>a-b)};
}
function localParts(date,timezone){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date).map(p=>[p.type,p.value]));return{date:parts.year+'-'+parts.month+'-'+parts.day,minute:Number(parts.hour)*60+Number(parts.minute),day:new Date(parts.year+'-'+parts.month+'-'+parts.day+'T00:00:00Z').getUTCDay()}}
export function scheduleDue(input,now=new Date(),lastCheckedAt=null){
 const s=validateSchedule(input);if(!s.enabled)return false;
 const last=lastCheckedAt&&Number.isFinite(Date.parse(lastCheckedAt))?new Date(lastCheckedAt):null;
 if(s.mode==='release'){
  const hours=now.getUTCDay()===2?s.tuesdayHoursUtc:s.hoursUtc;
  if(!hours.includes(now.getUTCHours()))return false;
  const start=new Date(now);start.setUTCMinutes(0,0,0);return!last||last<start;
 }
 const current=localParts(now,s.timezone),target=Number(s.time.slice(0,2))*60+Number(s.time.slice(3));if(current.minute<target)return false;
 if(s.mode==='weekly'){
  if(!s.days.includes(current.day))return false;
  const ordinal=Date.parse(current.date+'T00:00:00Z')/86400000,anchor=Date.parse(s.anchorWeek+'T00:00:00Z')/86400000;
  const week=Math.floor((ordinal-(current.day+6)%7-anchor)/7);if(week<0||week%s.everyWeeks!==0)return false;
 }
 if(last){const previous=localParts(last,s.timezone);if(previous.date===current.date&&previous.minute>=target)return false}
 return true;
}
