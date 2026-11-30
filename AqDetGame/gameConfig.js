window.GAME_WIDTH = 1600;
window.GAME_HEIGHT = 800;

document.documentElement.style.setProperty(
    "--game-width",
    `${window.GAME_WIDTH}px`
);
document.documentElement.style.setProperty(
    "--game-height",
    `${window.GAME_HEIGHT}px`
);
document.documentElement.style.setProperty(
    "--game-aspect-ratio",
    String(window.GAME_WIDTH / window.GAME_HEIGHT)
);
