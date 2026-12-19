export const SOURCES={
 dc:'https://holdtoreset.com/the-division-2-all-hunter-locations-and-masks-unlock-guide/',
 wiki:'https://gamerch.com/td2/1034543',
 angel:'https://holdtoreset.com/how-to-get-the-angel-mask-in-the-division-2/',
 camo:'https://segmentnext.com/how-to-get-carbon-and-camo-hunter-masks-in-the-division-2/',
 ny:'https://www.gosunoob.com/division-2/warlords-of-new-york-hunters-locations/',
 neurotic:'https://steamcommunity.com/sharedfiles/filedetails/?id=3009550728&l=english',
 targets:'https://volx.jp/division-2-trip-paranoid-veil-lucky-mask',
 brooklynAlt:'https://grindout.com/division-2/guides/brooklyn-hunter-masks',
 brooklyn:'https://primagames.com/tips/how-to-get-all-brooklyn-hunter-masks-in-the-division-2',
 phoenix:'https://www.destructoid.com/how-to-get-the-phoenix-hunter-mask-in-the-division-2/',
 park:'https://vortexgaming.io/en/postdetail/1335826',
 candles:'https://www.destructoid.com/how-to-get-the-craquerlure-hunter-mask-in-the-division-2-echoes-of-central-park/',
 blacksmith:'https://www.youtube.com/watch?v=XiCC9LsRYTg'
};
const ANY=[],NIGHT=[[1260,300]],BNIGHT=[[1260,360]];
const step=(text,window=ANY)=>({text,window});
const hunt=(id,map,masks,location,travel,source,steps,note='',requires=[])=>({id,map,masks,location,travel,source,steps,note,requires});
export const HUNTS=[
 hunt('demon','dc',['Demon'],'Downtown East · office atrium','Demolition Site control point','dc',[step('Enter the office atrium east of Demolition Site; shoot the four window targets from top to bottom.')]),
 hunt('crimson','dc',['Crimson'],'Downtown East · building south of District Union Arena','District Union Arena','wiki',[step('Use the south lobby terminal, then the north lobby phone within 20 seconds.')],'Recent guides allow any time; if the trigger fails, try after 21:00.'),
 hunt('ghost','dc',['Ghost'],'West Potomac Park · Washington Monument','Washington Monument control point','dc',[step('Capture the Monument and activate the supply-room terminal.',NIGHT),step('Salute the three marked graves; return to the terminal and enter the orange circle.',NIGHT)]),
 hunt('ghoul','dc',['Ghoul'],'West Potomac Park · Henry Bacon Drive underground / reservoir','Lincoln Memorial','dc',[step('Activate the underground laptop northeast of Lincoln Memorial.'),step('At the marked reservoir, shoot the flashing scaffold light.',NIGHT)]),
 hunt('specter','dc',['Specter'],'East Mall · contaminated building north of DZ South','DC-62 Lab Quarantine location','wiki',[step('Finish DC-62 Lab Quarantine; shoot the exposed window panes from the truck in the guide’s sequence.')],'Some older guides require night. Start after 21:00 if the daytime trigger fails.'),
 hunt('wraith','dc',['Wraith'],'Southwest · Washington Avenue memorial wall','Liberty’s Call control point','dc',[step('At the memorial, leave the water and salute the wall at night.',NIGHT)]),
 hunt('midas','dc',['Midas','Revenant'],'West End · hotel swimming pool','The Attic safe house','dc',[step('Complete Relief Campsite if needed; use Jumping Jacks in the hotel pool.',NIGHT)]),
 hunt('cross','dc',['Cross','Death','Diamond','Phantom'],'East Mall · Christmas-tree park','East Mall Christmas-tree water node','dc',[step('Pull the café lever, then circle the Christmas tree.',NIGHT)]),
 hunt('angel','dc',['Angel'],'Constitution Hall · lion-statue courtyard','The Archive safe house','angel',[step('Collect six pairs of Lion Eyes from refrigerators across D.C.'),step('Follow the six lion statues in order; the last statue starts the fight.')]),
 hunt('camo','dc',['Camo'],'Southwest HQ → Downtown East construction site','Space Administration HQ / Red Dragon control point','camo',[step('Activate the HQ panel; travel to the construction-site platform.',NIGHT),step('Press the platform button, then operate the six light switches in order.',NIGHT)]),
 hunt('carbon','dc',['Carbon'],'Downtown West tunnels → National Building Museum','National Building Museum','camo',[step('Solve the underground yellow-box sequence and collect the key.',NIGHT),step('Complete Wire Scavengers access; use the museum’s rear lobby computer.',NIGHT)]),
 hunt('drama','dc',['Drama','Weirdo'],'Downtown East · same courtyard as Crimson','District Union Arena','wiki',[step('Collect both generator keys from Christmas-market presents.'),step('Start both generators, follow their cables, then use the central stage button.',NIGHT)]),
 hunt('drip','ny',['Drip','Psycho'],'Civic Center · Canal Street laundromat → The Arch','Civic Center / Two Bridges safe houses','ny',[step('Use washer 23, replace its fuse, and collect Apartment 23’s clue.'),step('Follow the apartment/body clues to the burned site at The Arch.',NIGHT)],'Final trigger planned at night; keep the puzzle in the same session.'),
 hunt('divide','ny',['Divide'],'Financial District · Memorial Plaza','Waterfront / Celebration Hotel control points','ny',[step('Activate the Memorial Plaza generator north of Waterfront.',NIGHT),step('Collect four flags around Waterfront, Pier 26, Celebration Hotel and the construction site.'),step('Raise the flags and reactivate the plaza generator.',NIGHT)]),
 hunt('neurotic','ny',['Neurotic'],'Battery Park · construction site → Trinity Church → pier','Trinity Church safe house','neurotic',[step('Press the construction-site circuit panel.',[[330,345]]),step('Use the east-exit wall panel at Trinity Church.',[[420,1080]]),step('Activate the final pier panel.',[[1260,1275]])],'Uses the guide’s narrow 05:30–05:45 and 21:00–21:15 windows. Advance each step manually after completing it.'),
 hunt('lucky','ny',['Lucky','Trip','Veil','Paranoid'],'Two Bridges · apartment targets / food-market stage','Residential Building safe house','targets',[step('Collect the console key and activate the food-market console.'),step('Shoot the six night targets in the required order.',[[1260,330]]),step('Shoot the six day targets in the required order.',[[420,1080]]),step('Return to the console to summon all four Hunters.')],'The two target rounds have different windows. Use the linked route for all twelve target positions.'),
 hunt('cipher','bk',['Cipher'],'DUMBO · Water Street letter building','Fulton Ferry Market control point','brooklyn',[step('Shoot ROBOTO on the building’s lettered air conditioners, one bullet per letter.')]),
 hunt('lumen','bk',['Lumen'],'Brooklyn Heights alley → DUMBO rooftop','Fulton Ferry Market control point','brooklyn',[step('Open the garage at night and follow the blacklight arrows to the final rooftop.',BNIGHT)]),
 hunt('merry','bk',['Merry'],'Brooklyn Heights / DUMBO · carousel','DUMBO waterfront carousel','brooklynAlt',[step('Collect seven horse parts; assemble them at the waterfront carousel.')]),
 hunt('redtail','bk',['Redtail'],'DUMBO · underground electronics room','Brooklyn Bridge / Adams Street','brooklyn',[step('Disable all nine antennas; enter the bridge manhole and activate the computer.')]),
 hunt('craver','bk',['Craver'],'Brooklyn Heights · red shoreline boat','Brooklyn Heights waterfront','brooklynAlt',[step('Collect four resource-node canisters; install them on the red boat.')]),
 hunt('conqueror','bk',['Conqueror'],'Brooklyn Heights · Furman Street','Brooklyn Heights shoreline','brooklynAlt',[step('Trigger seven stuffed animals; interact with the final monkey near the forklift.')]),
 hunt('tracker','bk',['Tracker'],'DUMBO · apartment 192','The Farm control point','brooklyn',[step('Enter apartment 192; solve the movement puzzle and activate RISE.')]),
 hunt('necronos','bk',['Necronos'],'DUMBO · apartment / rooftop near Warehouse','Warehouse control point','brooklyn',[step('After the first seven masks, use the apartment whiteboard and follow the blacklights.')],'Requires the original seven Brooklyn masks.',['Cipher','Lumen','Merry','Redtail','Craver','Conqueror','Tracker']),
 hunt('phoenix','bk',['Phoenix'],'Brooklyn · five clue sites → underground Keep Out door','Warehouse / Farm control points','phoenix',[step('Finish the original eight Brooklyn masks; collect the five Phoenix clues.',null),step('Enter the underground Keep Out doorway for the encounter.',null)],'Exact time restriction is not confirmed by this guide. The planner will not label it available by time.',['Cipher','Lumen','Merry','Redtail','Craver','Conqueror','Tracker','Necronos']),
 hunt('piercing','cp',['Piercing Gaze'],'Upper West Side · graffiti route → college garden','Dojo / college mission','park',[step('Follow four graffiti/code clues to the college garden and solve the flowerpot trigger.')]),
 hunt('murder','cp',['Murder'],'Upper West Side · five laptops → Columbus Circle','Antique Loft / Dojo safe houses','park',[step('Activate five laptop clues, then return to the first laptop for the final marker.')]),
 hunt('craquelure','cp',['Craquelure'],'Upper West Side · six candle locations','College mission / Bird’s Nest / Handle / Dojo','candles',[step('Disable Directives. Start at the candles west of the college mission.',NIGHT),step('Follow the six candles: Wave, Salute, Exercise, Request Help, Clap, Surrender.',NIGHT)],'Conservative 21:00–05:00 plan; some guides allow until 06:00. Keep the same session.'),
 hunt('shapeless','cp',['Shapeless'],'Upper West Side · TV room / seven tape clues','East Entrance / The Tower area','park',[step('Disable Directives. Start the tape in the TV room.',NIGHT),step('Follow all seven tape clues; return to the TV room between clues as directed.',NIGHT)],'Conservative 21:00–05:00 plan; some guides allow until 06:00. Keep the same session.'),
 hunt('blacksmith','cp',['Blacksmith'],'Upper West Side · underground puzzle route','Follow the linked Blacksmith location guide','blacksmith',[step('Follow the Blacksmith underground puzzle sequence; no day/night restriction reported.')],'Newer encounter: use the linked guide for the exact entrance and puzzle order.')
];
export const MAPS={dc:'Washington D.C.',ny:'Lower Manhattan',bk:'Brooklyn',cp:'Central Park'};
