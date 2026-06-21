# Systems

Scene에 종속되지 않는 게임 규칙을 배치한다.

로드맵을 진행하면서 아래 순서로 파일을 추가한다.

| 주차 | 파일 | 책임 |
|---|---|---|
| 5 | `CombatSystem.js` | 공격 판정, 데미지, 무적 시간 |
| 7 | `LevelSystem.js` | 경험치와 레벨업 |
| 8 | `InventorySystem.js` | 아이템 보유, 사용, 장착 |
| 9 | `DialogSystem.js` | 대화 데이터 진행 |
| 10 | `QuestSystem.js` | 퀘스트 상태와 목표 추적 |
| 12 | `SaveSystem.js` | localStorage 직렬화 |

원칙:

- System은 Phaser 화면 객체를 직접 만들지 않는다.
- Scene은 System을 생성하고 이벤트를 연결한다.
- 아이템, 적, 퀘스트 수치는 `src/game/data` JSON에서 읽는다.
