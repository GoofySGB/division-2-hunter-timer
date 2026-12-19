import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const script=readFileSync(new URL('../wake.js',import.meta.url),'utf8');
const settle=()=>new Promise(resolve=>setImmediate(resolve));
function setup({supported=true,delayed=false}={}){
 const toggle=new EventTarget(),status={textContent:''},doc=new EventTarget(),win=new EventTarget(),locks=[],store=new Map();let complete;
 toggle.checked=true;doc.visibilityState='visible';doc.getElementById=id=>id==='keepAwake'?toggle:status;win.isSecureContext=true;
 const create=()=>{const lock=new EventTarget();lock.released=false;lock.release=async()=>{lock.released=true;lock.dispatchEvent(new Event('release'))};locks.push(lock);return lock};
 const nav=supported?{wakeLock:{request:()=>delayed?new Promise(resolve=>{complete=()=>resolve(create())}):Promise.resolve(create())}}:{};
 vm.runInNewContext(script,{document:doc,window:win,navigator:nav,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}});
 return {toggle,status,doc,win,locks,store,resolve:()=>complete()};
}
test('screen lock releases when off and reacquires after returning to the page',async()=>{
 const x=setup();await settle();assert.equal(x.locks.length,1);x.doc.visibilityState='hidden';x.doc.dispatchEvent(new Event('visibilitychange'));await settle();assert.equal(x.locks[0].released,true);
 x.doc.visibilityState='visible';x.doc.dispatchEvent(new Event('visibilitychange'));await settle();assert.equal(x.locks.length,2);x.toggle.checked=false;x.toggle.dispatchEvent(new Event('change'));await settle();assert.equal(x.locks[1].released,true);assert.equal(x.store.get('hunter-keep-awake'),'false');
});
test('switching off while a request is pending releases the acquired lock',async()=>{
 const x=setup({delayed:true});x.toggle.checked=false;x.toggle.dispatchEvent(new Event('change'));x.resolve();await settle();assert.equal(x.locks[0].released,true);assert.match(x.status.textContent,/off/);
});
test('unsupported browsers explain the unavailable control',()=>{
 const x=setup({supported:false});assert.equal(x.toggle.disabled,true);assert.match(x.status.textContent,/unavailable/);
});
