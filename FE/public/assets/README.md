# Assets

Phaser에서는 `PreloadScene` 한 곳에서 공용 에셋을 로드한다.

```text
assets/
  sprites/    플레이어, 몬스터, NPC, 아이템
  tilesets/   Tiled에서 사용하는 타일셋 PNG
  maps/       Tiled JSON
  audio/      BGM, 효과음
  effects/    타격 및 스킬 이펙트
```

## Tiled 규칙

- Tile size: 32x32
- Map format: JSON
- Tile layer 이름: `Ground`, `Decoration`, `Collision`
- Object layer 이름: `Objects`
- Object name: `PlayerSpawn`, `NPC`, `Portal`, `EnemySpawn`
- 충돌 타일 property: `collides = true`
- JSON과 타일셋 이미지는 모두 `public/assets` 내부의 상대 경로를 사용한다.

현재 `hero.svg`는 로딩과 이동을 확인하기 위한 임시 에셋이다. 4주차에 방향별 스프라이트시트로 교체한다.
