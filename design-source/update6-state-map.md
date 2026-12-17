# Tab and response updates

- Empty home 1:3894 links to scenes 46:7716 (`#scenes-empty`), AI 46:7831 (`#ai`) and profile 46:7876 (`#profile-empty`). All empty-state Home tabs return to `#home`. Profile counts are 0/0/0. Bound pages retain their existing routes and 2/4/3 counts.
- AI reuses the existing 121-frame, 24fps looping animation. Closing returns to its entry page. Browser verified frames loaded and advanced.
- End detail 46:8640 (`#cat-end`) reuses the shared detail structure, with source-positioned response bubble, responded label and exported paw decoration. Pet diary 32:2399, historical diary 32:3142 and growth archive 32:3346 return to this state, following the updated prototype links.
- End-state diary card opens the responded diary. Reopening the cat card after responding retains the end state for the current session.
- Verified at 375x812: empty Tab navigation and AI return; pet response -> end detail -> responded diary; end detail -> growth -> end detail. Compared scene, profile and end-card screenshots visually. No broken images found. JavaScript syntax checks passed. This is manual visual QA, not pixel-diff validation.
- Fixed an inherited full-height response container that created excess scroll space. Hotspot layer now renders above dialogs; timing remains 550ms.
- Phone entry: http://192.168.1.36:5174/index.html?v=update6#home (same Wi-Fi). Local preview only; no GitHub Pages deployment.
