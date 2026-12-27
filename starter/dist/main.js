import { scene } from './scene.js';
import { course, initial } from './course.js';
import { step } from './rules.js';
const $ = (id) => document.getElementById(id);
const draw = scene($('world'));
const codes = { KeyA: 'A', KeyD: 'D', KeyS: 'S', Space: 'Space', KeyR: 'R', Escape: 'Esc', Enter: 'Enter' };
let s = initial(), keys = {}, brake = false;
function input(k, on) {
    if (k === 'S')
        brake = on;
    if (on) {
        keys[k] = true;
        $('input').textContent = '收到输入　' + k;
    }
    document.querySelector('[data-key="' + k + '"]')?.classList.toggle('down', on);
}
window.onkeydown = e => { if (codes[e.code]) {
    e.preventDefault();
    if (!e.repeat)
        input(codes[e.code], true);
} };
window.onkeyup = e => { if (codes[e.code])
    input(codes[e.code], false); };
document.querySelectorAll('[data-key]').forEach(b => {
    b.onpointerdown = e => { b.setPointerCapture(e.pointerId); input(b.dataset.key, true); };
    b.onlostpointercapture = () => input(b.dataset.key, false);
});
let prev = performance.now(), budget = 0;
function frame(now) {
    const dt = Math.max(0, (now - prev) / 1000);
    prev = now;
    budget += dt * course.hz;
    while (budget >= 1) {
        if (brake)
            keys.S = true;
        s = step(s, keys);
        keys = {};
        budget--;
    }
    $('out').textContent = [s.mode, s.lane === 'L' ? '左道' : '右道', s.distance + ' m', s.frame + ' 帧', s.hp + ' 耐久', s.coins + ' 币', s.gates + ' 门'].join(' · ');
    // Keep the starting grid visible while developing the rules.
    draw(s.mode === 'ready' ? { ...s, mode: 'paused' } : s, now / 1000, dt, brake, budget);
    $('loading').hidden = true;
    requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
