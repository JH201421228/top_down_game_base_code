export const GAME_WIDTH = 640;
export const GAME_HEIGHT = 360;

export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 960;

export const PLAYER_SPEED = 190;

export const SCENE_KEYS = Object.freeze({
    BOOT: "BootScene",
    PRELOAD: "PreloadScene",
    MAIN: "MainScene",
    FIELD: "FieldScene",
    TOWN: "TownScene",
    DUNGEON: "DungeonScene",
    UI: "UIScene",
});

export const PLAYER_STATES = Object.freeze({
    IDLE: "Idle",
    MOVE: "Move",
    ATTACK: "Attack",
    HIT: "Hit",
    DEAD: "Dead",
});
