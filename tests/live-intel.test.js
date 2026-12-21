import test from 'node:test';
import assert from 'node:assert/strict';
import {parseGuide,mergeIntel,validateIntel,GUIDE} from '../scripts/update-intel.mjs';
import {cleanProgress} from '../progress.js';
import {cleanSeasonTasks,weekProgress} from '../seasonal-progress.js';
import {readFileSync} from 'node:fs';
const fixture=(key='spearfall')=>`<h3>${key} Scout Objectives</h3><p><a id="${key}-week01"></a></p><h4>Scout 1</h4><ol><li>Clear a control point.</li><li>Complete two convoys.</li></ol><a id="current-week"></a><a id="${key}-week02"></a><h4>Scout 2 — HVT</h4><ul><li>Defeat the named target.</li></ul><!-- <a id="${key}-week03"></a><h4>Scout 3</h4><ol><li>Not released yet.</li></ol> -->`;
const seed=()=>({schemaVersion:1,seasons:[{id:'y8s4-spearfall',sourceKey:'spearfall',title:'Spearfall',status:'active',weeks:[]}]});
test('only published scouts are parsed; commented future objectives remain hidden',()=>{
 const guide=parseGuide(fixture());assert.equal(guide.currentWeek,2);assert.equal(guide.weeks.length,2);assert.deepEqual(guide.weeks[0].tasks,['Clear a control point.','Complete two convoys.']);
 assert.throws(()=>parseGuide('<h3>Site temporarily unavailable</h3>'));assert.throws(()=>parseGuide(fixture().replace('current-week','gone')));
});
test('weekly refresh retains stable task ids and earlier weeks if source temporarily omits them',()=>{
 const first=mergeIntel(seed(),parseGuide(fixture()),'2026-12-21T15:00:00Z'),id=first.seasons[0].weeks[0].tasks[0].id;
 const next=mergeIntel(first,{...parseGuide(fixture()),weeks:parseGuide(fixture()).weeks.slice(1)},'2026-12-22T15:00:00Z');
 assert.equal(next.seasons[0].weeks.length,2);assert.equal(next.seasons[0].weeks[0].tasks[0].id,id);assert.equal(next.lastContentUpdate,first.lastContentUpdate);
});
test('a newly published season archives the previous checklist without dropping its objectives',()=>{
 const first=mergeIntel(seed(),parseGuide(fixture()));const next=mergeIntel(first,parseGuide(fixture('next-season')));
 assert.equal(next.seasons[0].status,'archived');assert.equal(next.seasons[0].weeks.length,2);assert.equal(next.seasons[1].status,'active');assert.equal(next.seasons[1].id,'next-season');
});
test('weekly checks are preserved in backups, sanitized, and not counted as mask collection',()=>{
 const id='y8s4-spearfall:w1:t1',result=cleanProgress({collected:{Freedom:true},seasonTasks:{[id]:true,'bad key':true,'y8s4-spearfall:w1:t2':false}});
 assert.deepEqual(result.seasonTasks,{[id]:true});assert.deepEqual(result.collected,{Freedom:true});assert.deepEqual(cleanProgress(result),result);
 assert.deepEqual(cleanSeasonTasks([]),{});assert.deepEqual(weekProgress({tasks:[{id},{id:'y8s4-spearfall:w1:t2'}]},result.seasonTasks),{done:1,total:2});
});
test('invalid feed entries and duplicate objectives fail closed',()=>{
 const data=mergeIntel(seed(),parseGuide(fixture()));data.seasons[0].weeks[0].sourceUrl='javascript:alert(1)';assert.throws(()=>validateIntel(data));
 const duplicate=mergeIntel(seed(),parseGuide(fixture()));duplicate.seasons[0].weeks[1].tasks[0].id=duplicate.seasons[0].weeks[0].tasks[0].id;assert.throws(()=>validateIntel(duplicate));
});
test('shipped weekly guide validates with unique ids and real source links',()=>{
 const data=validateIntel(JSON.parse(readFileSync(new URL('../data/live-intel.json',import.meta.url),'utf8')));
 assert.ok(data.lastCheckedAt);assert.ok(data.seasons.some(s=>s.status==='active'));assert.ok(data.seasons.flatMap(s=>s.weeks).every(w=>w.sourceUrl.startsWith(GUIDE+'#')));
});
