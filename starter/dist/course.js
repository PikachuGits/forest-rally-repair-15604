export const course = {
    seed: 15604, hz: 30, limit: 1860, length: 600, laps: 3,
    gates: [[80, 'L'], [360, 'R'], [540, 'L']],
    mud: [[101, 127], [401, 425]],
    pit: [201, 240], heal: 35
};
export function initial() {
    return { frame: 0, distance: 0, lane: 'L', hp: 100, coins: 2, gates: 0, mode: 'ready', repairedLap: 0 };
}
export function lapAt(d) { return Math.max(1, Math.ceil(d / course.length)); }
export function meterAt(d) { return d - (lapAt(d) - 1) * course.length; }
export const inMud = (m) => course.mud.some(([a, b]) => a <= m && m <= b);
