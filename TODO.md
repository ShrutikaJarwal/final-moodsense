# Fix Google OAuth redirect_uri_mismatch Error

## Tasks
- [x] Update API_BASE_URL in src/services/api.ts to use port 3001
- [x] Add GoogleCallback route to src/App.tsx
- [x] Update backend/server.js: change callbackURL to localhost:8080, remove old callback route, add new exchange route
- [x] Update googleCallback method in src/services/api.ts to call new exchange endpoint

## Status
Completed
