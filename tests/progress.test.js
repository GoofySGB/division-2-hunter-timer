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

test('full backup restores tracked hunt, map, windows, masks and weekly progress',async()=>{
 const {createBackup,restoreBackup}=await import('../progress.js');
 const state={collected:{Demon:true,Freedom:true},steps:{'ghost:0':true},indexes:{ghost:1},selected:'ghost',map:'dc',overrides:{'ghost:1':[1320,240]},seasonTasks:{'y8s4-spearfall:w4:t1':true}};
 const backup=createBackup(state,new Date('2026-12-21T12:00:00Z'));
 assert.equal(backup.version,2);assert.equal(backup.exportedAt,'2026-12-21T12:00:00.000Z');assert.deepEqual(restoreBackup(JSON.parse(JSON.stringify(backup))),state);
 backup.overrides['ghost:1'][0]=1;assert.equal(state.overrides['ghost:1'][0],1320);
});
test('old backup files remain restorable and invalid tracking settings are removed',async()=>{
 const {restoreBackup}=await import('../progress.js');
 assert.deepEqual(restoreBackup({app:'division2-hunter-timer',version:1,collected:{Demon:true}}),{collected:{Demon:true},steps:{},indexes:{}});
 const result=cleanProgress({collected:{},selected:'fake',map:'fake',overrides:{'ghost:1':[1320,240],'ghost:9':[0,100],'demon:0':[1,1],'ghoul:0':[-1,150]}});
 assert.equal(result.selected,undefined);assert.equal(result.map,undefined);assert.deepEqual(result.overrides,{'ghost:1':[1320,240]});
 assert.throws(()=>restoreBackup({app:'other',version:2,collected:{}}));
});

test('event mask progress survives backups independently from permanent masks',async()=>{const {createBackup,restoreBackup}=await import('../progress.js');const saved=restoreBackup(createBackup({collected:{},eventMasks:{'drifa-polar-light-2026':true,'hypothermia-polar-light-2026':true,unknown:true}}));assert.deepEqual(saved.eventMasks,{'drifa-polar-light-2026':true,'hypothermia-polar-light-2026':true});assert.deepEqual(saved.collected,{});});
