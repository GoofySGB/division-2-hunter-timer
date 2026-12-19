# Division 2 Hunter Timer

A separate, mobile-friendly static planner for open-world Hunter mask encounters. Sync an in-game 24-hour clock, filter four regions, track the current puzzle step, and see its real-time window countdown. Individual mask collection, steps, custom timing and clock sync persist in browser storage.

## Timing

Uses iKia87's measured nonuniform game hours, scaled to a configurable 72-minute day. Research: https://www.reddit.com/r/thedivision/comments/o0a3x0/the_craziness_that_is_division_2s_ingame_hours/

Availability refers to the selected **step**, not automatic Hunter spawning. Midnight-wrapping and narrow windows are supported. Night is shown from 21:00–06:00; most night Hunter steps use a conservative 21:00–05:00 planning interval. Conflicting sources and unconfirmed Phoenix timing are called out. Custom overrides apply to individual steps. Sound/notifications require browser permission and an awake device; background scheduling is not guaranteed.

Content covers 30 open-world encounters / 39 masks in Washington D.C., Lower Manhattan, Brooklyn and Central Park, including Warlords encounters that physically take place in D.C. It does not claim to list every mission, event or store mask. The curated locations are written landmarks and travel references, not invented map pins. Source links are stored in data.js and available in each hunt's location details.

## Local use

Serve this folder with any static web server, then open index.html through that server (ES modules require HTTP). No build or dependencies are required. Run `npm test` with a current Node.js release for clock/window and dataset checks.

## Privacy

No account, analytics, game connection or backend. All records are stored on the current browser. On the same GitHub Pages origin, the optional **Use weather clock** button copies an existing Division 2 Timer game-clock sync without modifying that app's data.

## Locations tab

Actual game-map backgrounds for Washington D.C., Lower Manhattan, Brooklyn and Central Park / Upper West Side, with zoom, pan, searchable location notes and links back to the hunt tracker. Location descriptions and guide links are provided separately; exact Hunter pins are not yet verified.

Map backgrounds sourced from [SHD Intel](https://shd.gg/d2/map/washington-dc); game imagery © Ubisoft. See the map-specific attribution link in the app.
