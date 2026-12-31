# Gaffer 27

Football management with playable 3D matches. Plain HTML and JavaScript: no build step, nothing to install.
Made for iPhone on iOS 18 (Safari). Also runs in desktop browsers.

## Put it online with GitHub Pages
1. Create a repository on github.com. Public works on every plan; private Pages needs a paid plan.
2. Choose **Add file > Upload files**, select every file from this folder (not the zip itself) and commit. `index.html` must sit at the top level.
3. Open **Settings > Pages**. Under **Branch** pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the game is at `https://YOUR-USERNAME.github.io/REPOSITORY/`.

## On the iPhone
Open that address in Safari, then **Share > Add to Home Screen** and start your career from the icon.
Safari and the Home Screen app keep separate saves. Move a career between them with **More > Save & backup**.
After the first load it also works offline.
Matches are drawn sideways. Turn on Portrait Orientation Lock in Control Center and the picture never flips.

## Seasons, cups and difficulty
League football runs next to the Champions League, the Europa League (36-club league phase, play-offs, two-legged rounds, one final) and the national cups: FA Cup, Copa del Rey, Coppa Italia, DFB-Pokal and Coupe de France.
**More > Difficulty** sets the career level (Relaxed to Brutal) and the level of playable matches separately.

## Desktop keys
WASD or arrows move, K is A (shoot, slide tackle), J is B (pass, pressure), L is C (through or hold to lob, switch), Shift sprint, Space skill move, Esc pause.

## Files
`data.js` clubs and players, `engine.js` career, `sim.js` match simulation, `human.js` footballer model and motion, `view3d.js` 3D drawing, `play.js` match controls, `ui.js` screens, `sw.js` offline support.

## Credits
Footballer model derived from the MakeHuman base mesh (CC0, makehumancommunity.org). Running and kicking motion from the Carnegie Mellon University motion capture database (mocap.cs.cmu.edu), created with funding from NSF EIA-0196217. three.js and the Barlow fonts under their own licences, included here.

Unofficial fan project, not affiliated with any league, club, player or EA. Player ratings are based on public FC 27 ratings; skin tone, hair, beard, build and height follow public FC 26 data.
