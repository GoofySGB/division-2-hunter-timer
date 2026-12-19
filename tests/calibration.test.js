import test from 'node:test';
import assert from 'node:assert/strict';
import {calibrateClock} from '../clock-calibration.mjs';
import {position,minutesAtPosition,snapshot,until} from '../clock.js';
test('a faster observed game clock produces a shorter calibrated day',()=>{
 const anchor=1000000,elapsed=300000,minutes=600,actualCycle=65;
 const observed=minutesAtPosition(position(minutes)+elapsed/(actualCycle*60000));
 const corrected=calibrateClock({anchor,minutes,cycle:72},observed,anchor+elapsed,position);
 assert.ok(Math.abs(corrected.cycle-65)<1e-5);
 assert.ok(Math.abs(snapshot(corrected,anchor+elapsed).minutes-observed)<1e-5);
 assert.ok(until(snapshot(corrected,anchor+elapsed),1260)<until({...snapshot(corrected,anchor+elapsed),cycle:72},1260));
});
test('calibration handles midnight and rejects insufficient or stale observations',()=>{
 const anchor=1000000,minutes=1435,elapsed=300000;
 const observed=minutesAtPosition(position(minutes)+elapsed/(70*60000));
 assert.ok(Math.abs(calibrateClock({anchor,minutes,cycle:72},observed,anchor+elapsed,position).cycle-70)<1e-5);
 assert.throws(()=>calibrateClock({anchor,minutes,cycle:72},observed,anchor+60000,position),/Wait at least/);
 assert.throws(()=>calibrateClock({anchor,minutes,cycle:72},observed,anchor+3600000,position),/too old/);
 assert.throws(()=>calibrateClock(null,600,anchor,position),/Sync/);
});
