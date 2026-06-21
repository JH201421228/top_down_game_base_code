import Phaser from "phaser";
import { SCENE_KEYS } from "../utils/constants";

export class BootScene extends Phaser.Scene {
    constructor() {
        super(SCENE_KEYS.BOOT);
    }

    init() {
        this.registry.set("sceneFlow", [SCENE_KEYS.BOOT]);
    }

    preload() {
        this.cameras.main.setBackgroundColor("#050911");
    }

    create() {
        this.scene.start(SCENE_KEYS.PRELOAD);
    }
}
