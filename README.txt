ANUSHA & VISHAL — WEDDING INVITATION

Project files:
- index.html — invitation cover, metadata, and accessible controls.
- details.html — celebration details, schedule, countdown, and venue information.
- style.css — responsive styling and visual theme.
- script.js — language toggle, optional music controls, and the wedding countdown.
- assets/ — original wedding photographs and the music track.
- assets/og-image.jpg — social sharing preview derived from the existing couple photo.

Preview locally:
1. Open a terminal in this project folder.
2. Run: python -m http.server 8000
3. Visit: http://localhost:8000

Kannada invitation:
- details.html includes a Kannada text invitation.
- The original family invitation card image is not in the checked assets folder.
- Add the unedited family card as assets/kannada-invitation.jpg if it should be shown on the details page.

Publish with GitHub Pages:
1. Push index.html, details.html, style.css, script.js, README.txt, and the assets folder to main.
2. In repository Settings > Pages, choose Deploy from a branch.
3. Select main and /(root), then Save.
4. Wait for the deployment to finish and open the Pages URL.

The music player starts only after the visitor taps Play. Google Fonts load from Google Fonts; system fallbacks are included.
