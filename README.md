# Division 2 Hunter Timer

A separate, mobile-friendly static planner for open-world Hunter mask encounters. Sync an in-game 24-hour clock, filter four regions, track the current puzzle step, and see its real-time window countdown. Individual mask collection, steps, custom timing and clock sync persist in browser storage.

## Timing

Uses iKia87's measured nonuniform game hours, scaled to a configurable 72-minute day. Research: https://www.reddit.com/r/thedivision/comments/o0a3x0/the_craziness_that_is_division_2s_ingame_hours/

Availability refers to the selected **step**, not automatic Hunter spawning. Midnight-wrapping and narrow windows are supported. Night is shown from 21:00–06:00; most night Hunter steps use a conservative 21:00–05:00 planning interval. Conflicting sources and unconfirmed Phoenix timing are called out. Custom overrides apply to individual steps. Sound/notifications require browser permission and an awake device; background scheduling is not guaranteed.

The main map checklist covers 31 encounters / 40 masks in Washington D.C., Lower Manhattan, Brooklyn and Central Park, including Warlords encounters that physically take place in D.C. It does not claim to list every mission, event or store mask. The curated locations are written landmarks and travel references, not invented map pins. Source links are stored in data.js and available in each hunt's location details.

## Local use

Serve this folder with any static web server, then open index.html through that server (ES modules require HTTP). No build or dependencies are required. Run `npm test` with a current Node.js release for clock/window and dataset checks.

## Privacy

No account, analytics, game connection or backend. All records are stored on the current browser. On the same GitHub Pages origin, the optional **Use weather clock** button copies an existing Division 2 Timer game-clock sync without modifying that app's data.

## Locations tab

Actual game-map backgrounds for Washington D.C., Lower Manhattan, Brooklyn and Central Park / Upper West Side, with zoom, pan, searchable location notes and links back to the hunt tracker. Numbered markers identify encounter areas and puzzle entrances. Dashed markers are approximate search areas, while solid Brooklyn markers use published community coordinates. Phoenix and Blacksmith remain unpinned until their positions are verified.

Map backgrounds sourced from [SHD Intel](https://shd.gg/d2/map/washington-dc); game imagery © Ubisoft. See the map-specific attribution link in the app.

## Personal completion tracking

Each visitor gets their own browser-local checklist. The Locations and Hunter timer tabs share the same mask completion record. Completing a multi-mask encounter requires checking each mask. No progress is uploaded to GitHub or shared with other visitors. Browser storage clearing/private browsing may remove progress. Use Back up progress / Import progress to move a checklist between devices; there is no automatic account sync. Imports validate known masks and route steps and can be undone in the timer panel.

Brooklyn detailed map and marker coordinates: [Strappazzon](https://github.com/Strappazzon/td2-map-brooklyn), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Image unmodified; coordinates converted to percentages in map-pins.js. This adapted Brooklyn location data is available under the same license; see assets/maps/LICENSE-brooklyn.txt. Other map positions are approximate planning annotations based on the linked guides, not surveyed spawn coordinates.

## Tracked hunt view

Track hunt opens a combined map-and-steps tab, selects the correct region, and centers the available marker. Travel references, activation steps, timed gates and mask checks remain in the shared tracked-Hunter panel. On desktop the panel sticks near the top and scrolls independently with a pinned heading. On phones the map and full checklist stack and use normal page scrolling. Browse hunts returns to the library.

The Hunter timer & checklist library includes individual mask checkboxes on every card and a per-map complete-all checkbox with a collected count. Whole-map changes apply to every mask on that map, including masks hidden by search or availability filters. Partial maps display a mixed checkbox state. Undo checklist change restores the previous collection. New visitors mark existing collections once; saved progress loads on subsequent visits in the same browser.

## Clock corrections

Clock settings includes −1 / +1 game-minute nudges for a fixed offset. Correct drift estimates the day length from the previous sync and a new manually observed game time; wait at least two real minutes (about five recommended) in the same server session. Short, stale, backwards or implausible samples are rejected. The nonuniform hour model remains an estimate. Normal Sync resets the reference time and uses the displayed day length. Visibility/focus refreshes recalculate from elapsed wall time.

Hunter cards turn grey when a synced clock places their active step outside its time window. The unavailable label and opening countdown remain visible, and the cards update automatically when windows open or close. Any-time preparation steps, unknown timing and unsynced clocks are not treated as time-blocked. Collection checkboxes and Track hunt remain usable.

The library automatically groups available, prerequisite-ready current steps first, unavailable or unverified steps next, and collected encounters last. Original order is preserved within each group. Existing map, search and availability filters still apply. The one-second clock refresh detects order changes at time-window boundaries.

## Mask thumbnails and Freedom

Each Hunter card includes small, labeled thumbnails for all masks in its encounter, with compact previews in the tracked panel. The Freedom Mask is included in Lower Manhattan as an any-time Kelso Stranded Tanker manhunt reward; it is not presented as a timed open-world spawn. Existing progress remains intact; Freedom starts unchecked. Mask renders from [SHD Intel](https://shd.gg/d2/skins/masks?rarity=uncommon), game artwork © Ubisoft. Source image URLs are recorded in assets/masks/sources.json.

Mask placement: card thumbnails sit beside the name/location in the card summary. The tracked panel shows a larger preview to the right of OPEN or its countdown. Multi-mask previews scroll vertically in the tracked panel to keep the activation steps reachable.

## Keep screen awake

The screen-awake checkbox applies across every Hunter tab, including maps and checklists, even before clock sync. It requests a screen wake lock while the app is visible, releases it when unchecked or the page is hidden, and requests it again when returning. The preference is saved independently of checklist backups. Unsupported browsers and blocked requests show a status message. It cannot keep a hidden/minimized app or a manually locked device awake.

Phone wake-lock recovery: bounded retries after an unexpected release, retries after returning or tapping the page, and a Reactivate control. A request rejected by the OS is not retried in a constant loop. Phone help explains external-browser and battery-mode limits; support cannot be guaranteed in embedded browsers or against OS lock policies.

## Manhunt masks

The Manhunt masks tab lists four replayable legacy-finale Hunter rewards: Deceit (Coney Island / Schaeffer), Freedom (Stranded Tanker / Kelso), Wolves (Roosevelt Island / Kelso, Master), and Ruin (United Ironworks / Anderson, Master with a hidden trigger). Their availability depends on mission access and difficulty, rather than day/night time. Card walkthroughs cite their own sources. The Drífa notice distinguishes the limited Polar Light event from legacy replay.

All four completion checks use the existing per-browser collection, Undo, and backup/import. Freedom stays a single shared record. The overall collection is 43 unique masks across 34 encounters; existing map-completion checks continue to cover only their original map lists. No unverified mission map pins or new mask images are invented.

Manhunt cards include local mask renders for Deceit, Freedom, Wolves, and Ruin, using the shared thumbnail component. Source records and SHD Intel / Ubisoft attribution match the main checklist.

## Automatic weekly intel

`data/live-intel.json` holds source-linked released scout objectives and archived weekly guides. `scripts/update-intel.mjs` fetches RAT Blastards’ published scout guide, ignores commented unreleased content, validates it, preserves earlier weeks, and archives the old checklist when the source publishes a new active season. It retains the last good data if the source fails or changes format. It never invents unreleased objectives or assumes every old scout remains replayable. Published finale replay availability is maintained separately in `manhunt-data.js`.

The GitHub Actions workflow evaluates owner settings at 17 minutes past each hour. By default it fetches at 08:17, 14:17, and 20:17 UTC, with extra Tuesday checks at 09:17, 10:17, 11:17, 12:17, and 17:17 UTC. It validates the data and tests, commits only the feed, then explicitly requests a Pages build (a token-authored commit alone does not trigger a legacy Pages build). `workflow_dispatch` allows a manual check. Failed checks leave the previous guide live. GitHub can delay scheduled jobs or disable inactive repository schedules; the UI flags a successful check older than 48 hours. Source attribution stays on each scout. The open website checks for fresh JSON every 15 minutes and when returning to the tab.

Weekly task IDs use season/week/task identifiers rather than the text, so refreshing the guide preserves completion. Progress stays in the visitor’s existing local browser record and includes Undo and backup/import. Old backups without weekly data still import. No game login, personal game state, or browser data is sent to the updater.

New Hunter masks, activation windows, DLC maps and map pins need sourced verification. Recurring Codex research maintains those catalog entries; this local research requires Codex and the Mac to be available. The GitHub scout importer runs without the Mac. Do not claim the guide importer discovers arbitrary new DLC puzzle routes by itself.

Research checks also follow maintained threads in r/thedivision and r/Division2, including the Brooklyn Hunter guide megathread, Central Park puzzle guides and new seasonal Scout posts. Community corrections are cross-checked against current walkthroughs and official notes before changing requirements. Research provenance stays in repository notes; the interface keeps useful objective and mission walkthrough links. Main tabs use uniform four-column desktop and two-column phone layouts.

Visitors do not need a manual update button: weekly intel refreshes on page load, when returning to the tab, and every 15 minutes while visible. GitHub performs upstream checks separately.

## Owner update controls

Edit repository Settings → Secrets and variables → Actions → Variables: <https://github.com/GoofySGB/division-2-hunter-timer/settings/variables/actions>. GitHub requires collaborator access to read or edit repository variables; public website visitors cannot change them. The workflow source remains in the public repository.

- `AUTO_UPDATE_ENABLED`: `true` or `false` to enable/pause hosted weekly-guide refreshes.
- `AUTO_UPDATE_HOURS_UTC`: comma-separated UTC hours, default `8,14,20`.
- `AUTO_UPDATE_TUESDAY_HOURS_UTC`: Tuesday hours, default `8,9,10,11,12,14,17,20`, covering the weekly release and later guide publication.

All checks run at minute 17 of the selected hour. GitHub can delay scheduled jobs; objectives are only imported after the upstream guide publishes them. Invalid settings fail without changing the live guide. Manual workflow runs bypass the hour filter but respect the pause switch. The separate local Hunter/DLC research task is managed privately in Codex Scheduled; its schedule is not controlled by these hosted-updater variables.

## Full progress backups

Normal browser closing preserves local progress. Back Up Progress downloads a dated version-2 JSON file containing collected masks, completed route and weekly tasks, the selected Hunter, active route-step indexes, map filter, and custom timing windows. Restore Progress accepts versions 1 and 2 and works after local site data has been cleared or on another device, provided the visitor kept the downloaded file. Restore does not recover a file that was never downloaded, and clearing site data removes the automatic local copy. Backups do not go to GitHub or a shared server; visitors can save their file to their own cloud drive. The game-clock sync is session-specific and must be checked/resynced after changing servers.

## Private admin form

The separate owner-private Hunter Admin Site provides task-name/instruction fields, release/daily/weekly schedule controls, time zones, pause/resume, and Save. It uses its own login and is not linked in public navigation. A fine-grained GitHub token for Variables read/write on this repository connects the form to hosted update controls. The form never needs Contents write permission. Instructions are stored in `HUNTER_ADMIN_TASK`; only non-sensitive schedule fields in `HUNTER_UPDATE_SCHEDULE` enter the public updater workflow. The new schedule overrides the legacy hour variables when configured. GitHub polls at minutes 7, 22, 37 and 52; the policy avoids duplicate successful runs in each selected check slot and observes Eastern/Pacific daylight saving changes for custom schedules. Drafts are explicitly labeled until a GitHub save succeeds. Codex research reads the private task notes on its next scheduled review; this does not change the Codex review scheduler.

Drífa now has a separate event-mask completion card under Manhunts, with a link to the Freeze timer and a saved check included in progress backups. Event dates are displayed separately from permanent Legacy rewards. No fixed spawn pin or spawn countdown is invented.

Drífa’s event card uses the earned Drífa Unleashed Headgear render, verified against the boss-reward guide, rather than the premium-store headgear. Thumbnail filenames normalize accents so the Drífa label loads the ASCII `drifa.webp` asset consistently.

December 22, 2026 review: expanded the existing Blacksmith route without changing its saved step ID. Any-time availability, the four pressure puzzles, arena lever and post-fight mask collection are cross-checked with [DJTICKLE](https://www.youtube.com/watch?v=XiCC9LsRYTg), [LividFray](https://www.youtube.com/watch?v=5uj1F3WMG4Q) and the [December 20 puzzle guide](https://cixgaming.com/articles/division-2-blacksmith-hunter-mask/). No unverified map pin was added. Scout 5 is already supplied by the healthy hosted guide importer.

December 25, 2026 review: added Hypothermia as a separate limited-time Polar Light completion check, with the actual boss-drop render from [SHD Intel](https://shd.gg/d2/skins/masks/hypothermia-mask), game artwork © Ubisoft. Its Coldblooded reward is corroborated by [TuxedoBandido’s December 17 walkthrough](https://www.youtube.com/watch?v=vMa_JpqeO0A) and the [maintained community rewards guide](https://www.reddit.com/r/thedivision/comments/1yr6ueh/psa_polar_light_event_drop_chances_loot_pools/). This is distinct from the premium-store Coldblooded mask. Spawn timing and encounter odds vary across guides, so no exact countdown, location pin, or time gate is imposed. Both Drífa and Hypothermia checks remain in backups and outside permanent Hunter totals. [Ubisoft’s event announcement](https://www.ubisoft.com/en-us/game/the-division/the-division-2/news-updates/3uzDeXIWYA8ppeSIcmr0md/tuy8s41-the-polar-light-event) confirms the event window. Hosted Scout imports remain healthy at Scout 5.
