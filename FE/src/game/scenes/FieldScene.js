import Phaser from "phaser";
import { Player } from "../entities/Player";
import {
    GAME_HEIGHT,
    GAME_WIDTH,
    SCENE_KEYS,
    WORLD_HEIGHT,
    WORLD_WIDTH,
} from "../utils/constants";

export class FieldScene extends Phaser.Scene {
    constructor() {
        super(SCENE_KEYS.FIELD);
    }

    create() {
        // [2주차 - World Bounds]
        // Arcade Physics가 계산할 수 있는 물리 월드의 전체 크기를 지정한다.
        // Player.setCollideWorldBounds(true)와 함께 사용해야 플레이어가 경계에서 멈춘다.
        this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

        // [2주차 - Camera Bounds]
        // 카메라도 월드 밖의 빈 공간까지 이동하지 않도록 같은 크기의 경계를 설정한다.
        this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
        this.cameras.main.setBackgroundColor("#102519");

        // 학습용으로 화면보다 넓은 임시 필드를 만든다.
        // 넓은 월드가 있어야 아래 Camera follow 동작을 확인할 수 있다.
        // 이 부분은 3주차에 Tiled 타일맵으로 교체할 예정이다.
        this.createLearningField();

        // [2주차 - Player 클래스 분리]
        // Scene은 플레이어를 배치하고 연결하는 역할만 담당한다.
        // 입력과 이동 계산은 entities/Player.js 내부에서 처리한다.
        this.player = new Player(this, WORLD_WIDTH / 2, WORLD_HEIGHT / 2);

        // [2주차 - Camera follow]
        // Main Camera가 플레이어의 위치를 계속 따라가게 한다.
        // 두 번째 인수 true는 정수 위치 반올림을 활성화한다.
        // 0.12 값은 x/y 방향 보간 비율이며 값이 작을수록 카메라가 부드럽게 따라온다.
        this.cameras.main.startFollow(this.player, true, 0.12, 0.12);

        // 픽셀아트가 카메라의 소수점 위치 때문에 흐려지는 현상을 줄인다.
        this.cameras.main.setRoundPixels(true);

        this.createHud();

        this.input.keyboard.on("keydown-ESC", () => {
            this.scene.start(SCENE_KEYS.MAIN);
        });

        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.input.keyboard.removeAllListeners("keydown-ESC");
        });
    }

    update() {
        // [2주차 - Scene update와 Player update 연결]
        // Phaser가 매 프레임 FieldScene.update()를 호출하고,
        // Scene은 Player에게 이번 프레임의 입력과 이동 처리를 위임한다.
        this.player.update();

        // 학습 확인용 HUD:
        // 현재 위치, 방향, 이동 상태를 실시간으로 표시한다.
        this.statusText.setText(
            `x ${Math.round(this.player.x)}  y ${Math.round(this.player.y)}  ` +
                `${this.player.direction} / ${this.player.state}`
        );
    }

    createLearningField() {
        // [2주차 보조 코드]
        // 카메라 이동 범위를 확인하기 위한 임시 월드 배경이다.
        // 타일맵 학습 내용은 아니며 3주차에 제거하거나 교체한다.
        const graphics = this.add.graphics();
        graphics.fillStyle(0x142f20);
        graphics.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

        for (let y = 0; y < WORLD_HEIGHT; y += 32) {
            for (let x = 0; x < WORLD_WIDTH; x += 32) {
                const alternate = (x / 32 + y / 32) % 2 === 0;
                graphics.fillStyle(alternate ? 0x193923 : 0x173520, 1);
                graphics.fillRect(x, y, 32, 32);
            }
        }

        graphics.lineStyle(3, 0x4f8a5f, 0.65);
        graphics.strokeRect(3, 3, WORLD_WIDTH - 6, WORLD_HEIGHT - 6);

        this.add
            .text(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 - 90, "WEEK 2 MOVEMENT LAB", {
                color: "#9bd7a8",
                fontFamily: "monospace",
                fontSize: "26px",
                fontStyle: "bold",
            })
            .setOrigin(0.5);
    }

    createHud() {
        // [2주차 보조 코드]
        // HUD는 카메라가 움직여도 화면에 고정되어야 하므로 setScrollFactor(0)을 사용한다.
        // setScrollFactor(0)은 Camera follow 핵심 구현은 아니지만,
        // 월드 객체와 화면 UI의 좌표 체계가 다르다는 점을 확인할 수 있다.
        const panel = this.add
            .rectangle(12, 12, 320, 64, 0x07101d, 0.9)
            .setOrigin(0)
            .setScrollFactor(0)
            .setDepth(100);
        panel.setStrokeStyle(1, 0x31566f, 1);

        this.add
            .text(24, 23, "WASD / ARROWS: MOVE    ESC: MENU", {
                color: "#d9efff",
                fontFamily: "monospace",
                fontSize: "12px",
            })
            .setScrollFactor(0)
            .setDepth(101);

        this.statusText = this.add
            .text(24, 47, "", {
                color: "#77d5ff",
                fontFamily: "monospace",
                fontSize: "12px",
            })
            .setScrollFactor(0)
            .setDepth(101);

        this.add
            .text(GAME_WIDTH - 12, GAME_HEIGHT - 12, "Week 3: replace this field with a Tiled map", {
                color: "#c9d8a2",
                fontFamily: "monospace",
                fontSize: "11px",
            })
            .setOrigin(1)
            .setScrollFactor(0)
            .setDepth(101);
    }
}
