import Phaser from "phaser";
import { GAME_HEIGHT, GAME_WIDTH, SCENE_KEYS } from "../utils/constants";

export class MainScene extends Phaser.Scene {
    constructor() {
        super(SCENE_KEYS.MAIN);
    }

    create() {
        const sceneFlow = this.registry.get("sceneFlow") ?? [];
        this.registry.set("sceneFlow", [...sceneFlow, SCENE_KEYS.MAIN]);

        this.cameras.main.setBackgroundColor("#07101d");
        this.cameras.main.fadeIn(220, 5, 9, 17);

        this.createBackdrop();

        this.add
            .text(GAME_WIDTH / 2, 72, "MINI HERO CHRONICLE", {
                color: "#e9f8ff",
                fontFamily: "monospace",
                fontSize: "28px",
                fontStyle: "bold",
            })
            .setOrigin(0.5);

        this.add
            .text(GAME_WIDTH / 2, 106, "PHASER 3 LEARNING STARTER", {
                color: "#77d5ff",
                fontFamily: "monospace",
                fontSize: "12px",
                letterSpacing: 2,
            })
            .setOrigin(0.5);

        const flow = this.registry.get("sceneFlow").join("  →  ");
        this.add
            .text(GAME_WIDTH / 2, 170, flow, {
                align: "center",
                color: "#9fb6ca",
                fontFamily: "monospace",
                fontSize: "14px",
            })
            .setOrigin(0.5);

        this.add
            .text(GAME_WIDTH / 2, 204, "Scene lifecycle is ready. Next, inspect FieldScene and Player.", {
                align: "center",
                color: "#6f8497",
                fontFamily: "monospace",
                fontSize: "12px",
            })
            .setOrigin(0.5);

        this.startPrompt = this.add
            .text(GAME_WIDTH / 2, 286, "[ ENTER OR CLICK ]  OPEN MOVEMENT LAB", {
                color: "#f3d980",
                fontFamily: "monospace",
                fontSize: "15px",
                fontStyle: "bold",
            })
            .setOrigin(0.5);

        this.tweens.add({
            targets: this.startPrompt,
            alpha: 0.35,
            duration: 750,
            yoyo: true,
            repeat: -1,
        });

        this.input.keyboard.once("keydown-ENTER", () => this.startField());
        this.input.keyboard.once("keydown-SPACE", () => this.startField());
        this.input.once("pointerdown", () => this.startField());
    }

    createBackdrop() {
        const graphics = this.add.graphics();
        graphics.lineStyle(1, 0x173047, 0.35);

        for (let x = 0; x <= GAME_WIDTH; x += 32) {
            graphics.lineBetween(x, 0, x, GAME_HEIGHT);
        }

        for (let y = 0; y <= GAME_HEIGHT; y += 32) {
            graphics.lineBetween(0, y, GAME_WIDTH, y);
        }

        graphics.fillStyle(0x0d1d2d, 0.94);
        graphics.fillRoundedRect(78, 138, GAME_WIDTH - 156, 98, 12);
        graphics.lineStyle(1, 0x2c5774, 0.9);
        graphics.strokeRoundedRect(78, 138, GAME_WIDTH - 156, 98, 12);
    }

    startField() {
        this.scene.start(SCENE_KEYS.FIELD);
    }
}
