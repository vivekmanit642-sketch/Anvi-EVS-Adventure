# Anvi EVS Adventure — optional cloud accounts

Guest mode is available without a backend. It saves progress locally on this browser only. To activate email/password accounts and a teacher dashboard across phones, the owner must configure Firebase:

1. Create a Firebase project and register a Web application.
2. In Authentication enable the Email/Password provider, and add the GitHub Pages host `vivekmanit642-sketch.github.io` to authorized domains.
3. Create Cloud Firestore in production mode. Publish the included `firestore.rules` instead of opening the database to everyone.
4. Replace null in `cloud-config.js` with the public Web App configuration from Project settings, not a service account or private key. Commit the file and wait for Pages to deploy.
5. Use two test accounts with verified email addresses to check registration, role selection, class code, student completion, teacher restricted access, and progress after login from another device. Check rules with the Firebase emulator before real student use. Account features have not been end-to-end verified without this project.

Parents should create and manage their child's account, use a nickname, and consent before sharing progress with a teacher. Teachers create a private class; students join using its invitation code. Completing a task again only logs a practice completion, never adds learning score. Live teacher updates show the last saved activity rather than viewing the student's screen.
