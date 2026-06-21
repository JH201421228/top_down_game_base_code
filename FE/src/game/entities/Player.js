import Phaser from "phaser";
import { directionFromVector, DIRECTIONS } from "../utils/direction";
import { PLAYER_SPEED, PLAYER_STATES } from "../utils/constants";

/**
 * [2주차] 플레이어 이동과 카메라
 *
 * 이 클래스에서 확인할 학습 내용:
 * 1. Arcade Physics Sprite
 * 2. 방향키 / WASD 입력
 * 3. Velocity를 이용한 이동
 * 4. 대각선 이동 속도 보정
 * 5. World Bounds 밖으로 나가지 않게 제한
 * 6. Scene과 플레이어 이동 책임 분리
 */
export class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        // [2주차 - Sprite]
        // 일반 Phaser.GameObjects.Sprite가 아니라 물리 기능이 포함된
        // Phaser.Physics.Arcade.Sprite를 상속한다.
        super(scene, x, y, "hero");

        // [2주차 - Arcade Physics]
        // 직접 만든 Player 객체를 현재 Scene의 표시 목록과 물리 월드에 등록한다.
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // [2주차 - 플레이어 상태]
        // 이동 속도와 방향, 현재 상태를 Scene 바깥의 Player 클래스가 관리한다.
        this.speed = PLAYER_SPEED;
        this.direction = DIRECTIONS.DOWN;
        this.state = PLAYER_STATES.IDLE;

        // [2주차 - World Bounds]
        // Player의 물리 Body가 FieldScene에서 설정한 물리 월드 경계를 벗어나지 못하게 한다.
        this.setCollideWorldBounds(true);

        // 화면 표시 순서다. 숫자가 큰 객체가 작은 객체보다 앞에 표시된다.
        this.setDepth(10);

        // 이미지 전체보다 작은 물리 충돌 영역을 설정한다.
        // setSize는 Body 크기, setOffset은 이미지 안에서 Body가 시작되는 위치다.
        this.body.setSize(20, 22);
        this.body.setOffset(6, 9);

        // [2주차 - Keyboard Input]
        // Phaser가 제공하는 방향키 입력 객체를 만든다.
        this.cursors = scene.input.keyboard.createCursorKeys();

        // [2주차 - Keyboard Input]
        // 방향키와 같은 동작을 하도록 WASD 키를 별도로 등록한다.
        this.keys = scene.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
        });
    }

    update() {
        // [2주차 - 입력을 방향 벡터로 변환]
        // 오른쪽 - 왼쪽 값으로 x축을, 아래 - 위 값으로 y축을 계산한다.
        //
        // 예:
        // 오른쪽만 입력: (1, 0)
        // 왼쪽 + 위 입력: (-1, -1)
        // 아무 입력 없음: (0, 0)
        const inputVector = new Phaser.Math.Vector2(
            Number(this.cursors.right.isDown || this.keys.right.isDown) -
                Number(this.cursors.left.isDown || this.keys.left.isDown),
            Number(this.cursors.down.isDown || this.keys.down.isDown) -
                Number(this.cursors.up.isDown || this.keys.up.isDown)
        );

        // [2주차 - 정지 처리]
        // 입력이 없다면 이전 프레임의 속도가 남지 않도록 Velocity를 0으로 만든다.
        if (inputVector.lengthSq() === 0) {
            this.setVelocity(0, 0);
            this.state = PLAYER_STATES.IDLE;
            return;
        }

        // 이동 벡터를 기준으로 캐릭터가 바라보는 방향을 갱신한다.
        // 4주차에는 이 방향을 방향별 애니메이션 선택에 사용한다.
        this.direction = directionFromVector(inputVector, this.direction);
        this.state = PLAYER_STATES.MOVE;

        // [2주차 - 대각선 속도 보정]
        // (-1, -1) 같은 대각선 벡터는 길이가 sqrt(2)이므로 그대로 사용하면
        // 상하좌우보다 약 1.414배 빠르다.
        // normalize()로 길이를 1로 만든 뒤 speed를 곱해 모든 방향의 속도를 동일하게 한다.
        inputVector.normalize().scale(this.speed);

        // [2주차 - Velocity 이동]
        // 좌표를 직접 변경하지 않고 물리 Body의 초당 이동 속도를 설정한다.
        // 실제 위치 이동은 Phaser Arcade Physics가 프레임마다 처리한다.
        this.setVelocity(inputVector.x, inputVector.y);
    }
}
