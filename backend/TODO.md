# Backend Development TODO

## Completed
- [x] Create backend folder
- [x] Initialize Node.js project with package.json
- [x] Install dependencies (express, passport, nodemailer, sentiment, etc.)
- [x] Create server.js with Express setup, Passport Google OAuth, session management
- [x] Create public folder and styles.css with warm brown theme
- [x] Create index.html (home page)
- [x] Create login.html
- [x] Create signup.html
- [x] Create google-auth.html (shows mail ID)
- [x] Create chatbot.html with chat interface
- [x] Add POST routes for login and signup (simple session-based)
- [x] Update chatbot route to check session
- [x] Implement chatbot with mood detection using sentiment library
- [x] Configure Google OAuth with provided client ID and secret
- [x] Add email sending functionality (needs Gmail credentials)

## Pending
- [ ] Configure nodemailer with actual Gmail credentials for email sending
- [ ] Test the server by running it
- [ ] Ensure all pages use the same background theme
- [ ] Add logout functionality
- [ ] Improve authentication (add database for real login/signup)
- [ ] Enhance chatbot responses for better conversation

## Notes
- The backend is set up to run on port 8000.
- For email sending, replace 'your-email@gmail.com' and 'your-app-password' in server.js with actual Gmail credentials.
- The chatbot detects mood based on sentiment score and responds conversationally.
- Authentication is session-based for simplicity; in production, use a database.
