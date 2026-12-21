import test from 'node:test';
import assert from 'node:assert/strict';
import {HUNTS} from '../data.js';
import {MANHUNTS} from '../manhunt-data.js';
import {cleanProgress} from '../progress.js';
test('legacy collection includes four sourced routes with required difficulties',()=>{
 assert.deepEqual(MANHUNTS.map(h=>h.mask),['Deceit','Freedom','Wolves','Ruin']);
 for(const h of MANHUNTS){assert.ok(h.steps.length>=3);assert.ok(h.guide.startsWith('https://'));assert.ok(h.mission);assert.ok(h.target)}
 for(const name of ['Wolves','Ruin'])assert.match(MANHUNTS.find(h=>h.mask===name).difficulty,/Master required/);
 assert.equal(new Set([...HUNTS.flatMap(h=>h.masks),...MANHUNTS.map(h=>h.mask)]).size,43);
});
test('legacy completion survives backup cleaning alongside map progress, sharing Freedom once',()=>{
 const result=cleanProgress({collected:{Demon:true,Freedom:true,Deceit:true,Wolves:true,Ruin:true,Fake:true},steps:{'ghost:0':true},indexes:{ghost:1}});
 assert.deepEqual(result,{collected:{Demon:true,Freedom:true,Deceit:true,Wolves:true,Ruin:true},steps:{'ghost:0':true},indexes:{ghost:1}});
 assert.deepEqual(cleanProgress(result),result);
});
