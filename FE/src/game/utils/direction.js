export const DIRECTIONS = Object.freeze({
    UP: "up",
    DOWN: "down",
    LEFT: "left",
    RIGHT: "right",
});

export function directionFromVector(vector, fallback = DIRECTIONS.DOWN) {
    if (vector.x === 0 && vector.y === 0) {
        return fallback;
    }

    if (Math.abs(vector.x) > Math.abs(vector.y)) {
        return vector.x < 0 ? DIRECTIONS.LEFT : DIRECTIONS.RIGHT;
    }

    return vector.y < 0 ? DIRECTIONS.UP : DIRECTIONS.DOWN;
}
