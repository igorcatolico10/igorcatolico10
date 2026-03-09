# Pokecatolico - UI Wireframe

## Screen Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  HEADER: POKECATOLICO - JOGO DE NOÉ                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────┐  ┌─────────────────────────────────┐  │
│  │                         │  │                                 │  │
│  │     MAIN GAME AREA      │  │        REAL-TIME MAP           │  │
│  │      (Canvas)           │  │      (Mini-map Display)        │  │
│  │                         │  │                                 │  │
│  │  16x16 Grid Viewport    │  │  Shows player position         │  │
│  │  (8x8 visible tiles)    │  │  and animal locations          │  │
│  │                         │  │                                 │  │
│  └─────────────────────────┘  └─────────────────────────────────┘  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │                         INVENTORY                              ││
│  │  [Animal1] [Animal2] [Animal3] [Animal4] [Animal5] ...         ││
│  │  [Animal6] [Animal7] [Animal8] [Animal9] [Animal10] ...        ││
│  └─────────────────────────────────────────────────────────────────┘│
│                                                                     │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐   │
│  │    TIME     │ │   SCORE     │ │ ANIMALS LEFT│ │   PHASE     │   │
│  │  08:30 AM   │ │    1500     │ │    32/40    │ │  WORKING    │   │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘   │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │                         CONTROLS                               ││
│  │  [W] Up  [A] Left  [S] Down  [D] Right  [SPACE] Interact      ││
│  │  [I] Inventory  [M] Map Toggle  [P] Pause  [ESC] Menu         ││
│  └─────────────────────────────────────────────────────────────────┘│
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

## HTML Structure

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pokecatolico - Jogo de Noé</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <div class="game-container">
        <!-- Header -->
        <header class="game-header">
            <h1><i class="fas fa-dove"></i> Pokecatolico</h1>
            <p class="subtitle">A missão de Noé no século XXI</p>
        </header>

        <!-- Main Game Area -->
        <main class="game-main">
            <!-- Left: Game Canvas -->
            <section class="game-canvas-container">
                <div class="canvas-wrapper">
                    <canvas id="gameCanvas" width="640" height="640"></canvas>
                    <div class="viewport-info">
                        <span>Visão: 8x8 tiles</span>
                        <span>Posição: (0,0)</span>
                    </div>
                </div>
                <div class="player-stats">
                    <div class="stat">
                        <i class="fas fa-heart"></i>
                        <span>Vida: 100%</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-bolt"></i>
                        <span>Energia: 85%</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-cross"></i>
                        <span>Fé: 100%</span>
                    </div>
                </div>
            </section>

            <!-- Right: Real-time Map & Info -->
            <aside class="game-sidebar">
                <!-- Real-time Map -->
                <div class="map-container">
                    <h3><i class="fas fa-map"></i> Mapa em Tempo Real</h3>
                    <div class="map-wrapper">
                        <canvas id="miniMap" width="200" height="200"></canvas>
                    </div>
                    <div class="map-controls">
                        <button id="toggleMap"><i class="fas fa-expand"></i> Ampliar</button>
                        <button id="centerMap"><i class="fas fa-crosshairs"></i> Centralizar</button>
                    </div>
                </div>

                <!-- Game Time -->
                <div class="time-container">
                    <h3><i class="fas fa-clock"></i> Tempo do Jogo</h3>
                    <div class="time-display">
                        <div class="digital-clock">08:30</div>
                        <div class="day-info">
                            <span>Segunda-feira</span>
                            <span>12 de Março, 2012</span>
                        </div>
                        <div class="time-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 35%"></div>
                            </div>
                            <span>Manhã</span>
                        </div>
                    </div>
                </div>

                <!-- Current Objectives -->
                <div class="objectives-container">
                    <h3><i class="fas fa-bullseye"></i> Objetivos Atuais</h3>
                    <ul class="objectives-list">
                        <li class="completed"><i class="fas fa-check"></i> Acordar e tomar café</li>
                        <li class="active"><i class="fas fa-walking"></i> Ir para o trabalho</li>
                        <li><i class="fas fa-briefcase"></i> Completar tarefas do trabalho</li>
                        <li><i class="fas fa-paw"></i> Coletar animais (0/40)</li>
                    </ul>
                </div>
            </aside>
        </main>

        <!-- Inventory -->
        <section class="inventory-container">
            <h3><i class="fas fa-backpack"></i> Inventário</h3>
            <div class="inventory-grid" id="inventoryGrid">
                <!-- Filled dynamically with JavaScript -->
            </div>
            <div class="inventory-info">
                <span>Espaços: <span id="inventorySlots">0/20</span></span>
                <span>Animais: <span id="animalCount">0</span></span>
            </div>
        </section>

        <!-- Game Stats Bar -->
        <footer class="game-footer">
            <div class="stats-bar">
                <div class="stat-item">
                    <div class="stat-label">Tempo Restante</div>
                    <div class="stat-value" id="timeRemaining">59:30</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Pontuação</div>
                    <div class="stat-value" id="score">0</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Animais Restantes</div>
                    <div class="stat-value" id="animalsRemaining">40</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Fase Atual</div>
                    <div class="stat-value" id="currentPhase">Rotina Matinal</div>
                </div>
            </div>

            <!-- Controls Info -->
            <div class="controls-info">
                <div class="control-key"><kbd>W</kbd> Cima</div>
                <div class="control-key"><kbd>A</kbd> Esquerda</div>
                <div class="control-key"><kbd>S</kbd> Baixo</div>
                <div class="control-key"><kbd>D</kbd> Direita</div>
                <div class="control-key"><kbd>Espaço</kbd> Interagir</div>
                <div class="control-key"><kbd>I</kbd> Inventário</div>
                <div class="control-key"><kbd>M</kbd> Mapa</div>
                <div class="control-key"><kbd>P</kbd> Pausar</div>
            </div>
        </footer>

        <!-- Game Menu (Hidden by default) -->
        <div class="game-menu" id="gameMenu" style="display: none;">
            <div class="menu-content">
                <h2>Menu do Jogo</h2>
                <button id="resumeGame"><i class="fas fa-play"></i> Continuar</button>
                <button id="saveGame"><i class="fas fa-save"></i> Salvar Jogo</button>
                <button id="loadGame"><i class="fas fa-folder-open"></i> Carregar Jogo</button>
                <button id="settingsGame"><i class="fas fa-cog"></i> Configurações</button>
                <button id="quitGame"><i class="fas fa-sign-out-alt"></i> Sair</button>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
```

## Responsive Breakpoints

1. **Desktop (≥1200px)**: Full layout as shown
2. **Tablet (768px-1199px)**: Sidebar moves below canvas
3. **Mobile (≤767px)**: Stack all sections vertically

## Color Scheme
- **Primary**: #8B4513 (Saddle Brown - earth/wood)
- **Secondary**: #2E8B57 (Sea Green - nature)
- **Accent**: #8A2BE2 (Blue Violet - religious)
- **Background**: #F5F5DC (Beige - parchment)
- **Text**: #333333 (Dark Gray)
- **UI Elements**: #DAA520 (Goldenrod - religious accents)