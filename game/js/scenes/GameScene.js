class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        
        this.road = null;
        this.player = null;
        this.obstacles = null;
        this.scoreText = null;
        this.distanceText = null;
        this.speedText = null;
        this.lastObstacleTime = 0;
        this.lanePositions = [];
        this.roadMarkers = [];
        this.pauseOverlay = null;
        this.pauseText = null;
        this.pauseHint = null;
        this.currentPlayerCar = null;
    }

    init() {
        GameState.score = 0;
        GameState.distance = 0;
        GameState.isGameOver = false;
        GameState.isPaused = false;
        GameState.currentSpeed = GameConfig.road.speed;
        
        const roadOffset = (GameConfig.width - GameConfig.road.roadWidth) / 2;
        this.lanePositions = [
            roadOffset + GameConfig.road.laneWidth / 2,
            roadOffset + GameConfig.road.laneWidth * 1.5,
            roadOffset + GameConfig.road.laneWidth * 2.5
        ];
        
        this.currentPlayerCar = CarData.getPlayerCar();
    }

    create() {
        this.createRoad();
        this.createPlayer();
        this.createObstacles();
        this.createUI();
        this.createControls();
        this.createCollisionDetection();
    }

    createRoad() {
        const roadOffset = (GameConfig.width - GameConfig.road.roadWidth) / 2;
        
        this.road = this.add.graphics();
        this.road.fillStyle(Phaser.Display.Color.HexStringToColor(GameConfig.colors.road).color, 1);
        this.road.fillRect(roadOffset, 0, GameConfig.road.roadWidth, GameConfig.height);
        
        this.road.lineStyle(5, Phaser.Display.Color.HexStringToColor(GameConfig.colors.roadBorder).color, 1);
        this.road.strokeRect(roadOffset, 0, GameConfig.road.roadWidth, GameConfig.height);
        
        const markerCount = 20;
        for (let i = 0; i < markerCount; i++) {
            const y = (GameConfig.height / markerCount) * i;
            this.createLaneMarker(roadOffset, y);
        }
    }

    createLaneMarker(roadOffset, startY) {
        const graphics = this.add.graphics();
        graphics.fillStyle(Phaser.Display.Color.HexStringToColor(GameConfig.colors.lane).color, 1);
        
        for (let i = 1; i < GameConfig.road.lanes; i++) {
            const x = roadOffset + GameConfig.road.laneWidth * i;
            graphics.fillRect(x - 3, 0, 6, 30);
        }
        
        const marker = this.add.container(0, startY);
        marker.add(graphics);
        this.roadMarkers.push(marker);
    }

    createPlayer() {
        const startLane = GameConfig.player.startLane;
        const x = this.lanePositions[startLane];
        const y = GameConfig.height - 120;
        
        let textureKey = 'playerCar';
        let width = GameConfig.player.width;
        let height = GameConfig.player.height;
        
        if (this.currentPlayerCar && this.currentPlayerCar.textureKey) {
            textureKey = this.currentPlayerCar.textureKey;
            if (this.currentPlayerCar.width) width = this.currentPlayerCar.width;
            if (this.currentPlayerCar.height) height = this.currentPlayerCar.height;
            
            console.log('使用玩家赛车:', textureKey, '尺寸:', width, 'x', height);
        }
        
        this.player = this.physics.add.image(x, y, textureKey);
        this.player.setCollideWorldBounds(true);
        this.player.setDisplaySize(width, height);
        this.player.body.setSize(width * 0.7, height * 0.8);
        this.player.currentLane = startLane;
    }

    createObstacles() {
        this.obstacles = this.physics.add.group({
            runChildUpdate: true,
            allowGravity: false,
            immovable: true
        });
    }

    createUI() {
        this.scoreText = this.add.text(
            20,
            20,
            `分数: ${GameState.score}`,
            {
                font: 'bold 24px Arial',
                fill: GameConfig.colors.text
            }
        );
        
        this.distanceText = this.add.text(
            20,
            50,
            `距离: ${Math.floor(GameState.distance)}m`,
            {
                font: 'bold 18px Arial',
                fill: GameConfig.colors.accent
            }
        );
        
        this.speedText = this.add.text(
            GameConfig.width - 20,
            20,
            `${Math.floor(GameState.currentSpeed * 20)} km/h`,
            {
                font: 'bold 20px Arial',
                fill: GameConfig.colors.accent
            }
        ).setOrigin(1, 0);
        
        this.createPauseUI();
    }
    
    createPauseUI() {
        this.pauseOverlay = this.add.graphics();
        this.pauseOverlay.fillStyle(0x000000, 0.7);
        this.pauseOverlay.fillRect(0, 0, GameConfig.width, GameConfig.height);
        this.pauseOverlay.setVisible(false);
        
        this.pauseText = this.add.text(
            GameConfig.width / 2,
            GameConfig.height / 2 - 30,
            '游戏暂停',
            {
                font: 'bold 36px Arial',
                fill: GameConfig.colors.text
            }
        ).setOrigin(0.5, 0.5);
        this.pauseText.setVisible(false);
        
        this.pauseHint = this.add.text(
            GameConfig.width / 2,
            GameConfig.height / 2 + 30,
            '按空格键继续',
            {
                font: 'bold 20px Arial',
                fill: GameConfig.colors.accent
            }
        ).setOrigin(0.5, 0.5);
        this.pauseHint.setVisible(false);
    }

    createControls() {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keys = this.input.keyboard.addKeys('A, D, LEFT, RIGHT, SPACE');
        
        this.input.on('pointerdown', (pointer) => {
            if (GameState.isGameOver || GameState.isPaused) return;
            
            if (pointer.x < this.scale.width / 2) {
                this.movePlayerLeft();
            } else {
                this.movePlayerRight();
            }
        });
        
        this.input.keyboard.on('keydown-LEFT', () => {
            if (!GameState.isPaused) this.movePlayerLeft();
        });
        this.input.keyboard.on('keydown-RIGHT', () => {
            if (!GameState.isPaused) this.movePlayerRight();
        });
        this.input.keyboard.on('keydown-A', () => {
            if (!GameState.isPaused) this.movePlayerLeft();
        });
        this.input.keyboard.on('keydown-D', () => {
            if (!GameState.isPaused) this.movePlayerRight();
        });
        
        this.input.keyboard.on('keydown-SPACE', () => {
            if (!GameState.isGameOver) {
                this.togglePause();
            }
        });
    }
    
    togglePause() {
        GameState.isPaused = !GameState.isPaused;
        
        this.pauseOverlay.setVisible(GameState.isPaused);
        this.pauseText.setVisible(GameState.isPaused);
        this.pauseHint.setVisible(GameState.isPaused);
        
        this.physics.world.isPaused = GameState.isPaused;
    }

    movePlayerLeft() {
        if (GameState.isGameOver) return;
        
        if (this.player.currentLane > 0) {
            this.player.currentLane--;
            this.tweenPlayerToLane();
        }
    }

    movePlayerRight() {
        if (GameState.isGameOver) return;
        
        if (this.player.currentLane < GameConfig.road.lanes - 1) {
            this.player.currentLane++;
            this.tweenPlayerToLane();
        }
    }

    tweenPlayerToLane() {
        const targetX = this.lanePositions[this.player.currentLane];
        
        this.tweens.add({
            targets: this.player,
            x: targetX,
            duration: 150,
            ease: 'Power2'
        });
        
        this.tweens.add({
            targets: this.player,
            angle: this.player.currentLane < 1 ? -15 : 
                   this.player.currentLane > 1 ? 15 : 0,
            duration: 100,
            yoyo: true,
            hold: 50
        });
    }

    createCollisionDetection() {
        this.physics.add.overlap(
            this.player,
            this.obstacles,
            this.handleCollision,
            null,
            this
        );
    }

    handleCollision(player, obstacle) {
        if (GameState.isGameOver) return;
        
        GameState.isGameOver = true;
        
        this.cameras.main.shake(500, 0.02);
        
        this.tweens.add({
            targets: this.player,
            angle: 180,
            alpha: 0.5,
            duration: 1000,
            ease: 'Power2'
        });
        
        this.time.delayedCall(1500, () => {
            if (GameState.score > GameState.highScore) {
                GameState.highScore = GameState.score;
            }
            this.scene.start('GameOverScene');
        });
    }

    update(time, delta) {
        if (GameState.isGameOver || GameState.isPaused) return;
        
        this.updateGameSpeed();
        this.updateRoad();
        this.updateScore(delta);
        this.updateObstacles(time);
        this.updateUI();
    }

    updateGameSpeed() {
        if (GameState.currentSpeed < GameConfig.road.maxSpeed) {
            GameState.currentSpeed += GameConfig.road.speedIncreaseRate;
        }
    }

    updateRoad() {
        this.roadMarkers.forEach(marker => {
            marker.y += GameState.currentSpeed;
            
            if (marker.y > GameConfig.height) {
                marker.y = -50;
            }
        });
    }

    updateScore(delta) {
        GameState.distance += (GameState.currentSpeed * delta) / 100;
        GameState.score = Math.floor(GameState.distance / 10);
    }

    updateObstacles(time) {
        const spawnInterval = Math.max(
            GameConfig.obstacles.minSpawnInterval,
            GameConfig.obstacles.spawnInterval - (GameState.currentSpeed * 50)
        );
        
        if (time - this.lastObstacleTime > spawnInterval) {
            this.spawnObstacle();
            this.lastObstacleTime = time;
        }
        
        this.obstacles.getChildren().forEach(obstacle => {
            if (obstacle.y > GameConfig.height + 100) {
                obstacle.destroy();
                GameState.score += 5;
            }
        });
    }

    spawnObstacle() {
        const availableLanes = [0, 1, 2];
        const lane = availableLanes[Math.floor(Math.random() * availableLanes.length)];
        const x = this.lanePositions[lane];
        
        const obstacleCar = CarData.getObstacleCar();
        
        let textureKey = 'obstacleCar0';
        let width = GameConfig.player.width;
        let height = GameConfig.player.height;
        
        if (obstacleCar && obstacleCar.textureKey) {
            textureKey = obstacleCar.textureKey;
            if (obstacleCar.width) width = obstacleCar.width;
            if (obstacleCar.height) height = obstacleCar.height;
        }
        
        const obstacle = this.obstacles.create(x, -100, textureKey);
        
        obstacle.setDisplaySize(width, height);
        obstacle.body.setSize(width * 0.7, height * 0.8);
        obstacle.setVelocityY(GameState.currentSpeed * 60);
        obstacle.lane = lane;
        obstacle.carData = obstacleCar;
    }

    updateUI() {
        this.scoreText.setText(`分数: ${GameState.score}`);
        this.distanceText.setText(`距离: ${Math.floor(GameState.distance)}m`);
        this.speedText.setText(`${Math.floor(GameState.currentSpeed * 20)} km/h`);
    }
}
