const GameConfig = {
    width: 400,
    height: 600,
    backgroundColor: '#1a1a2e',
    
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    
    scale: {
        mode: 'FIT',
        autoCenter: 'CENTER_BOTH'
    },
    
    road: {
        lanes: 3,
        laneWidth: 100,
        roadWidth: 300,
        speed: 5,
        maxSpeed: 12,
        speedIncreaseRate: 0.001
    },
    
    player: {
        startLane: 1,
        speed: 8,
        width: 50,
        height: 80
    },
    
    obstacles: {
        spawnInterval: 1500,
        minSpawnInterval: 600,
        types: ['car', 'truck', 'bus']
    },
    
    colors: {
        road: '#2c3e50',
        roadBorder: '#34495e',
        lane: '#ecf0f1',
        player: '#3498db',
        obstacle: '#e74c3c',
        text: '#ffffff',
        accent: '#f39c12'
    }
};

const GameState = {
    score: 0,
    highScore: 0,
    distance: 0,
    isGameOver: false,
    isPaused: false,
    currentSpeed: GameConfig.road.speed
};
