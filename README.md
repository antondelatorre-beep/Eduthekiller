# EDU THE KILLER
Flat folder (no subfolders). Push these files to the root of a GitHub repo.

**Render > New > Web Service** > pick the repo > Runtime Node > Build `npm install` > Start `npm start`.
(It must be a Web Service, not a Static Site, because multiplayer uses a WebSocket server.)

Multiplayer: MULTIPLAYER > CREATE SERVER gives a 4-letter code (and a share link). Up to 6 players join with the code, the host presses START. Co-op in the same canals; the host's device runs Edu.

Test locally: `npm install` then `node server.js` and open http://localhost:3000 (three.js loads from a CDN, so the device needs internet).
