# MoodSense AI - Quick Start Guide

## Single Command Startup

### Windows Users
Double-click `start-app.bat` or run:
```cmd
start-app.bat
```

### Linux/Mac Users
Run the shell script:
```bash
./start-app.sh
```

## What happens when you run the startup script:

1. **Port Check**: Verifies that ports 8000 and 8080 are available
2. **Backend Startup**: Starts the FastAPI backend server on http://localhost:8000
3. **Frontend Startup**: Starts the React frontend on http://localhost:8080
4. **Status Display**: Shows you both URLs to access the application

## Manual Startup (Alternative)

If you prefer to start services manually:

### Backend
```bash
cd backend
python -m uvicorn main:app --reload --port 8000
```

### Frontend
```bash
npm run dev
```

## Access URLs
- **Frontend Application**: http://localhost:8080
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## Troubleshooting

### Port Already in Use
If you see warnings about ports being in use:
1. Close any existing servers
2. Wait a few seconds
3. Try running the startup script again

### Backend Dependencies
Make sure backend dependencies are installed:
```bash
cd backend
pip install -r requirements.txt
```

### Frontend Dependencies
Make sure frontend dependencies are installed:
```bash
npm install
```

## Features Available
- User authentication (standard login/register)
- Google OAuth integration
- Real-time chat with AI
- Mood analysis and emotion detection
- Responsive design with animated backgrounds
