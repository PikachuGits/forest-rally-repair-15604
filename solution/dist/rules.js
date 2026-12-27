import { course, initial, lapAt, meterAt, inMud } from './course.js';
// One immutable transition. Controls consume a clock tick, never a racing frame.
export function step(state, keys) {
    if (keys.R)
        return initial();
    const s = { ...state };
    if (s.mode === 'ready') {
        if (keys.Enter)
            s.mode = 'run';
        return s;
    }
    if (keys.Esc && (s.mode === 'run' || s.mode === 'paused')) {
        s.mode = s.mode === 'run' ? 'paused' : 'run';
        return s;
    }
    if (s.mode !== 'run')
        return s;
    s.frame++;
    if (!!keys.A !== !!keys.D)
        s.lane = keys.A ? 'L' : 'R';
    if (!keys.S)
        s.distance++;
    const lap = lapAt(s.distance), m = meterAt(s.distance);
    if (!keys.S) {
        for (const [line, side] of course.gates) {
            if (m === line) {
                if (s.lane !== side) {
                    s.mode = 'miss';
                    return s;
                }
                s.gates++;
            }
        }
        if (inMud(m) && --s.hp === 0) {
            s.mode = 'flat';
            return s;
        }
    }
    if (keys.Space && s.lane === 'R' && m >= course.pit[0] && m <= course.pit[1]
        && s.hp < 100 && s.coins > 0 && s.repairedLap !== lap) {
        s.coins--;
        s.hp = Math.min(100, s.hp + course.heal);
        s.repairedLap = lap;
    }
    if (s.distance === course.length * course.laps)
        s.mode = 'finish';
    else if (s.frame >= course.limit)
        s.mode = 'timeout';
    return s;
}
