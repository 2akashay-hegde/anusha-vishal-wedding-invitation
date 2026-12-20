ANUSHA & VISHAL — WEDDING INVITATION

Project files:
- index.html — page content, metadata, and accessible controls.
- style.css — responsive styling and visual theme.
- script.js — language toggle, music, countdown, calendar downloads, lightbox, and sharing.
- assets/ — original wedding photographs and the music track.
- assets/og-image.jpg — social sharing preview derived from the existing couple photo.

Preview locally:
1. Open a terminal in this project folder.
2. Run: python -m http.server 8000
3. Visit: http://localhost:8000

Kannada invitation:
- The original card was not present in the checked assets folder.
- Add the unedited family card as assets/kannada-invitation.jpg.
- In script.js, set invitationImagePath to "assets/kannada-invitation.jpg".
- The card will then display with zoom and download controls.

Publish with GitHub Pages:
1. Push index.html, style.css, script.js, README.txt, and the assets folder to main.
2. In repository Settings > Pages, choose Deploy from a branch.
3. Select main and /(root), then Save.
4. Wait for the deployment to finish and open the Pages URL.

The music player starts only after the visitor taps Play. Google Fonts load from Google Fonts; system fallbacks are included.
