// Positions use percentages of the named map image. Area markers are intentionally
// approximate: use the linked hunt guide for the final interaction and puzzle route.
// Brooklyn coordinates are from Strappazzon/td2-map-brooklyn (CC BY-SA 4.0),
// converted from its 4100 × 2600 image pixel coordinates without moving the pins.
const area=(x,y,label='Encounter area')=>({x,y,label,accuracy:'area'});
const bk=(x,y,label)=>({x:x/4100*100,y:y/2600*100,label,accuracy:'community'});
export const PINS={
 demon:area(63.9,38.1,'Office atrium area'),crimson:area(63.9,37,'Museum courtyard area'),
 ghost:area(48.7,60.1,'Washington Monument encounter area'),ghoul:area(32.8,60.5,'Reservoir encounter area'),
 specter:area(64.3,54.9,'Contaminated building area'),wraith:area(76.6,68,'Memorial wall area'),
 midas:area(21.4,34.2,'Hotel pool area'),cross:area(54.3,62.9,'Christmas-tree park area'),
 angel:area(38.4,42.5,'Lion-statue route area'),camo:area(71,37.3,'Construction-site encounter area'),
 carbon:area(56.1,39.5,'Museum encounter area'),drama:area(63.9,37,'Courtyard encounter area'),
 drip:area(61,40,'The Arch encounter area'),divide:area(41,69,'Memorial Plaza encounter area'),
 neurotic:area(23,63,'Battery Park pier encounter area'),lucky:area(68,34,'Two Bridges food-market area'),
 cipher:bk(2017,636,'Cipher encounter'),conqueror:bk(842,1311,'Conqueror encounter'),
 craver:bk(937,609,'Craver boat encounter'),lumen:bk(1792,745,'Lumen garage · puzzle start'),
 merry:bk(1917,323,'Merry carousel encounter'),necronos:bk(2886,588,'Necronos apartment · puzzle start'),
 redtail:bk(2898,823,'Redtail outpost entrance'),tracker:bk(3507,1145,'Tracker building entrance'),
 piercing:area(30,88,'College garden encounter area'),murder:area(53.7,89.6,'Columbus Circle encounter area'),
 craquelure:area(26,85,'College candle · puzzle start area'),shapeless:area(49,39,'East Entrance / TV-room search area')
};
export const PIN_SOURCES={dc:'https://holdtoreset.com/the-division-2-all-hunter-locations-and-masks-unlock-guide/',ny:'https://www.gosunoob.com/division-2/warlords-of-new-york-hunters-locations/',bk:'https://github.com/Strappazzon/td2-map-brooklyn',cp:'https://vortexgaming.io/en/postdetail/1335826'};
