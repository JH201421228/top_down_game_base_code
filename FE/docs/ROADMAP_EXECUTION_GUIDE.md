# Phaser RPG 로드맵 실행 가이드

상위 폴더의 `phaser_hero_rpg_learning_roadmap_javascript.md`를 이 프로젝트에서 수행하기 위한 파일 단위 안내다.

## 현재 기준점

- 1주차: 실행 가능한 참조 구현
- 2주차: 실행 가능한 참조 구현
- 3~12주차: 폴더, 데이터 계약, 에셋 규칙 준비

첫 두 주차 코드는 정답으로 외우기보다 브레이크포인트와 로그를 추가해 생명주기와 입력 흐름을 확인한다.

## 반복 작업 순서

매 주차마다 다음 순서를 지킨다.

1. `npm run check`로 시작 상태를 확인한다.
2. 해당 주차의 파일만 우선 수정한다.
3. 브라우저에서 체크리스트를 직접 검증한다.
4. `npm run check`를 다시 실행한다.
5. 루트 로드맵의 체크박스와 개인 개발 로그를 갱신한다.

## 주차별 작업 위치

| 주차 | 주요 작업 파일 | 완료 기준 |
|---|---|---|
| 1 | `config.js`, `BootScene.js`, `PreloadScene.js`, `MainScene.js` | Scene 전환과 고정 해상도 설명 |
| 2 | `entities/Player.js`, `scenes/FieldScene.js` | 이동, 대각선 보정, 카메라 추적 |
| 3 | `public/assets/maps`, `public/assets/tilesets`, `TownScene.js` | Tiled 맵과 Collision layer 적용 |
| 4 | `PreloadScene.js`, `Player.js` | 방향별 Idle/Walk/Attack |
| 5 | `systems/CombatSystem.js`, `entities/Enemy.js` | 공격 범위 안의 적만 1회 피격 |
| 6 | `entities/Slime.js` | Idle/Patrol/Chase/Attack/Hit/Dead FSM |
| 7 | `models/PlayerStats.js`, `systems/LevelSystem.js`, `ui/StatusUI.js` | EXP와 레벨업 UI |
| 8 | `systems/InventorySystem.js`, `ui/InventoryUI.js`, `data/items.json` | 획득, 사용, 장착 |
| 9 | `entities/NPC.js`, `systems/DialogSystem.js`, `ui/DialogUI.js` | 거리 기반 상호작용과 대화 진행 |
| 10 | `systems/QuestSystem.js`, `ui/QuestUI.js`, `data/quests.json` | 수락, 추적, 완료, 보상 |
| 11 | `DungeonScene.js`, `entities/Boss.js`, `ui/BossHpBar.js` | 포탈, 2개 패턴, 2페이즈 |
| 12 | `systems/SaveSystem.js` | 새로고침 후 진행 복원 |

## 핵심 코드 읽기 순서

```text
React MainPage
  → GameManager.init()
  → Phaser.Game(config)
  → BootScene
  → PreloadScene
  → MainScene
  → FieldScene
  → Player.update()
```

React는 Phaser 캔버스를 마운트하고 제거하는 역할만 한다. 이동, 전투, UI와 같은 게임 로직을 React 컴포넌트에 넣지 않는다.

## 3주차 Tiled 시작 절차

1. Tiled에서 32x32 타일 크기의 Orthogonal 맵을 만든다.
2. `Ground`, `Decoration`, `Collision`, `Objects` 레이어를 만든다.
3. `Objects`에 `PlayerSpawn` object를 추가한다.
4. JSON을 `public/assets/maps/town.json`으로 내보낸다.
5. 타일셋 PNG를 `public/assets/tilesets`에 둔다.
6. `PreloadScene`에서 tilemap JSON과 tileset 이미지를 로드한다.
7. `TownScene`을 만들고 `SCENE_KEYS.TOWN`을 사용한다.

`FieldScene`의 절차적 체크무늬 배경은 이 단계에서 Tiled 맵으로 교체할 대상이다.

## 구현 경계

- Scene: 배치, Phaser 충돌 연결, Scene 전환
- Entity: 위치, 입력, 상태, 개별 행동
- System: 전투·퀘스트·인벤토리 같은 규칙
- Model: 저장 가능한 순수 데이터
- UI: 화면 표시와 사용자 입력 전달
- Data: 밸런스 수치와 콘텐츠

Scene 하나에 모든 로직을 넣으면 5주차 이후 수정 비용이 급격히 커진다. 새 기능을 추가하기 전에 위 책임 중 어디에 속하는지 먼저 결정한다.
