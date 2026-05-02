class PreloadScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PreloadScene' });
        this.loadedFromBackend = false;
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
    }

    async create() {
        try {
            await this.loadFromBackend();
        } catch (error) {
            console.warn('无法从后端加载车辆数据，将使用默认图形:', error);
            this.generateDefaultGraphics();
        }
        
        this.scene.start('MenuScene');
    }

    async loadFromBackend() {
        console.log('正在从后端加载车辆数据...');
        
        const baseUrl = GameConfig.api.baseUrl;
        
        const response = await fetch(`${baseUrl}/cars?is_active=true`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data && data.items && data.items.length > 0) {
            const playerCars = data.items.filter(car => car.car_type === 'player');
            const obstacleCars = data.items.filter(car => car.car_type === 'obstacle');
            
            console.log(`从后端加载到 ${playerCars.length} 辆玩家赛车, ${obstacleCars.length} 辆障碍物赛车`);
            
            if (playerCars.length === 0 && obstacleCars.length === 0) {
                throw new Error('后端没有可用的车辆数据');
            }
            
            await this.loadCarImages(playerCars, 'player');
            await this.loadCarImages(obstacleCars, 'obstacle');
            
            CarData.playerCars = playerCars.filter(car => car.image_url);
            CarData.obstacleCars = obstacleCars.filter(car => car.image_url);
            CarData.useBackendData = true;
            
            if (CarData.playerCars.length === 0 && playerCars.length > 0) {
                console.warn('玩家赛车没有图片，为这些车辆生成默认纹理...');
                playerCars.forEach((car, index) => {
                    if (!car.image_url) {
                        this.generateCarTextureWithColor(car, `playerCar_${car.id}`);
                        car.textureKey = `playerCar_${car.id}`;
                        CarData.playerCars.push(car);
                    }
                });
            }
            
            if (CarData.obstacleCars.length === 0 && obstacleCars.length > 0) {
                console.warn('障碍物赛车没有图片，为这些车辆生成默认纹理...');
                obstacleCars.forEach((car, index) => {
                    if (!car.image_url) {
                        this.generateCarTextureWithColor(car, `obstacleCar_${car.id}`);
                        car.textureKey = `obstacleCar_${car.id}`;
                        CarData.obstacleCars.push(car);
                    }
                });
            }
            
            if (CarData.playerCars.length === 0) {
                console.warn('仍然没有可用的玩家赛车，使用默认生成的图形');
                this.generatePlayerCar();
                CarData.playerCars.push({
                    id: -1,
                    textureKey: 'playerCar',
                    width: GameConfig.player.width,
                    height: GameConfig.player.height
                });
            }
            
            if (CarData.obstacleCars.length === 0) {
                console.warn('仍然没有可用的障碍物赛车，使用默认生成的图形');
                this.generateDefaultObstacleCars();
                for (let i = 0; i < 5; i++) {
                    CarData.obstacleCars.push({
                        id: -i - 1,
                        textureKey: `obstacleCar${i}`,
                        width: GameConfig.player.width,
                        height: GameConfig.player.height
                    });
                }
            }
            
            console.log('车辆数据加载完成');
            console.log('玩家赛车:', CarData.playerCars.length);
            console.log('障碍物赛车:', CarData.obstacleCars.length);
            
        } else {
            throw new Error('后端返回空数据');
        }
    }

    async loadCarImages(cars, type) {
        const loadPromises = [];
        
        for (const car of cars) {
            if (car.image_url) {
                const imageUrl = `${GameConfig.api.baseUrl.replace('/api', '')}${car.image_url}`;
                const textureKey = `${type}Car_${car.id}`;
                
                const loadPromise = new Promise((resolve) => {
                    this.load.image(textureKey, imageUrl);
                    
                    this.load.once(`filecomplete-image-${textureKey}`, () => {
                        console.log(`已加载图片: ${textureKey} - ${imageUrl}`);
                        car.textureKey = textureKey;
                        resolve();
                    });
                    
                    this.load.once(`loaderror`, (file) => {
                        if (file.key === textureKey) {
                            console.warn(`加载图片失败: ${imageUrl}，将使用默认纹理`);
                            car.textureKey = null;
                            resolve();
                        }
                    });
                });
                
                loadPromises.push(loadPromise);
            }
        }
        
        this.load.start();
        
        await Promise.all(loadPromises);
    }

    generateCarTextureWithColor(car, textureKey) {
        const graphics = this.add.graphics();
        
        let color = 0xe74c3c;
        if (car.color) {
            try {
                color = parseInt(car.color.replace('#', '0x'));
            } catch (e) {
                console.warn('解析颜色失败:', car.color);
            }
        } else if (car.car_type === 'player') {
            color = 0x3498db;
        }
        
        const width = car.width || GameConfig.player.width;
        const height = car.height || GameConfig.player.height;
        
        graphics.fillStyle(color, 1);
        graphics.fillRoundedRect(-width/2 + 5, -height/2 + 5, width - 10, height - 10, 8);
        
        const darkerColor = Phaser.Display.Color.IntegerToColor(color);
        darkerColor.darken(30);
        graphics.fillStyle(darkerColor.color, 1);
        graphics.fillRoundedRect(-width/2 + 8, -height/2 + 12, width - 16, height * 0.35, 5);
        
        graphics.fillStyle(0x85c1e9, 0.9);
        graphics.fillRoundedRect(-width/2 + 10, -height/2 + 15, width - 20, height * 0.25, 3);
        
        graphics.fillStyle(0x1a1a1a, 1);
        graphics.fillRoundedRect(-width/2, -height/2 + 18, 8, 14, 2);
        graphics.fillRoundedRect(width/2 - 8, -height/2 + 18, 8, 14, 2);
        graphics.fillRoundedRect(-width/2, height/2 - 22, 8, 14, 2);
        graphics.fillRoundedRect(width/2 - 8, height/2 - 22, 8, 14, 2);
        
        graphics.fillStyle(0xffffff, 1);
        graphics.fillEllipse(-width/2 + 12, height/2 - 8, 5, 4);
        graphics.fillEllipse(width/2 - 12, height/2 - 8, 5, 4);
        
        graphics.fillStyle(0xffeb3b, 0.8);
        graphics.fillEllipse(-width/2 + 12, height/2 - 8, 4, 3);
        graphics.fillEllipse(width/2 - 12, height/2 - 8, 4, 3);
        
        graphics.fillStyle(0xe74c3c, 1);
        graphics.fillEllipse(-width/2 + 12, -height/2 + 8, 5, 4);
        graphics.fillEllipse(width/2 - 12, -height/2 + 8, 5, 4);
        
        graphics.generateTexture(textureKey, width, height);
        graphics.destroy();
        
        console.log(`已生成纹理: ${textureKey} (宽度: ${width}, 高度: ${height})`);
    }

    generateDefaultGraphics() {
        console.log('使用默认图形...');
        
        this.generatePlayerCar();
        this.generateDefaultObstacleCars();
        
        CarData.playerCars.push({
            id: -1,
            textureKey: 'playerCar',
            width: GameConfig.player.width,
            height: GameConfig.player.height
        });
        
        for (let i = 0; i < 5; i++) {
            CarData.obstacleCars.push({
                id: -i - 1,
                textureKey: `obstacleCar${i}`,
                width: GameConfig.player.width,
                height: GameConfig.player.height
            });
        }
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

    generateDefaultObstacleCars() {
        const colors = [0xe74c3c, 0x27ae60, 0x95a5a6, 0x2c3e50, 0xf1c40f];
        
        colors.forEach((color, index) => {
            const graphics = this.add.graphics();
            
            graphics.fillStyle(color, 1);
            graphics.fillRoundedRect(-24, -35, 48, 70, 8);
            
            const darkerColor = Phaser.Display.Color.IntegerToColor(color);
            darkerColor.darken(30);
            graphics.fillStyle(darkerColor.color, 1);
            graphics.fillRoundedRect(-20, -28, 40, 22, 5);
            
            graphics.fillStyle(0x85c1e9, 0.85);
            graphics.fillRoundedRect(-15, -23, 30, 8, 2);
            
            graphics.fillStyle(0x1a1a1a, 1);
            graphics.fillRoundedRect(-26, -28, 7, 14, 2);
            graphics.fillRoundedRect(19, -28, 7, 14, 2);
            graphics.fillRoundedRect(-26, 14, 7, 14, 2);
            graphics.fillRoundedRect(19, 14, 7, 14, 2);
            
            graphics.fillStyle(0xffffff, 1);
            graphics.fillEllipse(-12, 33, 4, 3);
            graphics.fillEllipse(12, 33, 4, 3);
            
            graphics.fillStyle(0xe74c3c, 1);
            graphics.fillEllipse(-12, -35, 4, 3);
            graphics.fillEllipse(12, -35, 4, 3);
            
            graphics.generateTexture(`obstacleCar${index}`, 50, 80);
            graphics.destroy();
        });
    }
}
