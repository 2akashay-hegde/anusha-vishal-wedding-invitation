ANUSHA & VISHAL — WEDDING INVITATION

Preview locally:
1. Open a terminal in this project folder.
2. Run: python -m http.server 8000
3. Visit: http://localhost:8000
   (A local web server enables the optional invitation-image and music checks.)

Project files:
- index.html — the responsive invitation website.
- assets/ — the original wedding photographs. Keep this folder beside index.html.

Optional original invitation card:
- No Kannada invitation image was present in the supplied project.
- To display it, place the unedited original in assets/ as
  kannada-invitation.jpg, kannada-invitation.jpeg, kannada-invitation.png,
  or kannada-invitation.webp. Keep the correct extension for its image format.
- In index.html, set invitationPath in the page script to that relative path,
  for example: const invitationPath = "assets/kannada-invitation.png";
- The page will then show the image with full-size viewing and download controls.

Background music:
- The visitor-controlled player uses assets/wedding-music.mp3.
- The page attempts to start music on load. Browsers may block audible autoplay;
  when blocked, visitors can start it with the on-page music button.
- Only include audio you have permission to publish.

Publish with GitHub Pages:
1. Push the project files to the repository's main branch.
2. In the repository, open Settings > Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select main and /(root), then Save.
5. Wait for the Pages deployment to complete. Confirm the URL shown in Settings > Pages.

The venue buttons open Google Maps searches for the provided venue names.
