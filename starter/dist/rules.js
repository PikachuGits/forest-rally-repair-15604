import { initial } from './course.js';
// Scaffolding only. Replace this preview with the transition specified in the brief.
export function step(state, keys) {
    if (keys.R)
        return initial();
    const s = { ...state };
    if (s.mode === 'ready' && keys.Enter)
        s.mode = 'run';
    else if (s.mode === 'run') {
        if (keys.A)
            s.lane = 'L';
        if (keys.D)
            s.lane = 'R';
        // TODO: clock, travel, gates, mud, repair, finish, pause and loss conditions.
    }
    return s;
}
