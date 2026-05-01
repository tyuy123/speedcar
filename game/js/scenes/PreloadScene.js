class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
    }

    preload() {
        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(this.scale.width / 2 - 160, this.scale.height / 2 - 25, 320, 50);
        
        const loadingText = this.make.text({
            x: this.scale.width / 2,
            y: this.scale.height / 2 - 50,
            text: 'Loading...',
            style: {
                font: '20px monospace',
                fill: '#ffffff'
            }
        });
        loadingText.setOrigin(0.5, 0.5);
        
        const percentText = this.make.text({
            x: this.scale.width / 2,
            y: this.scale.height / 2,
            text: '0%',
            style: {
                font: '18px monospace',
                fill: '#ffffff'
            }
        });
        percentText.setOrigin(0.5, 0.5);
        
        const assetText = this.make.text({
            x: this.scale.width / 2,
            y: this.scale.height / 2 + 50,
            text: '',
            style: {
                font: '18px monospace',
                fill: '#ffffff'
            }
        });
        assetText.setOrigin(0.5, 0.5);
        
        this.load.on('progress', (value) => {
            percentText.setText(parseInt(value * 100) + '%');
            progressBar.clear();
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(this.scale.width / 2 - 150, this.scale.height / 2 - 15, 300 * value, 30);
        });
        
        this.load.on('fileprogress', (file) => {
            assetText.setText('Loading asset: ' + file.key);
        });
        
        this.load.on('complete', () => {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
            percentText.destroy();
            assetText.destroy();
        });
        
        this.generateGraphics();
    }

    generateGraphics() {
        this.generatePlayerCar();
        this.generateSportsCar();
        this.generateTruck();
        this.generateSUV();
        this.generatePoliceCar();
        this.generateTaxi();
    }

    generatePlayerCar() {
        const graphics = this.add.graphics();
        
        graphics.fillStyle(0x3498db, 1);
        graphics.fillRoundedRect(-22, -38, 44, 76, 10);
        
        graphics.fillStyle(0x2980b9, 1);
        graphics.fillRoundedRect(-18, -30, 36, 28, 6);
        
        graphics.fillStyle(0x1a5276, 1);
        graphics.fillRoundedRect(-15, -26, 30, 12, 3);
        
        graphics.fillStyle(0x85c1e9, 0.9);
        graphics.fillRoundedRect(-14, -25, 28, 10, 2);
        
        graphics.fillStyle(0x1a5276, 1);
        graphics.fillRoundedRect(-15, 5, 30, 18, 3);
        
        graphics.fillStyle(0x85c1e9, 0.7);
        graphics.fillRoundedRect(-14, 6, 28, 16, 2);
        
        graphics.fillStyle(0x1a1a1a, 1);
        graphics.fillRoundedRect(-24, -32, 8, 16, 2);
        graphics.fillRoundedRect(16, -32, 8, 16, 2);
        graphics.fillRoundedRect(-24, 16, 8, 16, 2);
        graphics.fillRoundedRect(16, 16, 8, 16, 2);
        
        graphics.fillStyle(0x4a4a4a, 1);
        graphics.fillEllipse(-20, -24, 5, 6);
        graphics.fillEllipse(20, -24, 5, 6);
        graphics.fillEllipse(-20, 24, 5, 6);
        graphics.fillEllipse(20, 24, 5, 6);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-20, -24, 3, 4);
        graphics.fillEllipse(20, -24, 3, 4);
        graphics.fillEllipse(-20, 24, 3, 4);
        graphics.fillEllipse(20, 24, 3, 4);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-12, 36, 5, 4);
        graphics.fillEllipse(12, 36, 5, 4);
        
        graphics.fillStyle(0xffeb3b, 0.8);
        graphics.fillEllipse(-12, 36, 4, 3);
        graphics.fillEllipse(12, 36, 4, 3);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillEllipse(-12, -36, 5, 4);
        graphics.fillEllipse(12, -36, 5, 4);
        
        graphics.fillStyle(0xff6b6b, 0.8);
        graphics.fillEllipse(-12, -36, 4, 3);
        graphics.fillEllipse(12, -36, 4, 3);
        
        graphics.fillStyle(0x1a5276, 1);
        graphics.fillRoundedRect(-10, 30, 20, 4, 2);
        
        graphics.generateTexture('playerCar', 50, 80);
        graphics.destroy();
    }

    generateSportsCar() {
        const graphics = this.add.graphics();
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillRoundedRect(-24, -35, 48, 70, 8);
        
        graphics.fillStyle(0xc0392b, 1);
        graphics.fillRoundedRect(-20, -28, 40, 22, 5);
        
        graphics.fillStyle(0x922b21, 1);
        graphics.fillRoundedRect(-16, -24, 32, 10, 2);
        
        graphics.fillStyle(0x85c1e9, 0.85);
        graphics.fillRoundedRect(-15, -23, 30, 8, 2);
        
        graphics.fillStyle(0x1a1a1a, 1);
        graphics.fillRoundedRect(-26, -28, 7, 14, 2);
        graphics.fillRoundedRect(19, -28, 7, 14, 2);
        graphics.fillRoundedRect(-26, 14, 7, 14, 2);
        graphics.fillRoundedRect(19, 14, 7, 14, 2);
        
        graphics.fillStyle(0x4a4a4a, 1);
        graphics.fillEllipse(-22, -21, 4, 5);
        graphics.fillEllipse(22, -21, 4, 5);
        graphics.fillEllipse(-22, 21, 4, 5);
        graphics.fillEllipse(22, 21, 4, 5);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-12, 33, 4, 3);
        graphics.fillEllipse(12, 33, 4, 3);
        
        graphics.fillStyle(0xffeb3b, 0.9);
        graphics.fillEllipse(-12, 33, 3, 2);
        graphics.fillEllipse(12, 33, 3, 2);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillEllipse(-12, -35, 4, 3);
        graphics.fillEllipse(12, -35, 4, 3);
        
        graphics.fillStyle(0xff6b6b, 0.8);
        graphics.fillEllipse(-12, -35, 3, 2);
        graphics.fillEllipse(12, -35, 3, 2);
        
        graphics.fillStyle(0xf1c40f, 1);
        graphics.fillRect(-3, -36, 6, 3);
        
        graphics.generateTexture('obstacleCar0', 50, 80);
        graphics.destroy();
    }

    generateTruck() {
        const graphics = this.add.graphics();
        
        graphics.fillStyle(0x95a5a6, 1);
        graphics.fillRoundedRect(-24, -30, 48, 65, 4);
        
        graphics.fillStyle(0x7f8c8d, 1);
        graphics.fillRoundedRect(-22, -45, 44, 20, 4);
        
        graphics.fillStyle(0x5d6d7e, 1);
        graphics.fillRoundedRect(-18, -42, 36, 14, 3);
        
        graphics.fillStyle(0x85c1e9, 0.8);
        graphics.fillRoundedRect(-16, -41, 32, 12, 2);
        
        graphics.fillStyle(0x5d6d7e, 1);
        graphics.fillRoundedRect(-18, -20, 36, 25, 2);
        
        graphics.fillStyle(0x34495e, 1);
        graphics.fillRoundedRect(-15, -18, 30, 22, 2);
        
        graphics.fillStyle(0x2c3e50, 1);
        for (let i = 0; i < 3; i++) {
            graphics.fillRect(-12 + i * 10, -15, 2, 16);
        }
        
        graphics.fillStyle(0x1a1a1a, 1);
        graphics.fillRoundedRect(-26, -38, 8, 16, 2);
        graphics.fillRoundedRect(18, -38, 8, 16, 2);
        graphics.fillRoundedRect(-26, 8, 8, 16, 2);
        graphics.fillRoundedRect(18, 8, 8, 16, 2);
        
        graphics.fillStyle(0x4a4a4a, 1);
        graphics.fillEllipse(-22, -30, 5, 6);
        graphics.fillEllipse(22, -30, 5, 6);
        graphics.fillEllipse(-22, 16, 5, 6);
        graphics.fillEllipse(22, 16, 5, 6);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-15, 32, 5, 4);
        graphics.fillEllipse(15, 32, 5, 4);
        
        graphics.fillStyle(0xffeb3b, 0.8);
        graphics.fillEllipse(-15, 32, 4, 3);
        graphics.fillEllipse(15, 32, 4, 3);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillEllipse(-15, -45, 5, 4);
        graphics.fillEllipse(15, -45, 5, 4);
        
        graphics.fillStyle(0xff6b6b, 0.8);
        graphics.fillEllipse(-15, -45, 4, 3);
        graphics.fillEllipse(15, -45, 4, 3);
        
        graphics.fillStyle(0xe67e22, 1);
        graphics.fillRect(-8, 25, 16, 6);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(-6, 27, 12, 3);
        
        graphics.generateTexture('obstacleCar1', 50, 80);
        graphics.destroy();
    }

    generateSUV() {
        const graphics = this.add.graphics();
        
        graphics.fillStyle(0x27ae60, 1);
        graphics.fillRoundedRect(-23, -40, 46, 78, 8);
        
        graphics.fillStyle(0x1e8449, 1);
        graphics.fillRoundedRect(-20, -34, 40, 32, 6);
        
        graphics.fillStyle(0x145a32, 1);
        graphics.fillRoundedRect(-17, -30, 34, 14, 3);
        
        graphics.fillStyle(0x85c1e9, 0.85);
        graphics.fillRoundedRect(-16, -29, 32, 12, 2);
        
        graphics.fillStyle(0x145a32, 1);
        graphics.fillRoundedRect(-17, 2, 34, 18, 3);
        
        graphics.fillStyle(0x85c1e9, 0.7);
        graphics.fillRoundedRect(-16, 3, 32, 16, 2);
        
        graphics.fillStyle(0x1a1a1a, 1);
        graphics.fillRoundedRect(-25, -32, 8, 16, 2);
        graphics.fillRoundedRect(17, -32, 8, 16, 2);
        graphics.fillRoundedRect(-25, 16, 8, 16, 2);
        graphics.fillRoundedRect(17, 16, 8, 16, 2);
        
        graphics.fillStyle(0x4a4a4a, 1);
        graphics.fillEllipse(-21, -24, 5, 6);
        graphics.fillEllipse(21, -24, 5, 6);
        graphics.fillEllipse(-21, 24, 5, 6);
        graphics.fillEllipse(21, 24, 5, 6);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-21, -24, 3, 4);
        graphics.fillEllipse(21, -24, 3, 4);
        graphics.fillEllipse(-21, 24, 3, 4);
        graphics.fillEllipse(21, 24, 3, 4);
        
        graphics.fillStyle(0x95a5a6, 1);
        graphics.fillRoundedRect(-20, -42, 40, 4, 2);
        
        graphics.fillStyle(0x7f8c8d, 1);
        graphics.fillRect(-15, -42, 3, 4);
        graphics.fillRect(-5, -42, 3, 4);
        graphics.fillRect(5, -42, 3, 4);
        graphics.fillRect(12, -42, 3, 4);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-12, 36, 5, 4);
        graphics.fillEllipse(12, 36, 5, 4);
        
        graphics.fillStyle(0xffeb3b, 0.8);
        graphics.fillEllipse(-12, 36, 4, 3);
        graphics.fillEllipse(12, 36, 4, 3);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillEllipse(-12, -40, 5, 4);
        graphics.fillEllipse(12, -40, 5, 4);
        
        graphics.fillStyle(0xff6b6b, 0.8);
        graphics.fillEllipse(-12, -40, 4, 3);
        graphics.fillEllipse(12, -40, 4, 3);
        
        graphics.generateTexture('obstacleCar2', 50, 80);
        graphics.destroy();
    }

    generatePoliceCar() {
        const graphics = this.add.graphics();
        
        graphics.fillStyle(0x2c3e50, 1);
        graphics.fillRoundedRect(-22, -38, 44, 76, 10);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRoundedRect(-22, -38, 44, 38, 10);
        
        graphics.fillStyle(0x2c3e50, 1);
        graphics.fillRect(-22, -5, 44, 5);
        
        graphics.fillStyle(0x2471a3, 1);
        graphics.fillRoundedRect(-18, -30, 36, 22, 5);
        
        graphics.fillStyle(0x1a5276, 1);
        graphics.fillRoundedRect(-15, -26, 30, 10, 3);
        
        graphics.fillStyle(0x85c1e9, 0.85);
        graphics.fillRoundedRect(-14, -25, 28, 8, 2);
        
        graphics.fillStyle(0x2471a3, 1);
        graphics.fillRoundedRect(-18, 0, 36, 18, 3);
        
        graphics.fillStyle(0x85c1e9, 0.7);
        graphics.fillRoundedRect(-17, 1, 34, 16, 2);
        
        graphics.fillStyle(0x1a1a1a, 1);
        graphics.fillRoundedRect(-24, -30, 7, 14, 2);
        graphics.fillRoundedRect(17, -30, 7, 14, 2);
        graphics.fillRoundedRect(-24, 16, 7, 14, 2);
        graphics.fillRoundedRect(17, 16, 7, 14, 2);
        
        graphics.fillStyle(0x4a4a4a, 1);
        graphics.fillEllipse(-20, -23, 4, 5);
        graphics.fillEllipse(20, -23, 4, 5);
        graphics.fillEllipse(-20, 23, 4, 5);
        graphics.fillEllipse(20, 23, 4, 5);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillRoundedRect(-12, -42, 10, 5, 2);
        
        graphics.fillStyle(0x3498db, 1);
        graphics.fillRoundedRect(2, -42, 10, 5, 2);
        
        graphics.fillStyle(0x2c3e50, 1);
        graphics.fillRect(-10, -39, 20, 3);
        
        graphics.fillStyle(0x2c3e50, 1);
        graphics.fillRect(-22, 10, 44, 4);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(-22, 8, 44, 2);
        graphics.fillRect(-22, 14, 44, 2);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-12, 36, 5, 4);
        graphics.fillEllipse(12, 36, 5, 4);
        
        graphics.fillStyle(0xffeb3b, 0.8);
        graphics.fillEllipse(-12, 36, 4, 3);
        graphics.fillEllipse(12, 36, 4, 3);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillEllipse(-12, -38, 5, 4);
        graphics.fillEllipse(12, -38, 5, 4);
        
        graphics.fillStyle(0xff6b6b, 0.8);
        graphics.fillEllipse(-12, -38, 4, 3);
        graphics.fillEllipse(12, -38, 4, 3);
        
        graphics.generateTexture('obstacleCar3', 50, 80);
        graphics.destroy();
    }

    generateTaxi() {
        const graphics = this.add.graphics();
        
        graphics.fillStyle(0xf1c40f, 1);
        graphics.fillRoundedRect(-23, -40, 46, 78, 9);
        
        graphics.fillStyle(0xd4ac0d, 1);
        graphics.fillRoundedRect(-19, -32, 38, 28, 6);
        
        graphics.fillStyle(0xb79509, 1);
        graphics.fillRoundedRect(-16, -28, 32, 12, 3);
        
        graphics.fillStyle(0x85c1e9, 0.85);
        graphics.fillRoundedRect(-15, -27, 30, 10, 2);
        
        graphics.fillStyle(0xb79509, 1);
        graphics.fillRoundedRect(-16, 2, 32, 18, 3);
        
        graphics.fillStyle(0x85c1e9, 0.7);
        graphics.fillRoundedRect(-15, 3, 30, 16, 2);
        
        graphics.fillStyle(0x1a1a1a, 1);
        graphics.fillRoundedRect(-25, -30, 7, 14, 2);
        graphics.fillRoundedRect(18, -30, 7, 14, 2);
        graphics.fillRoundedRect(-25, 16, 7, 14, 2);
        graphics.fillRoundedRect(18, 16, 7, 14, 2);
        
        graphics.fillStyle(0x4a4a4a, 1);
        graphics.fillEllipse(-21, -23, 5, 6);
        graphics.fillEllipse(21, -23, 5, 6);
        graphics.fillEllipse(-21, 23, 5, 6);
        graphics.fillEllipse(21, 23, 5, 6);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-21, -23, 3, 4);
        graphics.fillEllipse(21, -23, 3, 4);
        graphics.fillEllipse(-21, 23, 3, 4);
        graphics.fillEllipse(21, 23, 3, 4);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRoundedRect(-15, -44, 30, 6, 2);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillRect(-5, -43, 10, 4);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(-12, -43, 6, 4);
        graphics.fillRect(6, -43, 6, 4);
        
        graphics.fillStyle(0x2c3e50, 1);
        graphics.fillRoundedRect(-12, -8, 24, 20, 3);
        
        graphics.fillStyle(0xf1c40f, 1);
        graphics.fillRect(-10, -6, 20, 3);
        graphics.fillRect(-10, 8, 20, 3);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(-8, -3, 16, 11);
        
        graphics.fillStyle(0x2c3e50, 1);
        graphics.fillRect(-6, -1, 12, 7);
        
        graphics.fillStyle(0xf1c40f, 1);
        graphics.fillRect(-4, 1, 2, 3);
        graphics.fillRect(-1, 1, 2, 3);
        graphics.fillRect(2, 1, 2, 3);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-12, 36, 5, 4);
        graphics.fillEllipse(12, 36, 5, 4);
        
        graphics.fillStyle(0xffeb3b, 0.9);
        graphics.fillEllipse(-12, 36, 4, 3);
        graphics.fillEllipse(12, 36, 4, 3);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillEllipse(-12, -40, 5, 4);
        graphics.fillEllipse(12, -40, 5, 4);
        
        graphics.fillStyle(0xff6b6b, 0.8);
        graphics.fillEllipse(-12, -40, 4, 3);
        graphics.fillEllipse(12, -40, 4, 3);
        
        graphics.generateTexture('obstacleCar4', 50, 80);
        graphics.destroy();
    }

    create() {
        this.scene.start('MenuScene');
    }
}
