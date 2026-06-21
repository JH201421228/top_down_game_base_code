# Mini Hero Chronicle - Phaser Learning Starter

`phaser_hero_rpg_learning_roadmap_javascript.md`를 실제 코드로 진행하기 위한 Phaser 3 + JavaScript 학습 프로젝트다.

## 실행

Node.js 20.19 이상 또는 22.12 이상이 필요하다.

```bash
npm install
npm run dev
```

품질 검사는 다음 명령 하나로 실행한다.

```bash
npm run check
```

## 현재 제공되는 기준점

- React에서 Phaser 생성/정리
- 640x360 고정 게임 해상도와 반응형 Canvas
- Boot → Preload → Main Scene 전환
- 로컬 에셋 로딩
- Player 클래스 분리
- WASD / 방향키 이동
- 대각선 이동 속도 보정
- World bounds와 Camera follow
- 7~12주차용 JSON 데이터 샘플
- Tiled 레이어 및 에셋 경로 규칙

게임 화면에서 Enter 또는 클릭으로 이동 실습 Scene에 진입한다.

## 주요 구조

```text
src/game/
  GameManager.js
  config.js
  scenes/
  entities/
  systems/
  models/
  ui/
  data/
  utils/

public/assets/
  sprites/
  tilesets/
  maps/
  audio/

docs/
  ROADMAP_EXECUTION_GUIDE.md
```

주차별 수정 파일과 작업 원칙은 [실행 가이드](./docs/ROADMAP_EXECUTION_GUIDE.md)를 참고한다.

## 모바일 빌드

기존 Capacitor 구성을 유지한다. 웹 구현을 먼저 검증한 뒤 동기화한다.

```bash
npm run build:android
npm run build:ios
```

모바일 플랫폼 동기화 전에 항상 `npm run check`를 통과시킨다.
