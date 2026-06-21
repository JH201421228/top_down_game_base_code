import { useEffect, useRef } from "react";
import { gameManager } from "@/game/GameManager";
import styles from "./MainPage.module.css";

export default function MainPage() {
    const gameContainerRef = useRef(null);

    useEffect(() => {
        gameManager.init(gameContainerRef.current);

        return () => {
            gameManager.destroy();
        };
    }, []);

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <div>
                    <p className={styles.eyebrow}>PHASER 3 LEARNING PROJECT</p>
                    <h1>Mini Hero Chronicle</h1>
                </div>
                <span className={styles.badge}>Week 1–2 starter</span>
            </header>

            <div className={styles.layout}>
                <section className={styles.gamePanel} aria-label="Phaser game">
                    <div ref={gameContainerRef} className={styles.gameContainer} />
                </section>

                <aside className={styles.guide}>
                    <section>
                        <h2>현재 구현</h2>
                        <ul>
                            <li>Boot → Preload → Main Scene 전환</li>
                            <li>Arcade Physics 기반 플레이어 이동</li>
                            <li>대각선 속도 보정과 World Bounds</li>
                            <li>카메라 추적과 고정 해상도</li>
                        </ul>
                    </section>

                    <section>
                        <h2>조작법</h2>
                        <dl className={styles.controls}>
                            <div>
                                <dt>이동</dt>
                                <dd>WASD / 방향키</dd>
                            </div>
                            <div>
                                <dt>시작</dt>
                                <dd>Enter / 클릭</dd>
                            </div>
                            <div>
                                <dt>메뉴</dt>
                                <dd>Esc</dd>
                            </div>
                        </dl>
                    </section>

                    <section className={styles.nextStep}>
                        <h2>다음 미션</h2>
                        <p>
                            3주차에는 <code>FieldScene</code>의 절차적 배경을 Tiled JSON 맵으로
                            교체합니다.
                        </p>
                    </section>
                </aside>
            </div>
        </main>
    );
}
