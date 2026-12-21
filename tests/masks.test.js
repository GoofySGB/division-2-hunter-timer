import {EVENT_MASKS} from '../event-masks.js';
import {maskImagePath} from '../mask-thumbnails.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {HUNTS} from '../data.js';
import {MANHUNTS} from '../manhunt-data.js';
test('each listed mask has a distinct local WebP thumbnail and source record',()=>{
 const sources=JSON.parse(readFileSync(new URL('../assets/masks/sources.json',import.meta.url)));
 const masks=[...new Set([...HUNTS.flatMap(h=>h.masks),...MANHUNTS.map(h=>h.mask),...EVENT_MASKS.map(e=>e.name)])];assert.equal(sources.length,masks.length);
 for(const mask of masks){const source=sources.find(s=>s.mask===mask);assert.ok(source,mask);assert.equal(source.file,maskImagePath(mask));const bytes=readFileSync(new URL('../'+source.file,import.meta.url));assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');assert.ok(bytes.length>1000)}
 assert.equal(new Set(sources.map(s=>s.source)).size,masks.length);
});
test('Freedom is a Lower Manhattan mission reward without a night-time gate',()=>{
 const h=HUNTS.find(h=>h.id==='freedom');assert.equal(h.map,'ny');assert.deepEqual(h.masks,['Freedom']);assert.ok(h.steps.every(s=>s.window.length===0));assert.match(h.location,/Stranded Tanker/);
});
