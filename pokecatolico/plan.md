# Pokecatolico - Game Architecture Plan

## Game Concept
A 2D top-down tile-based game where you play as Noah (Noé) in modern times (2012). You wake up, go through daily routine, then embark on a mission to collect all animals of the earth on a 16x16 grid map.

## Core Mechanics

### 1. Game Grid & World
- **16x16 tile-based grid** (256 total tiles)
- Each tile represents a location (home, work, park, forest, etc.)
- Player starts at top-left corner (0,0)
- Goal: Reach bottom-right corner (15,15) after collecting all animals
- Map is "large/long" - scrolling viewport showing 8x8 tiles at once

### 2. Player Character
- Play as Noah (modern version)
- Small character sprite (16x16 pixels)
- Movement: 4-directional (WASD/Arrow keys)
- Speed: 1 tile per movement

### 3. Animal Collection System
- 40 animals scattered across the map
- Each animal type has unique sprite
- Collection by walking onto animal tile
- Animals added to inventory
- Win condition: Collect all animals AND reach destination

### 4. Daily Routine System
- **Phase 1: Morning Routine**
  - Wake up in bed (home tile)
  - Get ready for work
  - Travel to work location
- **Phase 2: Work Day** (2012 office job)
  - Complete simple tasks
  - Earn "resources" for animal care
- **Phase 3: Animal Collection Mission**
  - After work, begin main game
  - 1 hour real-time duration limit

### 5. Time & Real-time Systems
- **Game Time**: 24-hour cycle compressed to 1 hour real-time
  - 1 real second = 24 game seconds
  - 1 real minute = 24 game minutes
  - 1 real hour = 24 game hours (full day)
- **Day/Night Cycle**: Visual changes based on time
- **Time Display**: Digital clock showing game time

### 6. Inventory System
- Grid-based inventory (5x4 slots)
- Animal icons with counts
- Tools/items for interaction
- Drag & drop or click to use

### 7. Real-time Map Display
- Mini-map in top-right corner
- Shows player position
- Shows discovered areas
- Shows animal locations (once discovered)
- Toggle between full map and mini-map

### 8. Visual Design
- **Theme**: Catholic/Noah's Ark inspired
- **Color Palette**: Earth tones with religious accents
- **UI Elements**: Stained glass window design elements
- **Fonts**: Serif fonts for religious feel

## Technical Architecture

### File Structure
```
pokecatolico/
├── index.html          # Main HTML file
├── style.css           # Game styles
├── script.js           # Main game logic
├── assets/
│   ├── images/
│   │   ├── characters/ # Player, NPC sprites
│   │   ├── animals/    # Animal sprites (40+)
│   │   ├── tiles/      # Terrain tiles
│   │   └── ui/         # UI elements
│   ├── sounds/         # Background music, SFX
│   └── fonts/          # Custom fonts
├── data/
│   ├── animals.json    # Animal data
│   ├── map.json        # Map layout
│   └── items.json      # Inventory items
└── README.md           # Documentation
```

### Core JavaScript Modules
1. **Game Engine** - Main loop, rendering, input
2. **Map Manager** - Tile loading, collision detection
3. **Player Controller** - Movement, interaction
4. **Inventory System** - Item management
5. **Time Manager** - Game clock, day/night cycle
6. **Animal System** - Spawning, collection logic
7. **UI Manager** - Interface updates
8. **Save System** - localStorage persistence

### Game Loop
```
Initialize Game
↓
Load Assets & Data
↓
Show Title Screen
↓
Start New Game / Load Save
↓
Morning Routine Phase
↓
Work Phase
↓
Animal Collection Phase
↓
Render Loop:
  Process Input
  Update Game State
  Update Time
  Check Collisions
  Render Graphics
  Update UI
↓
Win/Lose Conditions
↓
Save Progress
```

## Implementation Phases

### Phase 1: Foundation (Week 1)
- HTML/CSS structure
- Basic canvas rendering
- Player movement on grid
- Tile system

### Phase 2: Core Systems (Week 2)
- Animal collection mechanics
- Inventory UI
- Time system
- Map generation

### Phase 3: Gameplay (Week 3)
- Daily routine implementation
- Work mini-games
- Win conditions
- Sound/music

### Phase 4: Polish (Week 4)
- Visual polish
- Performance optimization
- Bug fixes
- Documentation

## Key Challenges & Solutions

1. **Performance with 16x16 grid** - Use canvas with tile caching
2. **Real-time synchronization** - Use requestAnimationFrame with time delta
3. **Animal variety** - Create reusable sprite system
4. **Save system** - localStorage with compression
5. **Responsive design** - CSS media queries + canvas scaling

## Success Metrics
- Game runs at 60 FPS on modern browsers
- Complete game within 1 hour real-time
- All 40 animals collectible
- Intuitive controls
- Visually appealing catholic theme

## Future Enhancements
1. Multi-language support
2. Additional animal types
3. Weather system
4. NPC interactions
5. Mobile touch controls
6. Online leaderboards
7. Expanded map sizes
8. Biblical story integration