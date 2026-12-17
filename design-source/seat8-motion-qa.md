# Seat8 update

Supersedes the seat7 motion and success timing notes.

- Detail <-> vent, heat, rotation and tilt now use sequential exit/entry animations. Exit: 180ms per group, 45ms stagger. Entry: 280ms per group, 45ms stagger. Shared background/title stay stable. Repeated clicks are blocked until entry finishes. Reduced-motion users switch directly.
- Read current Figma SUBTRACT regions 52:25752, 52:25764, 52:25776 and 52:25797. Their vectorPaths were absent in the previous read, causing full-page returns. Reconstructed the exact rectangular exclusions from child bounds using an evenodd CSS path. Red hints use the same clip path.
- Browser tested all four completed states: tapping product images and control areas leaves the route unchanged; tapping the defined outside area returns to detail. Tilt's quick-setting/tip rectangle also stays excluded.
- Spinner: 2.4s per revolution. Toast height: 93px for one line, 114px for two lines; 240ms resize transition. Copy exits over 100ms and enters over 180ms. Total sequence remains 10 seconds.
- Observed copy timeline: 7 / 2146 / 4162 / 6180 / 8112ms; completion at 10000ms. Success screen now waits 2000ms; browser observed 2035ms including navigation overhead.
- Verified exit phase keeps the source visible before swapping; all four control branches remain operable after animation. Browser console: no errors.
- Preview: http://192.168.1.36:5174/index.html?v=seat8#seat-detail (same Wi-Fi). Local only; no online deployment.
