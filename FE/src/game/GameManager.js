import Phaser from "phaser";
import { createGameConfig } from "./config";
import { BootScene } from "./scenes/BootScene";
import { FieldScene } from "./scenes/FieldScene";
import { MainScene } from "./scenes/MainScene";
import { PreloadScene } from "./scenes/PreloadScene";

export class GameManager {
    constructor() {
        this.game = null;
        this.isInitialized = false;
    }

    init(container) {
        if (this.isInitialized) {
            this.destroy();
        }

        if (!container) {
            throw new Error("[GameManager] Phaser를 마운트할 DOM 컨테이너가 필요합니다.");
        }

        const config = {
            ...createGameConfig(container),
            scene: [BootScene, PreloadScene, MainScene, FieldScene],
        };

        this.game = new Phaser.Game(config);
        this.isInitialized = true;
    }

    destroy() {
        if (this.game) {
            this.game.destroy(true);
            this.game = null;
            this.isInitialized = false;
        }
    }

    switchScene(sceneKey) {
        if (this.game) {
            this.game.scene.start(sceneKey);
        }
    }

    getCurrentScene() {
        return this.game?.scene?.getScenes(true)?.[0] ?? null;
    }
}

export const gameManager = new GameManager();
