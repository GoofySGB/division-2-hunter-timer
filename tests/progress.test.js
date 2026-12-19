import test from 'node:test';
import assert from 'node:assert/strict';
import {cleanProgress} from '../progress.js';
import {PINS} from '../map-pins.js';
import {HUNTS} from '../data.js';
test('backup accepts only known masks, valid route steps and valid indexes',()=>{
 const p=cleanProgress({collected:{Demon:true,Crimson:false,Fake:true},steps:{'demon:0':true,'demon:50':true},indexes:{demon:30,ghost:1}});
 assert.deepEqual(p,{collected:{Demon:true},steps:{'demon:0':true},indexes:{ghost:1}});
 assert.throws(()=>cleanProgress({collected:[]}));
});
test('completion objects are independent and missing entries stay uncollected',()=>{
 const a=cleanProgress({collected:{Demon:true}}),b=cleanProgress({collected:{}});assert.equal(b.collected.Demon,undefined);a.collected.Crimson=true;assert.equal(b.collected.Crimson,undefined);
});
test('all mapped hunters have finite image-relative locations and accuracy labels',()=>{
 for(const [id,p]of Object.entries(PINS)){assert.ok(HUNTS.some(h=>h.id===id));assert.ok(p.x>0&&p.x<100&&p.y>0&&p.y<100);assert.ok(['area','community'].includes(p.accuracy));}
 assert.equal(PINS.cipher.x,2017/4100*100);assert.equal(PINS.cipher.y,636/2600*100);
});
