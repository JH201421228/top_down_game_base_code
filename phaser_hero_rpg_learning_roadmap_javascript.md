# Phaser 기반 영웅서기 스타일 2D 액션 RPG 러닝 로드맵

> 목표: **Phaser + JavaScript**로 옛날 피처폰 게임인 **영웅서기 스타일의 2D 액션 RPG 프로토타입**을 만든다.  
> 최종 산출물: **마을 1개, 필드 1개, 던전 1개, 보스 1종, NPC/퀘스트/전투/레벨업/저장 기능이 포함된 10~20분 분량의 플레이 가능한 게임**

---

## 0. 전체 방향

영웅서기 같은 게임은 겉보기에는 단순해 보여도 내부적으로는 여러 시스템이 결합되어 있다.

핵심 요소는 다음과 같다.

```text
1. 2D 타일맵
2. 플레이어 이동
3. 방향별 애니메이션
4. 실시간 전투
5. 몬스터 AI
6. 레벨 / 경험치 / 스탯
7. 아이템 / 장비 / 인벤토리
8. NPC 대화
9. 퀘스트
10. 저장 / 불러오기
```

처음부터 완성형 RPG를 만들려고 하면 범위가 너무 커진다.  
따라서 이 로드맵은 **작은 기능을 하나씩 구현하면서 최종적으로 미니 RPG를 완성하는 방식**으로 설계한다.

---

## 1. 추천 기술 스택

| 영역 | 추천 기술 | 이유 |
|---|---|---|
| 게임 프레임워크 | Phaser 3 | 웹 2D 게임 개발에 적합하고 자료가 많음 |
| 언어 | JavaScript | Phaser 예제와 호환성이 높고 브라우저 게임 개발에 바로 적용 가능 |
| 번들러 | Vite | 빠른 개발 서버와 간단한 설정 |
| 맵 에디터 | Tiled | 타일맵 제작에 적합 |
| 이미지 툴 | Aseprite / LibreSprite / Piskel | 픽셀아트 제작 |
| 저장 방식 | localStorage → 추후 IndexedDB | 초기 구현이 쉬움 |
| 배포 | Vercel / Netlify / GitHub Pages | 웹 게임 배포가 쉬움 |
| 코드 스타일 | ES Modules + Class 기반 구조 | JavaScript에서도 객체 역할을 명확히 분리하기 좋음 |

---

## 2. 최종 프로젝트 목표

### 게임 콘셉트

```text
제목: Mini Hero Chronicle
장르: 2D 탑다운 액션 RPG
플랫폼: Web Browser
그래픽: 16x16 또는 32x32 픽셀아트
플레이타임: 10~20분
```

### 최종 구현 범위

```text
[마을]
- NPC 2명
- 상점 또는 회복 NPC 1명
- 퀘스트 시작 지점

[필드]
- 슬라임, 고블린 등 일반 몬스터
- 경험치 획득
- 아이템 드랍

[던전]
- 문 / 포탈
- 몬스터 배치
- 보스방 입장

[보스]
- HP 50% 이하 패턴 변화
- 클리어 이벤트

[시스템]
- 이동
- 공격
- 피격
- 사망
- 레벨업
- 인벤토리
- 장비
- 스킬
- 퀘스트
- 저장 / 불러오기
```

---

## 3. 전체 학습 로드맵 요약

| 주차 | 목표 | 핵심 산출물 |
|---|---|---|
| 1주차 | Phaser 기본 구조 이해 | 빈 프로젝트 + Scene 전환 |
| 2주차 | 플레이어 이동 | 캐릭터 이동 + 카메라 추적 |
| 3주차 | 타일맵 | 마을 맵 + 벽 충돌 |
| 4주차 | 애니메이션 | Idle / Walk / Attack 애니메이션 |
| 5주차 | 전투 시스템 | 공격 판정 + 몬스터 피격 |
| 6주차 | 몬스터 AI | 순찰 / 추격 / 공격 / 사망 |
| 7주차 | RPG 스탯 | HP / 공격력 / 경험치 / 레벨업 |
| 8주차 | 아이템 / 인벤토리 | 포션 / 장비 / 아이템 사용 |
| 9주차 | NPC / 대화 | 대화창 + 선택지 |
| 10주차 | 퀘스트 | 슬라임 처치 퀘스트 |
| 11주차 | 던전 / 보스 | 던전 입장 + 보스 전투 |
| 12주차 | 저장 / 완성도 개선 | 저장 / 불러오기 + 배포 |

---

# 1주차: Phaser 프로젝트 세팅과 Scene 구조

## 목표

Phaser 프로젝트를 생성하고, 게임의 기본 실행 구조를 이해한다.

## 공부할 것

```text
- Phaser Game Config
- Scene
- preload / create / update 생명주기
- Asset loading
- Vite + JavaScript 프로젝트 구조
```

## 구현할 것

```text
1. Vite + JavaScript 프로젝트 생성
2. Phaser 설치
3. BootScene 생성
4. PreloadScene 생성
5. MainScene 생성
6. Scene 전환 구현
```

## 추천 폴더 구조

```text
src/
  main.js
  game.js
  scenes/
    BootScene.js
    PreloadScene.js
    MainScene.js
```

## 체크리스트

- [ ] 브라우저에서 Phaser Canvas가 보인다.
- [ ] `preload`, `create`, `update`의 역할을 설명할 수 있다.
- [ ] Scene을 최소 2개 이상 만들고 전환할 수 있다.
- [ ] 게임 해상도를 고정할 수 있다.

## 산출물

```text
검은 배경 화면에서 게임이 실행되고,
BootScene → PreloadScene → MainScene으로 전환되는 기본 프로젝트
```

---

# 2주차: 플레이어 이동과 카메라

## 목표

플레이어 캐릭터를 키보드로 움직이고, 카메라가 플레이어를 따라가게 만든다.

## 공부할 것

```text
- Arcade Physics
- Sprite
- Keyboard Input
- Velocity
- Camera follow
- World bounds
```

## 구현할 것

```text
1. Player 클래스 생성
2. WASD / 방향키 이동
3. 대각선 이동 속도 보정
4. 플레이어가 화면 밖으로 나가지 않게 처리
5. 카메라가 플레이어를 따라가게 처리
```

## 추천 구조

```text
src/
  entities/
    Player.js
  scenes/
    FieldScene.js
```

## 핵심 개념

플레이어는 단순 이미지가 아니라 **상태와 행동을 가진 객체**로 관리한다.

```text
Player
- position
- velocity
- direction
- speed
- state
```

## 체크리스트

- [ ] 플레이어가 상하좌우로 이동한다.
- [ ] 대각선 이동이 과하게 빠르지 않다.
- [ ] 카메라가 플레이어를 따라간다.
- [ ] 플레이어 이동 코드를 Scene이 아니라 Player 클래스에 분리했다.

## 산출물

```text
넓은 필드 위에서 캐릭터가 움직이고,
카메라가 자연스럽게 따라오는 화면
```

---

# 3주차: Tiled 기반 타일맵과 충돌

## 목표

Tiled로 마을 또는 필드 맵을 만들고 Phaser에서 불러온다.

## 공부할 것

```text
- Tiled Map Editor
- Tile Layer
- Object Layer
- Tileset
- Collision Layer
- Phaser Tilemap
```

## 구현할 것

```text
1. Tiled 설치
2. 32x32 타일 기준 마을 맵 제작
3. Ground Layer 생성
4. Wall Layer 생성
5. Object Layer 생성
6. Phaser에서 JSON 맵 로드
7. 벽 충돌 처리
```

## 추천 맵 구조

```text
Town Map
- Ground Layer
- Decoration Layer
- Collision Layer
- Object Layer
  - PlayerSpawn
  - NPC
  - Portal
```

## 체크리스트

- [ ] Tiled에서 만든 맵을 Phaser에서 불러온다.
- [ ] 벽, 나무, 집 등에 충돌이 적용된다.
- [ ] 플레이어 시작 위치를 Object Layer에서 읽는다.
- [ ] 맵 경계 밖으로 나가지 않는다.

## 산출물

```text
작은 마을 맵에서 캐릭터가 이동하고,
벽과 건물에 막히는 화면
```

---

# 4주차: 캐릭터 애니메이션

## 목표

플레이어의 방향별 이동과 공격 애니메이션을 구현한다.

## 공부할 것

```text
- SpriteSheet
- Animation
- Frame rate
- Animation key
- Direction-based animation
```

## 구현할 것

```text
1. Idle 애니메이션
2. Walk 애니메이션
3. Attack 애니메이션
4. 방향별 애니메이션
   - up
   - down
   - left
   - right
5. 이동 상태에 따라 애니메이션 자동 전환
```

## 플레이어 상태 예시

```text
Idle
Move
Attack
Hit
Dead
```

## 체크리스트

- [ ] 이동 방향에 따라 다른 애니메이션이 재생된다.
- [ ] 멈추면 Idle 애니메이션이 재생된다.
- [ ] 공격 버튼을 누르면 Attack 애니메이션이 재생된다.
- [ ] 공격 중에는 이동하지 않도록 처리했다.

## 산출물

```text
영웅서기처럼 캐릭터가 방향별로 걷고 공격하는 기본 조작감
```

---

# 5주차: 전투 시스템 기초

## 목표

검 공격, 공격 판정, 몬스터 피격을 구현한다.

## 공부할 것

```text
- HitBox
- HurtBox
- Collision overlap
- Damage calculation
- Attack cooldown
- Invincibility time
```

## 구현할 것

```text
1. 공격 버튼 추가
2. 공격 방향에 따라 HitBox 생성
3. 몬스터 HurtBox와 overlap 체크
4. 데미지 적용
5. 몬스터 HP 감소
6. 피격 이펙트
7. 몬스터 사망 처리
```

## 전투 구조

```text
Player Attack
  ↓
HitBox 생성
  ↓
Enemy HurtBox와 충돌
  ↓
Damage 계산
  ↓
Enemy HP 감소
  ↓
Enemy Hit 또는 Dead 상태 전환
```

## 체크리스트

- [ ] 공격 버튼을 누르면 공격 판정이 생긴다.
- [ ] 몬스터가 공격 범위 안에 있을 때만 데미지를 받는다.
- [ ] 몬스터 HP가 0이 되면 사라진다.
- [ ] 공격 쿨타임이 적용된다.
- [ ] 한 번의 공격으로 중복 데미지가 과하게 들어가지 않는다.

## 산출물

```text
플레이어가 슬라임을 공격해서 처치할 수 있는 전투 프로토타입
```

---

# 6주차: 몬스터 AI와 FSM

## 목표

몬스터가 플레이어를 발견하고 추격하며 공격하게 만든다.

## 공부할 것

```text
- Finite State Machine, FSM
- Distance check
- Chase behavior
- Attack range
- Patrol behavior
- Knockback
```

## 몬스터 상태

```text
Idle
Patrol
Chase
Attack
Hit
Dead
```

## 구현할 것

```text
1. 슬라임 Enemy 클래스 생성
2. 일정 범위 안에 플레이어가 들어오면 추격
3. 공격 범위 안에 들어오면 공격
4. 피격 시 잠깐 멈춤
5. HP 0이면 사망
```

## 체크리스트

- [ ] 몬스터가 기본적으로 대기 또는 순찰한다.
- [ ] 플레이어가 가까이 오면 추격한다.
- [ ] 일정 거리 안에 오면 공격한다.
- [ ] 플레이어가 멀어지면 원래 위치로 돌아간다.
- [ ] 몬스터 상태 전환이 명확하다.

## 산출물

```text
플레이어를 따라오고 공격하는 기본 몬스터 AI
```

---

# 7주차: RPG 스탯과 레벨업

## 목표

HP, MP, 공격력, 방어력, 경험치, 레벨업을 구현한다.

## 공부할 것

```text
- Character Stat Model
- Exp table
- Level scaling
- Damage formula
- UI binding
```

## 기본 스탯

```text
level
exp
maxHp
hp
maxMp
mp
attack
defense
speed
gold
```

## 데미지 공식 예시

```text
finalDamage = max(1, attacker.attack - defender.defense)
```

## 경험치 테이블 예시

```json
{
  "1": 0,
  "2": 100,
  "3": 250,
  "4": 500,
  "5": 900
}
```

## 구현할 것

```text
1. PlayerStats 생성
2. EnemyStats 생성
3. 몬스터 처치 시 경험치 획득
4. 경험치가 기준치를 넘으면 레벨업
5. 레벨업 시 HP / 공격력 증가
6. 상태 UI 표시
```

## 체크리스트

- [ ] 몬스터 처치 시 경험치가 오른다.
- [ ] 경험치가 충분하면 레벨업한다.
- [ ] 레벨업 시 능력치가 상승한다.
- [ ] HP 바와 EXP 바가 표시된다.

## 산출물

```text
몬스터를 잡으며 성장하는 RPG 기본 루프
```

---

# 8주차: 아이템, 장비, 인벤토리

## 목표

포션, 무기, 방어구, 인벤토리 UI를 구현한다.

## 공부할 것

```text
- Data-driven design
- JSON item database
- Inventory model
- Equipment slot
- UI interaction
```

## 아이템 데이터 예시

```json
{
  "id": "potion_small",
  "name": "Small Potion",
  "type": "consumable",
  "effect": {
    "hp": 50
  },
  "price": 30
}
```

## 장비 데이터 예시

```json
{
  "id": "iron_sword",
  "name": "Iron Sword",
  "type": "weapon",
  "stats": {
    "attack": 5
  },
  "price": 150
}
```

## 구현할 것

```text
1. 아이템 JSON 작성
2. Inventory 클래스 생성
3. 아이템 획득
4. 포션 사용
5. 무기 장착
6. 장착 시 스탯 반영
7. 인벤토리 UI 열기 / 닫기
```

## 체크리스트

- [ ] 아이템을 획득할 수 있다.
- [ ] 인벤토리에서 아이템 목록을 볼 수 있다.
- [ ] 포션을 사용하면 HP가 회복된다.
- [ ] 무기를 장착하면 공격력이 오른다.
- [ ] 데이터는 코드가 아니라 JSON으로 관리한다.

## 산출물

```text
아이템을 줍고, 포션을 쓰고, 무기를 장착할 수 있는 RPG 인벤토리
```

---

# 9주차: NPC 대화 시스템

## 목표

NPC와 상호작용하고 대화창을 띄운다.

## 공부할 것

```text
- Interaction range
- Dialog box
- Text rendering
- Dialog data
- Choice UI
```

## 대화 데이터 예시

```json
{
  "npc_village_elder": {
    "name": "Village Elder",
    "dialogs": [
      "마을 밖에 슬라임이 늘어나고 있네.",
      "자네가 슬라임을 5마리만 처치해주겠나?"
    ]
  }
}
```

## 구현할 것

```text
1. NPC 클래스 생성
2. 플레이어가 가까이 가면 상호작용 가능 표시
3. Space 또는 Enter로 대화 시작
4. 대화창 UI 생성
5. 다음 문장 넘기기
6. 대화 종료
```

## 체크리스트

- [ ] NPC 근처에서 상호작용 키를 누르면 대화가 열린다.
- [ ] 대화 문장이 순서대로 출력된다.
- [ ] 대화 중에는 플레이어 이동이 멈춘다.
- [ ] 대화 데이터가 JSON으로 분리되어 있다.

## 산출물

```text
마을 NPC와 대화할 수 있는 시스템
```

---

# 10주차: 퀘스트 시스템

## 목표

슬라임 처치 퀘스트를 구현한다.

## 공부할 것

```text
- Quest state
- Quest objective
- Event system
- Kill count tracking
- Reward system
```

## 퀘스트 상태

```text
NotStarted
InProgress
Completed
Rewarded
```

## 퀘스트 데이터 예시

```json
{
  "quest_slime_001": {
    "title": "슬라임 소탕",
    "description": "마을 밖 슬라임 5마리를 처치하자.",
    "objectives": [
      {
        "type": "kill",
        "target": "slime",
        "count": 5
      }
    ],
    "rewards": {
      "exp": 100,
      "gold": 50,
      "items": ["potion_small"]
    }
  }
}
```

## 구현할 것

```text
1. QuestManager 생성
2. NPC 대화를 통해 퀘스트 수락
3. 슬라임 처치 수 카운트
4. 목표 달성 시 완료 상태로 변경
5. NPC에게 돌아가 보상 획득
```

## 체크리스트

- [ ] NPC에게서 퀘스트를 받을 수 있다.
- [ ] 몬스터 처치 수가 카운트된다.
- [ ] 목표 달성 시 퀘스트 완료 상태가 된다.
- [ ] 보상을 받을 수 있다.
- [ ] 퀘스트 상태가 UI에 표시된다.

## 산출물

```text
NPC에게 퀘스트를 받고, 몬스터를 잡고, 보상을 받는 기본 RPG 루프
```

---

# 11주차: 던전과 보스전

## 목표

던전 맵과 보스 몬스터를 구현한다.

## 공부할 것

```text
- Scene transition
- Portal object
- Boss pattern
- Phase system
- Camera bounds per map
```

## 구현할 것

```text
1. DungeonScene 생성
2. 필드에서 던전으로 이동하는 포탈 구현
3. 던전 몬스터 배치
4. 보스방 입장 이벤트
5. 보스 HP 바
6. 보스 패턴 2개 이상 구현
7. HP 50% 이하에서 2페이즈 전환
```

## 보스 패턴 예시

```text
패턴 1: 플레이어 추격 후 근접 공격
패턴 2: 일정 시간마다 돌진
패턴 3: HP 50% 이하에서 공격 속도 증가
```

## 체크리스트

- [ ] 필드에서 던전으로 이동할 수 있다.
- [ ] 던전 맵에 충돌이 적용된다.
- [ ] 보스 HP 바가 표시된다.
- [ ] 보스가 최소 2개 이상의 패턴을 가진다.
- [ ] 보스를 처치하면 클리어 이벤트가 발생한다.

## 산출물

```text
던전에 입장해서 보스를 처치하는 미니 RPG 클라이맥스
```

---

# 12주차: 저장, polish, 배포

## 목표

게임 진행 상황을 저장하고, 플레이 가능한 형태로 배포한다.

## 공부할 것

```text
- localStorage
- Save data schema
- Game state serialization
- Build
- Deploy
```

## 저장 데이터 예시

```json
{
  "player": {
    "level": 3,
    "exp": 250,
    "hp": 120,
    "maxHp": 150,
    "gold": 300,
    "position": {
      "map": "field",
      "x": 320,
      "y": 240
    }
  },
  "inventory": [
    "potion_small",
    "iron_sword"
  ],
  "equipment": {
    "weapon": "iron_sword",
    "armor": null
  },
  "quests": {
    "quest_slime_001": "Rewarded"
  }
}
```

## 구현할 것

```text
1. SaveManager 생성
2. localStorage에 저장
3. 게임 시작 시 저장 데이터 불러오기
4. 저장 버튼 또는 자동 저장 구현
5. 사운드 추가
6. 타격 이펙트 추가
7. UI 정리
8. 웹 배포
```

## 체크리스트

- [ ] 게임을 저장할 수 있다.
- [ ] 새로고침 후에도 진행 상황이 유지된다.
- [ ] UI가 최소한으로 정리되어 있다.
- [ ] 조작법 안내가 있다.
- [ ] 웹에서 실행 가능한 링크로 배포했다.

## 산출물

```text
브라우저에서 실행 가능한 영웅서기 스타일 2D 액션 RPG 프로토타입
```

---

# 4. 추천 프로젝트 폴더 구조

```text
src/
  main.js
  game.js

  scenes/
    BootScene.js
    PreloadScene.js
    TownScene.js
    FieldScene.js
    DungeonScene.js
    UIScene.js

  entities/
    Player.js
    Enemy.js
    Slime.js
    Goblin.js
    Boss.js
    NPC.js
    ItemDrop.js

  systems/
    CombatSystem.js
    InventorySystem.js
    QuestSystem.js
    DialogSystem.js
    SaveSystem.js
    LevelSystem.js

  ui/
    StatusUI.js
    InventoryUI.js
    DialogUI.js
    QuestUI.js
    BossHpBar.js

  data/
    items.json
    enemies.json
    quests.json
    dialogs.json
    skills.json
    expTable.json

  models/
    ItemModel.js
    EnemyModel.js
    QuestModel.js
    SkillModel.js
    SaveDataModel.js

  utils/
    direction.js
    math.js
    constants.js

public/
  assets/
    sprites/
    tilesets/
    maps/
    audio/
```

---

# 5. 핵심 설계 원칙

## 5.1 Scene은 너무 뚱뚱하게 만들지 않는다

나쁜 구조:

```text
FieldScene 안에 이동, 전투, 몬스터 AI, UI, 퀘스트 로직이 전부 들어감
```

좋은 구조:

```text
FieldScene은 객체를 배치하고 시스템을 연결하는 역할만 담당
전투는 CombatSystem
퀘스트는 QuestSystem
인벤토리는 InventorySystem
대화는 DialogSystem
```

---

## 5.2 데이터는 JSON으로 분리한다

나쁜 구조:

```javascript
if (itemId === 'iron_sword') {
  attack += 5;
}
```

좋은 구조:

```json
{
  "id": "iron_sword",
  "name": "Iron Sword",
  "type": "weapon",
  "stats": {
    "attack": 5
  }
}
```

게임은 데이터가 많아질수록 코드에 직접 박아 넣으면 유지보수가 어려워진다.  
아이템, 몬스터, 스킬, 퀘스트, 대화는 최대한 JSON으로 분리한다.

---

## 5.3 전투는 상태 머신으로 관리한다

플레이어와 몬스터 모두 상태 머신을 사용한다.

```text
Player State
- Idle
- Move
- Attack
- Hit
- Dead

Enemy State
- Idle
- Patrol
- Chase
- Attack
- Hit
- Dead
```

상태 머신을 쓰면 다음 문제가 줄어든다.

```text
- 공격 중 이동하는 문제
- 죽은 몬스터가 계속 공격하는 문제
- 피격 중 중복 입력 문제
- 애니메이션이 꼬이는 문제
```

---

## 5.4 작게 완성하고 확장한다

처음부터 다음 기능을 모두 만들려고 하면 실패 확률이 높다.

```text
- 직업 4개
- 스킬 30개
- 장비 100개
- 맵 20개
- 몬스터 50종
```

처음에는 이렇게 줄인다.

```text
- 직업 1개
- 기본 공격 1개
- 스킬 1개
- 마을 1개
- 필드 1개
- 던전 1개
- 몬스터 2종
- 보스 1종
```

---

# 6. 최소 기능 버전, MVP

## MVP 목표

```text
마을에서 NPC에게 퀘스트를 받고,
필드로 나가 슬라임 5마리를 잡고,
보상을 받은 뒤,
던전에 들어가 보스를 처치한다.
```

## MVP 기능 목록

| 기능 | 필요 여부 |
|---|---|
| 플레이어 이동 | 필수 |
| 타일맵 | 필수 |
| 충돌 | 필수 |
| 공격 | 필수 |
| 몬스터 피격 | 필수 |
| 몬스터 AI | 필수 |
| HP / EXP | 필수 |
| 레벨업 | 필수 |
| NPC 대화 | 필수 |
| 퀘스트 | 필수 |
| 인벤토리 | 선택 |
| 장비 | 선택 |
| 스킬 | 선택 |
| 저장 | 선택, 하지만 권장 |
| 사운드 | 선택 |
| 보스 | 권장 |

---

# 7. 학습 순서별 구현 미션

## Mission 1: 움직이는 캐릭터

```text
목표: 빈 화면에서 캐릭터 이동
완료 조건: WASD로 캐릭터 이동 가능
```

## Mission 2: 맵 충돌

```text
목표: Tiled 맵 불러오기
완료 조건: 벽을 통과하지 못함
```

## Mission 3: 공격

```text
목표: 공격 버튼 구현
완료 조건: 공격 모션과 공격 판정 생성
```

## Mission 4: 슬라임 처치

```text
목표: 몬스터 HP 구현
완료 조건: 슬라임을 공격해서 제거 가능
```

## Mission 5: 슬라임 AI

```text
목표: 몬스터 추격
완료 조건: 슬라임이 가까운 플레이어를 따라옴
```

## Mission 6: 레벨업

```text
목표: 경험치 시스템
완료 조건: 슬라임 처치 시 EXP 증가, 일정 수치에서 레벨업
```

## Mission 7: NPC 대화

```text
목표: 대화창 구현
완료 조건: NPC와 대화 가능
```

## Mission 8: 퀘스트

```text
목표: 슬라임 처치 퀘스트
완료 조건: NPC에게 퀘스트 수락 → 슬라임 처치 → 보상 획득
```

## Mission 9: 던전

```text
목표: 맵 전환
완료 조건: 포탈을 통해 던전으로 이동
```

## Mission 10: 보스

```text
목표: 보스전 구현
완료 조건: 보스를 처치하면 게임 클리어
```

---

# 8. 일일 학습 루틴

하루 2시간 기준으로 다음 루틴을 추천한다.

```text
30분: 개념 학습
60분: 직접 구현
20분: 버그 수정
10분: 개발 로그 작성
```

개발 로그 예시:

```markdown
## 2026-06-21

### 오늘 구현한 것
- Player 이동 구현
- Camera follow 적용

### 막힌 것
- 대각선 이동 시 속도가 빨라짐

### 해결한 것
- velocity normalize 적용

### 다음 할 일
- 타일맵 불러오기
```

---

# 9. 추천 개발 순서

실제 개발은 아래 순서로 진행한다.

```text
1. 프로젝트 세팅
2. Scene 구조
3. Player 이동
4. Camera
5. Tiled 맵 로드
6. Collision
7. Animation
8. Attack
9. Enemy
10. Damage
11. Enemy AI
12. EXP / Level
13. UI
14. NPC
15. Dialog
16. Quest
17. Inventory
18. Dungeon
19. Boss
20. Save / Load
21. Sound / Effect
22. Deploy
```

---

# 10. 중간 점검 기준

## 1개월 차 완료 기준

```text
- 캐릭터 이동
- 타일맵
- 충돌
- 애니메이션
- 기본 공격
```

이 시점에서 게임은 아직 RPG는 아니지만, 조작 가능한 액션 게임의 형태를 갖춘다.

## 2개월 차 완료 기준

```text
- 몬스터 AI
- 전투
- HP / EXP
- 레벨업
- 인벤토리 기초
```

이 시점에서 전투 루프가 완성된다.

## 3개월 차 완료 기준

```text
- NPC
- 대화
- 퀘스트
- 던전
- 보스
- 저장
- 배포
```

이 시점에서 포트폴리오로 보여줄 수 있는 미니 RPG가 완성된다.

---

# 11. 구현 우선순위

## 반드시 먼저 해야 하는 것

```text
1. 플레이어 이동
2. 타일맵 충돌
3. 공격 판정
4. 몬스터 피격
5. 몬스터 AI
```

이 5개가 없으면 게임의 핵심 재미가 만들어지지 않는다.

## 나중에 해도 되는 것

```text
1. 장비 강화
2. 여러 직업
3. 스킬 트리
4. 상점
5. 세이브 슬롯 여러 개
6. 컷신
7. 모바일 터치 UI
```

---

# 12. 피처폰 RPG 느낌을 살리는 포인트

## 화면 크기

처음에는 작은 해상도를 기준으로 만든다.

```text
추천 해상도: 480x320 또는 640x360
```

## 조작

피처폰 느낌을 내려면 조작을 단순하게 유지한다.

```text
이동: 방향키 / WASD
공격: Z
스킬: X
상호작용: Space
인벤토리: I
```

## UI

UI는 복잡하게 만들지 않는다.

```text
상단: HP / MP / EXP
하단: 대화창
우측: 미니 퀘스트 정보
```

## 게임 구조

영웅서기류의 기본 구조는 다음과 같다.

```text
마을에서 퀘스트 수락
→ 필드에서 몬스터 사냥
→ 경험치 / 아이템 획득
→ 던전 입장
→ 보스 처치
→ 다음 지역 해금
```

---

# 13. 확장 아이디어

MVP를 완성한 뒤에는 다음 기능을 추가한다.

```text
- 모바일 터치 조작
- 스킬 3종 추가
- 상점 시스템
- 장비 강화
- 퀵슬롯
- 여러 맵 연결
- 세이브 슬롯
- 보스 2종
- 상태 이상
- 퀘스트 로그
- 미니맵
```

---

# 14. 최종 체크리스트

## 플레이어

- [ ] 이동
- [ ] 방향 전환
- [ ] Idle 애니메이션
- [ ] Walk 애니메이션
- [ ] Attack 애니메이션
- [ ] 피격
- [ ] 사망

## 맵

- [ ] 마을
- [ ] 필드
- [ ] 던전
- [ ] 충돌
- [ ] 포탈
- [ ] 스폰 위치

## 전투

- [ ] 공격 판정
- [ ] 데미지 계산
- [ ] 몬스터 HP
- [ ] 플레이어 HP
- [ ] 피격 무적 시간
- [ ] 넉백

## 몬스터

- [ ] Idle
- [ ] Patrol
- [ ] Chase
- [ ] Attack
- [ ] Hit
- [ ] Dead

## RPG

- [ ] 경험치
- [ ] 레벨업
- [ ] 공격력
- [ ] 방어력
- [ ] 골드

## 아이템

- [ ] 포션
- [ ] 무기
- [ ] 방어구
- [ ] 드랍
- [ ] 사용
- [ ] 장착

## NPC / 퀘스트

- [ ] NPC 상호작용
- [ ] 대화창
- [ ] 퀘스트 수락
- [ ] 목표 추적
- [ ] 완료
- [ ] 보상

## 저장

- [ ] 플레이어 스탯 저장
- [ ] 인벤토리 저장
- [ ] 퀘스트 상태 저장
- [ ] 현재 맵 저장
- [ ] 위치 저장

---

# 15. 1차 완성 목표

처음 완성할 버전은 아래 정도면 충분하다.

```text
Version 0.1

- 마을 1개
- 필드 1개
- 던전 1개
- NPC 2명
- 몬스터 2종
- 보스 1종
- 퀘스트 1개
- 포션 1개
- 무기 1개
- 저장 기능
```

이 버전이 완성되면 그 다음부터는 콘텐츠를 늘리면 된다.

```text
Version 0.2
- 스킬 추가
- 상점 추가
- 장비 추가
- 몬스터 추가

Version 0.3
- 모바일 터치 조작
- 사운드
- 이펙트
- 보스 패턴 추가

Version 1.0
- 30분 이상 플레이 가능한 웹 액션 RPG
```

---

# 16. 가장 먼저 해야 할 일

오늘 바로 시작한다면 다음 순서로 진행한다.

```text
1. Vite + JavaScript 프로젝트 생성
2. Phaser 설치
3. MainScene 만들기
4. 화면에 플레이어 사각형 하나 띄우기
5. WASD로 움직이기
6. 카메라 따라가기
```

첫날 목표는 그래픽이 예쁘지 않아도 된다.

중요한 것은 다음 한 문장이다.

> 화면 안에서 내가 조작하는 캐릭터가 움직인다.

이게 되면 이미 게임 개발은 시작된 것이다.

---

# 17. 학습 핵심 요약

```text
1단계: Phaser 기본 구조
2단계: 플레이어 이동
3단계: 타일맵
4단계: 애니메이션
5단계: 전투
6단계: 몬스터 AI
7단계: RPG 스탯
8단계: 인벤토리
9단계: NPC 대화
10단계: 퀘스트
11단계: 던전 / 보스
12단계: 저장 / 배포
```

최종 목표는 거창한 MMORPG가 아니다.  
먼저 **혼자서 끝까지 완성 가능한 작은 싱글플레이 액션 RPG**를 만드는 것이다.

