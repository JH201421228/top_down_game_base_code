# UI

게임 월드와 독립적으로 카메라에 고정되는 UI를 배치한다.

예정 파일:

- `StatusUI.js`: HP / MP / EXP
- `InventoryUI.js`: 아이템 목록과 사용/장착
- `DialogUI.js`: NPC 대화창
- `QuestUI.js`: 현재 목표
- `BossHpBar.js`: 보스 HP

UI 객체에는 `setScrollFactor(0)`을 적용하고, 게임 규칙은 UI가 아니라 System이 처리한다.
