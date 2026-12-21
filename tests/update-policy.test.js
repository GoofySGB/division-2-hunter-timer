import test from 'node:test';
import assert from 'node:assert/strict';
import {shouldUpdate} from '../scripts/update-policy.mjs';
test('default checks are more frequent around the Tuesday release',()=>{
 assert.equal(shouldUpdate({},new Date('2026-12-22T08:17:00Z')),true);
 assert.equal(shouldUpdate({},new Date('2026-12-22T09:17:00Z')),true);
 assert.equal(shouldUpdate({},new Date('2026-12-23T09:17:00Z')),false);
 assert.equal(shouldUpdate({},new Date('2026-12-23T14:17:00Z')),true);
});
test('owner settings control pause and UTC hours without editing workflow source',()=>{
 assert.equal(shouldUpdate({AUTO_UPDATE_ENABLED:'false',GITHUB_EVENT_NAME:'workflow_dispatch'}),false);
 assert.equal(shouldUpdate({AUTO_UPDATE_HOURS_UTC:'5,16'},new Date('2026-12-23T05:17:00Z')),true);
 assert.equal(shouldUpdate({AUTO_UPDATE_TUESDAY_HOURS_UTC:'7'},new Date('2026-12-22T08:17:00Z')),false);
 assert.equal(shouldUpdate({GITHUB_EVENT_NAME:'workflow_dispatch'}),true);
 assert.throws(()=>shouldUpdate({AUTO_UPDATE_HOURS_UTC:'24'}));assert.throws(()=>shouldUpdate({AUTO_UPDATE_ENABLED:'perhaps'}));
});
