import Phaser from "phaser";
import { GAME_HEIGHT, GAME_WIDTH } from "./utils/constants";

export function createGameConfig(parent) {
    return {
        width: GAME_WIDTH,
        height: GAME_HEIGHT,
        type: Phaser.AUTO,
        parent,
        backgroundColor: "#050911",
        pixelArt: true,
        roundPixels: true,
        render: {
            antialias: false,
        },
        scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH,
        },
        physics: {
            default: "arcade",
            arcade: {
                gravity: { x: 0, y: 0 },
                debug: false,
            },
        },
    };
}

export const GAME_CONFIG = {
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    type: Phaser.AUTO,
    backgroundColor: "#050911",
    pixelArt: true,
};
