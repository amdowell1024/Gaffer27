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

## Desktop keys
WASD or arrows move, J pass/press, K shoot/slide, L through/switch, I lob, Shift sprint, Esc pause.

## Files
`data.js` clubs and players, `engine.js` career, `sim.js` match simulation, `view3d.js` 3D drawing, `play.js` match controls, `ui.js` screens, `sw.js` offline support.

Unofficial fan project, not affiliated with any league, club, player or EA. Player ratings are based on public FC 27 ratings.
