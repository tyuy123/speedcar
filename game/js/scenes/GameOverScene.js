class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }

    create() {
        this.cameras.main.setBackgroundColor('rgba(0, 0, 0, 0.8)');
        
        this.overlay = this.add.graphics();
        this.overlay.fillStyle(0x000000, 0.7);
        this.overlay.fillRect(0, 0, this.scale.width, this.scale.height);
        
        this.gameOverText = this.add.text(
            this.scale.width / 2,
            150,
            '游戏结束',
            {
                font: 'bold 48px Arial',
                fill: '#e74c3c',
                stroke: '#ffffff',
                strokeThickness: 3
            }
        ).setOrigin(0.5);
        
        this.scoreText = this.add.text(
            this.scale.width / 2,
            240,
            `分数: ${GameState.score}`,
            {
                font: 'bold 32px Arial',
                fill: GameConfig.colors.text
            }
        ).setOrigin(0.5);
        
        this.distanceText = this.add.text(
            this.scale.width / 2,
            290,
            `行驶距离: ${Math.floor(GameState.distance)}m`,
            {
                font: 'bold 24px Arial',
                fill: GameConfig.colors.accent
            }
        ).setOrigin(0.5);
        
        this.highScoreText = this.add.text(
            this.scale.width / 2,
            360,
            `最高分: ${GameState.highScore}`,
            {
                font: 'bold 28px Arial',
                fill: '#f39c12'
            }
        ).setOrigin(0.5);
        
        if (GameState.score >= GameState.highScore && GameState.score > 0) {
            this.newRecordText = this.add.text(
                this.scale.width / 2,
                410,
                '🎉 新纪录!',
                {
                    font: 'bold 24px Arial',
                    fill: '#2ecc71'
                }
            ).setOrigin(0.5);
        }
        
        this.restartButton = this.add.text(
            this.scale.width / 2,
            480,
            '再来一局',
            {
                font: 'bold 28px Arial',
                fill: GameConfig.colors.text,
                backgroundColor: '#3498db',
                padding: { x: 40, y: 15 }
            }
        ).setOrigin(0.5)
         .setInteractive({ useHandCursor: true });
        
        this.restartButton.on('pointerover', () => {
            this.restartButton.setStyle({
                backgroundColor: '#2980b9'
            });
        });
        
        this.restartButton.on('pointerout', () => {
            this.restartButton.setStyle({
                backgroundColor: '#3498db'
            });
        });
        
        this.restartButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });
        
        this.menuButton = this.add.text(
            this.scale.width / 2,
            550,
            '返回菜单',
            {
                font: 'bold 20px Arial',
                fill: GameConfig.colors.text,
                backgroundColor: '#95a5a6',
                padding: { x: 30, y: 10 }
            }
        ).setOrigin(0.5)
         .setInteractive({ useHandCursor: true });
        
        this.menuButton.on('pointerover', () => {
            this.menuButton.setStyle({
                backgroundColor: '#7f8c8d'
            });
        });
        
        this.menuButton.on('pointerout', () => {
            this.menuButton.setStyle({
                backgroundColor: '#95a5a6'
            });
        });
        
        this.menuButton.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
        
        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('GameScene');
        });
        
        this.input.keyboard.on('keydown-ENTER', () => {
            this.scene.start('GameScene');
        });
        
        this.input.keyboard.on('keydown-ESC', () => {
            this.scene.start('MenuScene');
        });
    }
}
