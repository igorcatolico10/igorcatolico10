// Pokecatolico - Main Game Engine
// 2D Top-down 16x16 tile game - Noah collects animals

class PokecatolicoGame {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.miniCanvas = document.getElementById('miniMap');
    this.miniCtx = this.miniCanvas.getContext('2d');

    // Game constants
    this.GRID_SIZE = 16;
    this.TILE_SIZE = 80;
    this.VIEWPORT_SIZE = 8;
    this.ANIMALS_TO_COLLECT = 40;
    this.TIME_LIMIT_MS = 60 * 60 * 1000; // 1 hour real-time

    // Game state
    this.player = { x: 0, y: 0, collected: 0 };
    this.camera = { x: 0, y: 0 };
    this.animals = [];
    this.inventory = [];
    this.map = this.generateMap();
    this.gameTime = { hours: 7, minutes: 45, day: 'Segunda-feira', date: '12 de Março, 2012' };
    this.startRealTime = Date.now();
    this.gamePhase = 'morning'; // morning, work, collection
    this.score = 0;
    this.gameRunning = true;

    // Input
    this.keys = {};

    this.init();
  }

  init() {
    this.generateAnimals();
    this.updateUI();
    this.setupInputs();
    this.gameLoop();
  }

  generateMap() {
    const map = Array(this.GRID_SIZE).fill().map(() => Array(this.GRID_SIZE).fill(0)); // 0 = grass

    // Home at (0,0)
    map[0][0] = 3; // home

    // Work at (5,5)
    map[5][5] = 4; // work

    // Goal at (15,15)
    map[15][15] = 5; // ark/goal

    // Random trees (1 = tree, collision)
    for (let i = 0; i < 60; i++) {
      const x = Math.floor(Math.random() * this.GRID_SIZE);
      const y = Math.floor(Math.random() * this.GRID_SIZE);
      if (map[y][x] === 0 && !(x === 0 && y === 0) && !(x === 15 && y === 15)) {
        map[y][x] = 1;
      }
    }

    return map;
  }

  generateAnimals() {
    this.animals = [];
    for (let i = 0; i < this.ANIMALS_TO_COLLECT; i++) {
      let x, y;
      do {
        x = Math.floor(Math.random() * this.GRID_SIZE);
        y = Math.floor(Math.random() * this.GRID_SIZE);
      } while (this.map[y][x] !== 0 || (x === 0 && y === 0) || (x === 15 && y === 15));
      this.animals.push({ x, y, id: i, collected: false });
    }
  }

  setupInputs() {
    document.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true;
    });
    document.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });
  }

  updateCamera() {
    this.camera.x = this.player.x - Math.floor(this.VIEWPORT_SIZE / 2);
    this.camera.y = this.player.y - Math.floor(this.VIEWPORT_SIZE / 2);
    this.camera.x = Math.max(0, Math.min(this.GRID_SIZE - this.VIEWPORT_SIZE, this.camera.x));
    this.camera.y = Math.max(0, Math.min(this.GRID_SIZE - this.VIEWPORT_SIZE, this.camera.y));
  }

  handleInput() {
    const speed = 1;
    let moved = false;

    if (this.keys['w'] || this.keys['arrowup']) {
      if (this.player.y > 0 && this.map[this.player.y - 1][this.player.x] !== 1) {
        this.player.y -= speed;
        moved = true;
      }
    }
    if (this.keys['s'] || this.keys['arrowdown']) {
      if (this.player.y < this.GRID_SIZE - 1 && this.map[this.player.y + 1][this.player.x] !== 1) {
        this.player.y += speed;
        moved = true;
      }
    }
    if (this.keys['a'] || this.keys['arrowleft']) {
      if (this.player.x > 0 && this.map[this.player.y][this.player.x - 1] !== 1) {
        this.player.x -= speed;
        moved = true;
      }
    }
    if (this.keys['d'] || this.keys['arrowright']) {
      if (this.player.x < this.GRID_SIZE - 1 && this.map[this.player.y][this.player.x + 1] !== 1) {
        this.player.x += speed;
        moved = true;
      }
    }

    if (moved) {
      this.score += 10;
      this.updateCamera();
    }
  }

  checkCollisions() {
    // Collect animals
    for (let animal of this.animals) {
      if (!animal.collected && animal.x === this.player.x && animal.y === this.player.y) {
        animal.collected = true;
        this.player.collected++;
        this.inventory.push(animal);
        this.score += 1000;
        this.showToast('Animal coletado! (' + this.player.collected + '/' + this.ANIMALS_TO_COLLECT + ')', 'success');
      }
    }

    // Check win
    if (this.player.x === 15 && this.player.y === 15 && this.player.collected === this.ANIMALS_TO_COLLECT) {
      this.gameWon();
    }

    // Check time up
    if (Date.now() - this.startRealTime > this.TIME_LIMIT_MS) {
      this.gameOver('Tempo esgotado!');
    }
  }

  updateTime() {
    const elapsed = Date.now() - this.startRealTime;
    const gameSeconds = (elapsed / 1000) * 24; // 1 real sec = 24 game sec
    const totalMinutes = Math.floor(gameSeconds / 60);
    const hours = Math.floor(totalMinutes / 60) + 7; // start 7am
    const minutes = (totalMinutes % 60);

    this.gameTime.hours = hours % 24;
    this.gameTime.minutes = minutes;

    // Update phase
    if (this.gameTime.hours < 9) this.gamePhase = 'morning';
    else if (this.gameTime.hours < 17) this.gamePhase = 'work';
    else this.gamePhase = 'collection';

    // Update UI
    document.getElementById('timeRemaining').textContent = new Date(this.TIME_LIMIT_MS - elapsed).toISOString().substr(14, 5);
    document.querySelector('.digital-clock').textContent = 
      this.gameTime.hours.toString().padStart(2, '0') + ':' + this.gameTime.minutes.toString().padStart(2, '0');
    document.getElementById('currentPhase').textContent = this.gamePhase === 'morning' ? 'Rotina Matinal' : 
      this.gamePhase === 'work' ? 'Trabalho' : 'Coleta de Animais';
    document.getElementById('animalsRemaining').textContent = this.ANIMALS_TO_COLLECT - this.player.collected;
    document.getElementById('score').textContent = this.score;
    document.getElementById('animalCount').textContent = this.player.collected;
    document.getElementById('inventorySlots').textContent = this.inventory.length + '/20';
  }

  render() {
    // Clear canvas
    this.ctx.fillStyle = '#228B22';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Render tiles
    for (let y = 0; y < this.VIEWPORT_SIZE; y++) {
      for (let x = 0; x < this.VIEWPORT_SIZE; x++) {
        const mapX = this.camera.x + x;
        const mapY = this.camera.y + y;
        if (mapX < this.GRID_SIZE && mapY < this.GRID_SIZE) {
          const tile = this.map[mapY][mapX];
          this.ctx.fillStyle = this.getTileColor(tile);
          this.ctx.fillRect(x * this.TILE_SIZE, y * this.TILE_SIZE, this.TILE_SIZE, this.TILE_SIZE);

          // Tile border
          this.ctx.strokeStyle = '#90EE90';
          this.ctx.lineWidth = 1;
          this.ctx.strokeRect(x * this.TILE_SIZE, y * this.TILE_SIZE, this.TILE_SIZE, this.TILE_SIZE);
        }
      }
    }

    // Render animals
    for (let animal of this.animals) {
      if (!animal.collected) {
        const screenX = (animal.x - this.camera.x) * this.TILE_SIZE + this.TILE_SIZE / 2 - 8;
        const screenY = (animal.y - this.camera.y) * this.TILE_SIZE + this.TILE_SIZE / 2 - 8;
        if (screenX > -16 && screenX < this.canvas.width && screenY > -16 && screenY < this.canvas.height) {
          this.ctx.fillStyle = '#FF69B4';
          this.ctx.beginPath();
          this.ctx.arc(screenX + 8, screenY + 8, 8, 0, Math.PI * 2);
          this.ctx.fill();
        }
      }
    }

    // Render player (Noah - blue square)
    const playerScreenX = (this.player.x - this.camera.x) * this.TILE_SIZE + this.TILE_SIZE / 2 - 12;
    const playerScreenY = (this.player.y - this.camera.y) * this.TILE_SIZE + this.TILE_SIZE / 2 - 12;
    this.ctx.fillStyle = '#4169E1';
    this.ctx.fillRect(playerScreenX, playerScreenY, 24, 24);
    this.ctx.fillStyle = 'white';
    this.ctx.fillRect(playerScreenX + 6, playerScreenY + 6, 4, 4); // eye
    this.ctx.fillRect(playerScreenX + 14, playerScreenY + 6, 4, 4);

    // Mini-map
    this.renderMiniMap();
  }

  getTileColor(tile) {
    switch (tile) {
      case 0: return '#90EE90'; // grass
      case 1: return '#228B22'; // tree
      case 3: return '#DDA0DD'; // home
      case 4: return '#FFD700'; // work
      case 5: return '#FF4500'; // goal
      default: return '#90EE90';
    }
  }

  renderMiniMap() {
    const miniTile = 10;
    this.miniCtx.fillStyle = '#111';
    this.miniCtx.fillRect(0, 0, 200, 200);

    // Tiles
    for (let y = 0; y < this.GRID_SIZE; y++) {
      for (let x = 0; x < this.GRID_SIZE; x++) {
        this.miniCtx.fillStyle = this.getTileColor(this.map[y][x]);
        this.miniCtx.fillRect(x * miniTile, y * miniTile, miniTile, miniTile);
      }
    }

    // Player
    this.miniCtx.fillStyle = '#FF4444';
    this.miniCtx.fillRect(this.player.x * miniTile + 2, this.player.y * miniTile + 2, miniTile - 4, miniTile - 4);

    // Viewport
    this.miniCtx.strokeStyle = '#FFFF00';
    this.miniCtx.lineWidth = 2;
    this.miniCtx.strokeRect(this.camera.x * miniTile, this.camera.y * miniTile, this.VIEWPORT_SIZE * miniTile, this.VIEWPORT_SIZE * miniTile);

    // Remaining animals
    this.miniCtx.fillStyle = '#44FF44';
    let remaining = 0;
    for (let animal of this.animals) {
      if (!animal.collected) {
        this.miniCtx.fillRect(animal.x * miniTile + 4, animal.y * miniTile + 4, 2, 2);
        remaining++;
      }
    }
  }

  updateUI() {
    document.querySelector('.viewport-info span:nth-child(2)').textContent = `Posição: (${this.player.x},${this.player.y})`;
    // More UI updates in updateTime()
  }

  showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.getElementById('toastContainer').appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  gameLoop() {
    if (!this.gameRunning) return;

    this.handleInput();
    this.checkCollisions();
    this.updateTime();
    this.updateCamera();
    this.render();
    this.updateUI();

    requestAnimationFrame(() => this.gameLoop());
  }

  gameWon() {
    this.gameRunning = false;
    this.showToast('Parabéns! Você coletou todos os animais e chegou à Arca!', 'success');
    alert('Vitória! Noé salvou todos os animais!');
  }

  gameOver(reason) {
    this.gameRunning = false;
    this.showToast(reason + ' Game Over!', 'error');
    alert(reason + '\\nGame Over!');
  }
}

// Start game
const game = new PokecatolicoGame();