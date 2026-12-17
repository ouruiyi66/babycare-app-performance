# Seat9 polish

- Dashboard seat badge now matches the current Figma Bluetooth-connected state: native text plus the exported green 12px Bluetooth icon.
- Seat detail welcome-card source vector has cornerRadius 24 although its path data is rectangular. Its live wrapper now clips to 24px. Verified computed radius and rendered card.
- Detail -> four control pages retains staggered elements with slower timings: exit 240ms, entry 360ms, stagger 60ms. Control -> detail now fades each whole page, 340ms out and 340ms in, without per-element staggering. Existing source return-area holes remain intact.
- Marking and success Toasts fade in over 300ms and out over 280ms. Text transitions and adaptive height remain. The marking sequence runs 10s before fading out; success stays 2s including its exit fade. Reentry cancels old fill-forwards animations so the Toast cannot stay invisible.
- Both bound and unbound scene-empty fixtures support pointer/touch drag, horizontal wheel and arrow-key navigation. Three original cards cycle through the center. Preserved source image crops and retained source dark overlays for legible white copy after centering side artwork. No unprovided card-click destinations were added.
- Browser verified left/right gestures, all three selected indices, the unbound variant, connected badge, corner radius, entry/control/whole-page return, full marking -> success -> welcome chain, zero broken images and no console errors.
- Preview: http://192.168.1.36:5174/index.html?v=seat9#dashboard (same Wi-Fi). Local only.
