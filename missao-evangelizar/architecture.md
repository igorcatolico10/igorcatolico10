# Missão Evangelizar - Architecture Plan

## Overview
Web-based Catholic evangelization game built with HTML, CSS, and JavaScript. Pure client-side implementation using localStorage for data persistence.

## Project Structure
```
missao-evangelizar/
├── index.html          # Main entry point
├── style.css           # Styles with Catholic theme
├── script.js           # Game logic and state management
├── assets/
│   ├── images/         # Game images and icons
│   ├── sounds/         # Catholic music and sound effects
│   └── fonts/          # Custom fonts (optional)
├── data/
│   └── questions.json  # Catholic questions and missions
└── README.md           # Documentation
```

## Features Implementation

### 1. User Interface
- **Main Menu**: Buttons for Play, Ranking, Exit
- **Game Screen**: Mission interface with question/answer
- **Profile Screen**: User stats and level progression
- **Chat Screen**: Simulated chat interface
- **Ranking Screen**: Local leaderboard

### 2. Data Storage (localStorage)
- `users`: Array of user objects with credentials and stats
- `currentUser`: Currently logged in user
- `missions`: Available missions with questions
- `chatMessages`: Simulated chat history
- `ranking`: Local ranking data

### 3. Game Mechanics
- **Levels**: 
  - 1: Catequista
  - 5: Missionário
  - 10: Evangelizador
  - 20: Apóstolo
- **Points**: Earned by correct answers and completed missions
- **Missions**: Catholic-themed questions about Bible, sacraments, saints

### 4. Catholic Content
- Bible references
- Saints: São Pedro, São Paulo, Santa Teresa de Ávila
- Sacraments, Church teachings
- Sample questions included in JSON file

### 5. Audio System
- Local MP3 files for Catholic hymns
- Sound effects for game interactions
- Volume controls

## Technical Considerations
- No backend server required
- All data persists in browser's localStorage
- Responsive design for different screen sizes
- Portuguese language interface
- Easy to extend with more missions

## Next Steps
1. Create HTML structure
2. Implement CSS styling with Catholic colors (purple, gold, white)
3. Develop JavaScript game engine
4. Add Catholic content database
5. Test and refine