// Nonuniform game-hour model measured by iKia87; scaled to a 72-minute day.
// https://docs.google.com/spreadsheets/d/1OdxpgWgY2Mh3SQadzX2lnbY6yW4-SUH-BrVGSABcBr8/
export const HOUR_SECONDS=[135,132,131,136,144,162,218,276,311,281,178,139,128,125,130,147,205,321,291,244,150,116,108,111];
export const BOUNDARIES=[0];for(const n of HOUR_SECONDS)BOUNDARIES.push(BOUNDARIES.at(-1)+n);
const TOTAL=BOUNDARIES.at(-1);
export const wrap=(n,size)=>((n%size)+size)%size;
export const validClock=c=>c&&Number.isFinite(c.anchor)&&Number.isFinite(c.minutes)&&c.minutes>=0&&c.minutes<1440&&Number.isFinite(c.cycle)&&c.cycle>=1&&c.cycle<=1440;
export function position(minutes){const m=wrap(minutes,1440),h=Math.floor(m/60);return(BOUNDARIES[h]+HOUR_SECONDS[h]*(m%60)/60)/TOTAL}
export function minutesAtPosition(p){const t=wrap(p,1)*TOTAL;let h=0;while(h<23&&t>=BOUNDARIES[h+1])h++;return wrap(h*60+(t-BOUNDARIES[h])/HOUR_SECONDS[h]*60+1e-7,1440)}
export function snapshot(clock,now=Date.now()){if(!validClock(clock))return null;const p=wrap(position(clock.minutes)+Math.max(0,now-clock.anchor)/(clock.cycle*60000),1);return{position:p,minutes:minutesAtPosition(p),cycle:clock.cycle}}
export function hhmm(minutes){const m=Math.floor(wrap(minutes+1e-7,1440));return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
export function duration(ms){const seconds=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')}
export function until(s,minutes){return wrap(position(minutes)-s.position,1)*s.cycle*60000}
export function windowStatus(windows,s){
 if(windows===null)return{kind:'unknown',open:false,ms:null};
 if(windows.length===0)return{kind:'any',open:true,ms:null};
 if(!s)return{kind:'unsynced',open:false,ms:null};
 for(const [start,end]of windows)if(wrap(s.minutes-start,1440)<wrap(end-start,1440))return{kind:'open',open:true,ms:until(s,end)};
 return{kind:'waiting',open:false,ms:Math.min(...windows.map(w=>until(s,w[0])))};
}
export function windowLabel(windows){return windows===null?'Timing unverified':windows.length===0?'Any time':windows.map(w=>hhmm(w[0])+'–'+hhmm(w[1])).join(' / ')}
