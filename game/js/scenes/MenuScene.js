class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        this.cameras.main.setBackgroundColor(GameConfig.backgroundColor);
        
        this.titleText = this.add.text(
            this.scale.width / 2,
            150,
            'SPEED CAR',
            {
                font: 'bold 48px Arial',
                fill: GameConfig.colors.accent,
                stroke: '#ffffff',
                strokeThickness: 3
            }
        ).setOrigin(0.5);
        
        this.subtitleText = this.add.text(
            this.scale.width / 2,
            200,
            '极速赛车',
            {
                font: 'bold 24px Arial',
                fill: GameConfig.colors.text
            }
        ).setOrigin(0.5);
        
        this.playerCar = this.add.image(
            this.scale.width / 2,
            320,
            'playerCar'
        ).setScale(1.5);
        
        this.highScoreText = this.add.text(
            this.scale.width / 2,
            420,
            `最高分: ${GameState.highScore}`,
            {
                font: 'bold 20px Arial',
                fill: GameConfig.colors.accent
            }
        ).setOrigin(0.5);
        
        this.startButton = this.add.text(
            this.scale.width / 2,
            480,
            '开始游戏',
            {
                font: 'bold 28px Arial',
                fill: GameConfig.colors.text,
                backgroundColor: GameConfig.colors.accent,
                padding: { x: 40, y: 15 }
            }
        ).setOrigin(0.5)
         .setInteractive({ useHandCursor: true });
        
        this.startButton.on('pointerover', () => {
            this.startButton.setStyle({
                backgroundColor: '#e67e22'
            });
        });
        
        this.startButton.on('pointerout', () => {
            this.startButton.setStyle({
                backgroundColor: GameConfig.colors.accent
            });
        });
        
        this.startButton.on('pointerdown', () => {
            this.scene.start('GameScene');
        });
        
        this.instructionText = this.add.text(
            this.scale.width / 2,
            550,
            '使用 ← → 方向键或 A D 键控制赛车',
            {
                font: '14px Arial',
                fill: '#888888'
            }
        ).setOrigin(0.5);
        
        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('GameScene');
        });
        
        this.input.keyboard.on('keydown-ENTER', () => {
            this.scene.start('GameScene');
        });
    }

    update() {
        this.playerCar.angle = Math.sin(this.time.now / 500) * 5;
    }
}
