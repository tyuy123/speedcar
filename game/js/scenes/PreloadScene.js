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
        this.generateObstacleCars();
    }

    generatePlayerCar() {
        const graphics = this.add.graphics();
        
        graphics.fillStyle(0x3498db, 1);
        graphics.fillRoundedRect(-25, -40, 50, 80, 8);
        
        graphics.fillStyle(0x2980b9, 1);
        graphics.fillRoundedRect(-20, -35, 40, 30, 5);
        
        graphics.fillStyle(0x000000, 1);
        graphics.fillRect(-25, -30, 10, 20);
        graphics.fillRect(15, -30, 10, 20);
        graphics.fillRect(-25, 10, 10, 20);
        graphics.fillRect(15, 10, 10, 20);
        
        graphics.fillStyle(0x85c1e9, 1);
        graphics.fillRoundedRect(-15, -28, 30, 15, 3);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-15, 38, 6, 8);
        graphics.fillEllipse(15, 38, 6, 8);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillEllipse(-15, -38, 6, 8);
        graphics.fillEllipse(15, -38, 6, 8);
        
        graphics.generateTexture('playerCar', 50, 80);
        graphics.destroy();
    }

    generateObstacleCars() {
        const colors = [0xe74c3c, 0x2ecc71, 0x9b59b6, 0xf39c12, 0xe91e63];
        
        colors.forEach((color, index) => {
            const graphics = this.add.graphics();
            
            graphics.fillStyle(color, 1);
            graphics.fillRoundedRect(-25, -40, 50, 80, 8);
            
            graphics.fillStyle(Phaser.Display.Color.IntegerToColor(color).darken(20).color, 1);
            graphics.fillRoundedRect(-20, -35, 40, 30, 5);
            
            graphics.fillStyle(0x000000, 1);
            graphics.fillRect(-25, -30, 10, 20);
            graphics.fillRect(15, -30, 10, 20);
            graphics.fillRect(-25, 10, 10, 20);
            graphics.fillRect(15, 10, 10, 20);
            
            graphics.fillStyle(0x85c1e9, 1);
            graphics.fillRoundedRect(-15, -28, 30, 15, 3);
            
            graphics.fillStyle(0xffffff, 1);
            graphics.fillEllipse(-15, 38, 6, 8);
            graphics.fillEllipse(15, 38, 6, 8);
            
            graphics.fillStyle(0xe74c3c, 1);
            graphics.fillEllipse(-15, -38, 6, 8);
            graphics.fillEllipse(15, -38, 6, 8);
            
            graphics.generateTexture(`obstacleCar${index}`, 50, 80);
            graphics.destroy();
        });
    }

    create() {
        this.scene.start('MenuScene');
    }
}
