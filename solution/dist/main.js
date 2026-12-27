import { scene } from './scene.js';
import { step } from './rules.js';
import { course, initial, lapAt, meterAt, inMud } from './course.js';
const $ = (id) => document.getElementById(id);
const draw = scene($('world'));
const telemetry = new URLSearchParams(location.search).has('trace');
let state = initial(), pending = {}, held = false, muted = false, sound;
let message = '', color = '', until = -1;
function clickSound(level, duration = .085) {
    if (!sound || muted)
        return;
    const ctx = sound, t = ctx.currentTime, osc = ctx.createOscillator(), amp = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(level, t);
    osc.frequency.exponentialRampToValueAtTime(level * .54, t + duration);
    amp.gain.setValueAtTime(.105, t);
    amp.gain.exponentialRampToValueAtTime(.0001, t + duration);
    osc.connect(amp).connect(ctx.destination);
    osc.start();
    osc.stop(t + duration);
}
function unlock() {
    if (!muted && window.AudioContext) {
        sound ??= new AudioContext();
        if (sound.state === 'suspended')
            void sound.resume();
    }
}
$('mute').onclick = () => { muted = !muted; $('mute').classList.toggle('off', muted); unlock(); clickSound(470); };
const mapping = { Enter: 'Enter', KeyA: 'A', KeyD: 'D', KeyS: 'S', Space: 'Space', Escape: 'Esc', KeyR: 'R' };
function input(k, down) {
    if (down) {
        unlock();
        pending[k] = true;
    }
    if (k === 'S')
        held = down;
    document.querySelectorAll('[data-key="' + k + '"]').forEach(e => e.classList.toggle('down', down));
}
window.addEventListener('keydown', e => {
    const k = mapping[e.code];
    if (!k || e.metaKey || e.altKey || e.ctrlKey)
        return;
    e.preventDefault();
    if (!e.repeat)
        input(k, true);
});
window.addEventListener('keyup', e => { const k = mapping[e.code]; if (k)
    input(k, false); });
document.querySelectorAll('button[data-key]').forEach(btn => {
    const k = () => btn.id === 'again' && state.mode === 'paused' ? 'Esc' : btn.dataset.key;
    btn.onpointerdown = e => { btn.setPointerCapture(e.pointerId); input(k(), true); };
    btn.onlostpointercapture = () => input(k(), false);
    btn.onclick = e => { if (e.detail === 0) {
        input(k(), true);
        input(k(), false);
    } };
});
window.addEventListener('blur', () => {
    held = false;
    pending = state.mode === 'run' ? { Esc: true } : {};
    document.querySelectorAll('.down').forEach(e => e.classList.remove('down'));
});
function notify(text, tint = 'var(--lime)', duration = 32) {
    message = text;
    color = tint;
    until = state.frame + duration;
}
function tick() {
    const keys = pending;
    pending = {};
    if (held)
        keys.S = true;
    const old = state;
    state = step(old, keys);
    const s = state, m = meterAt(s.distance);
    if (s.mode === 'ready')
        until = -1;
    else if (s.mode !== old.mode) {
        clickSound(s.mode === 'finish' ? 1120 : s.mode === 'run' ? 477 : 127, .28);
    }
    else if (s.mode === 'run') {
        if (old.lane !== s.lane)
            clickSound(220);
        if (s.coins < old.coins) {
            notify('维修成功　+' + (s.hp - old.hp) + '　耐久 ' + s.hp, 'var(--mint)', 44);
            clickSound(834, .24);
        }
        else if (keys.Space) {
            const why = s.lane !== 'R' || m < 201 || m > 240 ? '未进站 · 右道 201–240 m' : s.coins === 0 ? '代币已用尽' : s.repairedLap === lapAt(s.distance) ? '本圈已修' : '耐久已满';
            notify(why + '　未扣币', 'var(--orange)');
            clickSound(125, .16);
        }
        else if (old.gates !== s.gates) {
            notify('✓　第 ' + s.gates + ' 道门通过', 'var(--mint)', 22);
            clickSound(612, .16);
        }
        else if (s.distance !== old.distance && m === 1 && s.distance > 1) {
            notify('进入第 ' + lapAt(s.distance) + ' 圈');
            clickSound(590);
        }
        else if (s.hp === 20 && old.hp > 20) {
            notify('轮胎告急　保持路线', 'var(--orange)', 30);
            clickSound(107, .25);
        }
        else if (inMud(m) && old.hp !== s.hp && s.hp % 6 === 0)
            clickSound(77, .066);
    }
    if (telemetry)
        window.dispatchEvent(new CustomEvent('rally-frame', { detail: { keys: { ...keys }, state: { ...s } } }));
}
function navigatorCue(s, m, lap) {
    let icon = '', title = '', detail = '', tint = 'var(--lime)';
    const right = s.lane === 'R';
    if (held) {
        icon = 'Ⅱ';
        title = '松开 S 继续行驶';
        detail = '停车仍计时 · 总缓冲 2 秒';
        tint = 'var(--orange)';
    }
    else if (m >= 80 && m <= 240 && s.coins > 0 && s.repairedLap !== lap) {
        icon = right ? '+' : '→';
        tint = 'var(--mint)';
        title = !right ? '按 D 切到右道' : m < 201 ? '保持右道 · 准备维修' : '按空格维修';
        detail = m < 201 ? '右道维修区　' + (201 - m) + ' m' : '站内剩余 ' + (241 - m) + ' m　每圈一次';
    }
    else if (m >= 540) {
        icon = '⚑';
        title = lap === 3 ? '冲过终点' : '保持左道';
        detail = (lap === 3 ? '终点' : '下一圈') + '　' + (600 - m) + ' m';
    }
    else {
        const [line, lane] = course.gates.find(([d]) => d > m);
        const side = lane === 'L' ? '左' : '右', ok = s.lane === lane;
        icon = ok ? '✓' : lane === 'L' ? '←' : '→';
        detail = '第 ' + (s.gates + 1) + ' 道门　' + (line - m) + ' m';
        title = ok ? '保持' + side + '道' : '按 ' + (lane === 'L' ? 'A' : 'D') + ' 切到' + side + '道';
        if (!ok)
            tint = 'var(--orange)';
    }
    $('dir').style.background = tint;
    $('dir').textContent = icon;
    $('next').textContent = detail;
    $('cue').textContent = title;
}
const result = {
    paused: ['PAUSE', '已暂停', '按 Esc 继续，按 R 返回发车区。'],
    finish: ['FINISH　/　09 OF 09', '林海征服者', '三圈全门通过，松针号安全抵达终点！'],
    miss: ['DNF　/　GATE', '漏过检查门', ''],
    flat: ['DNF　/　TIRE', '轮胎耗尽', '前两圈在右道 201–240 米各按一次空格。'],
    timeout: ['DNF　/　TIME', '时间耗尽', '停车也计时，全程最多停车 60 帧。']
};
function hud() {
    const s = state, m = meterAt(s.distance), lap = lapAt(s.distance), home = s.mode === 'ready';
    $('app').classList.toggle('racing', !home);
    for (const id of ['shade', 'home', 'badge'])
        $(id).hidden = !home;
    for (const id of ['hud', 'pause', 'restart'])
        $(id).hidden = home;
    $('overlay').hidden = home || s.mode === 'run';
    if (home)
        return;
    $('lap').textContent = '0' + lap;
    $('clock').textContent = ((course.limit - s.frame) / 30).toFixed(2);
    $('km').textContent = m + ' / 600 m';
    $('roadname').textContent = inMud(m) ? '泥坑 · −1 / m' : m >= 201 && m <= 240 ? '林间修复站' : m >= 283 && m <= 344 ? '镜湖木桥' : m > 425 ? '赤岩弯' : '松针林道';
    $('progress').style.width = m / 6 + '%';
    $('gates').textContent = '过门 ' + s.gates + ' / 9';
    $('hp').textContent = String(s.hp);
    const tint = s.hp <= 20 ? '#ff7542' : inMud(m) ? '#ffb463' : 'var(--lime)';
    $('hp').style.color = tint;
    const bar = $('bar').firstElementChild;
    bar.style.width = s.hp + '%';
    bar.style.background = tint;
    $('coins').textContent = s.coins + ' / 2';
    $('speed').textContent = held || s.mode !== 'run' ? '0' : '108';
    $('lane').textContent = (s.lane === 'L' ? '◀ 左道' : '右道 ▶') + '　' + s.distance + ' m';
    $('frame').textContent = '帧 ' + s.frame + ' / 1860';
    $('toast').hidden = s.frame >= until;
    $('toast').style.background = color;
    $('toast').textContent = message;
    navigatorCue(s, m, lap);
    if (s.mode !== 'run' && s.mode !== 'ready') {
        const [code, title, hint] = result[s.mode];
        const pause = s.mode === 'paused';
        $('pause').hidden = !pause;
        $('pause').textContent = '▶　继续';
        $('overlay').style.setProperty('--accent', s.mode === 'finish' || pause ? 'var(--lime)' : 'var(--orange)');
        $('resultCode').textContent = code;
        $('result').textContent = title;
        $('reason').textContent = hint || '第 ' + (s.gates + 1) + ' 道门需要走' + (s.lane === 'L' ? '右' : '左') + '道，提前换道再试。';
        $('stats').innerHTML = [['用时 / 秒', (s.frame / 30).toFixed(2)], ['总里程 / 米', s.distance], ['检查门', s.gates + ' / 9'], ['轮胎耐久', s.hp], ['剩余代币', s.coins], ['逻辑帧', s.frame]].map(([k, v]) => '<div><small>' + k + '</small><b>' + v + '</b></div>').join('');
        $('again').textContent = pause ? '继续驾驶　ESC' : '返回发车区　R';
    }
    else
        $('pause').textContent = 'Ⅱ　暂停';
}
// Both clocks use the same accumulator. A delayed render cannot skip a logic step.
let last = performance.now(), lastPaint = last, debt = 0, elapsed = 0, dirty = true;
function advance() {
    const now = performance.now();
    debt += Math.max(0, now - last) * course.hz / 1000;
    last = now;
    while (debt >= 1 - 1e-7) {
        tick();
        debt -= 1;
        dirty = true;
    }
}
function animate() {
    advance();
    const dt = (last - lastPaint) / 1000;
    lastPaint = last;
    elapsed += dt;
    if (dirty) {
        hud();
        dirty = false;
    }
    draw(state, elapsed, dt, held, Math.max(0, debt));
    $('loading').hidden = true;
    requestAnimationFrame(animate);
}
setInterval(advance, 1000 / course.hz);
requestAnimationFrame(animate);
