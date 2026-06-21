import Phaser from "phaser";
import { GAME_HEIGHT, GAME_WIDTH, SCENE_KEYS } from "../utils/constants";

export class PreloadScene extends Phaser.Scene {
    constructor() {
        super(SCENE_KEYS.PRELOAD);
    }

    preload() {
        const centerX = GAME_WIDTH / 2;
        const centerY = GAME_HEIGHT / 2;

        this.add
            .text(centerX, centerY - 34, "PRELOAD SCENE", {
                color: "#77d5ff",
                fontFamily: "monospace",
                fontSize: "18px",
            })
            .setOrigin(0.5);

        const track = this.add.rectangle(centerX, centerY, 260, 10, 0x17283a);
        const bar = this.add.rectangle(track.x - track.width / 2, centerY, 0, 10, 0x77d5ff);
        bar.setOrigin(0, 0.5);

        this.load.on("progress", (progress) => {
            bar.width = track.width * progress;
        });

        this.load.setPath("assets");
        this.load.svg("hero", "sprites/hero.svg", { width: 32, height: 32 });
    }

    create() {
        const sceneFlow = this.registry.get("sceneFlow") ?? [];
        this.registry.set("sceneFlow", [...sceneFlow, SCENE_KEYS.PRELOAD]);
        this.scene.start(SCENE_KEYS.MAIN);
    }
}
