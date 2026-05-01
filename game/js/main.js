const game = new Phaser.Game({
    type: Phaser.AUTO,
    width: GameConfig.width,
    height: GameConfig.height,
    backgroundColor: GameConfig.backgroundColor,
    physics: GameConfig.physics,
    scale: GameConfig.scale,
    parent: 'game-container',
    scene: [
        PreloadScene,
        MenuScene,
        GameScene,
        GameOverScene
    ]
});

window.addEventListener('resize', () => {
    game.scale.refresh();
});
