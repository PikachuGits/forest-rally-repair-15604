import * as pc from 'playcanvas';
import { Batch, ink, track, height, radius } from './mesh.js';
import { sector, lake, gate } from './forest.js';
import { truck, wheel } from './truck.js';
import { course, inMud, meterAt } from './course.js';
export function scene(canvas) {
    const app = new pc.Application(canvas, { graphicsDeviceOptions: { antialias: true, alpha: false, preserveDrawingBuffer: true } });
    const camera = new pc.Entity('Chase');
    camera.addComponent('camera', { clearColor: new pc.Color(.64, .82, .86), nearClip: .08, farClip: 440, fov: 56 });
    app.root.addChild(camera);
    const surface = ink(), skybox = new Batch();
    skybox.box(0, 0, 0, 420, 420, 420, 0xffffff);
    const sky = skybox.mount(app, app.root, ink(true), 'Sunrise');
    const earth = Array.from({ length: 20 }, (_, i) => sector(i * 30).mount(app, app.root, surface, 'Forest ' + i));
    lake().mount(app, app.root, surface, 'Glacier lake');
    const arches = [0, ...course.gates.map(g => g[0])].map((d, i) => {
        const mesh = new Batch();
        gate(mesh, d, i === 0 ? 0 : i === 2 ? 1 : -1);
        return { d, node: mesh.mount(app, app.root, surface, 'Arch ' + i) };
    });
    const car = new pc.Entity('Rally 07');
    app.root.addChild(car);
    const body = truck().mount(app, car, surface, 'Cabin');
    const wheels = [];
    for (const x of [-1.064, 1.064])
        for (const z of [-1.31, 1.3]) {
            const part = wheel().mount(app, car, surface, 'Tire');
            part.setLocalPosition(x, .503, z);
            wheels.push(part);
        }
    const spare = wheel().mount(app, body, surface, 'Spare');
    spare.setLocalPosition(.301, 1.19, 2.108);
    spare.setLocalEulerAngles(0, 90, 0);
    spare.setLocalScale(.65, .95, .95);
    const shadow = new Batch();
    shadow.taper(.14, .027, .08, 1.59, 1.59, .005, 0x77513b, 10, 1.65);
    shadow.taper(0, .034, 0, 1.31, 1.31, .005, 0x42322b, 10, 1.8);
    shadow.mount(app, car, surface, 'Contact');
    const brake = new Batch();
    for (const x of [-.9, .9])
        brake.box(x, 1.07, 2.151, .24, .22, .035, 0xffb04c);
    const lights = brake.mount(app, body, surface, 'Brake');
    const spray = Array.from({ length: 22 }, (_, i) => {
        const p = new Batch();
        p.taper(0, 0, 0, 1, .58, 1.4, [0xffd697, 0xeab578, 0xffebbd, 0x854532, 0x673828, 0xb26541][i % 6], 5);
        return p.mount(app, car, surface, 'Spray');
    });
    function resize() {
        const scale = Math.min(1.75, devicePixelRatio, 1620 / innerWidth, 960 / innerHeight);
        app.graphicsDevice.setResolution(Math.floor(innerWidth * scale), Math.floor(innerHeight * scale));
        canvas.style.width = '100%';
        canvas.style.height = '100%';
    }
    resize();
    window.addEventListener('resize', resize);
    let lateral = -2.5;
    return function draw(s, time, dt, stop, fraction) {
        const intro = s.mode === 'ready', driving = s.mode === 'run' && !stop, wide = innerWidth / innerHeight > 1.24;
        const d = intro ? 13 : s.distance + (driving && s.distance > 0 ? fraction : 0);
        const angle = d / radius, slope = Math.atan((height(d + 2) - height(d - 2)) / 4);
        const lane = intro ? 2.5 : s.lane === 'L' ? -2.5 : 2.5;
        if (intro || s.frame < 2)
            lateral = lane;
        if (s.mode !== 'paused')
            lateral += (lane - lateral) * (1 - Math.exp(-dt * 11));
        const slide = (lane - lateral) * .023;
        car.setPosition(...track(d, lateral));
        car.setEulerAngles(slope * 57.296, -angle * 57.296, 0);
        const mud = inMud(meterAt(s.distance));
        body.setLocalEulerAngles(stop ? 1.4 : 0, -slide * 68, -slide * 39 + (s.mode === 'flat' ? 5 : 0));
        body.setLocalPosition(0, driving ? (.014 + (mud ? .035 : 0)) * Math.sin(d * 1.75) : 0, 0);
        for (const wheel of wheels)
            wheel.setLocalEulerAngles(-d * 112, 0, 0);
        lights.enabled = stop;
        spray.forEach((p, i) => {
            p.enabled = driving && s.distance > 1 && ((i % 6 >= 3) === mud);
            const t = (time * 1.6 + i * .358) % 1, scale = .023 + (.18 * t) * (mud ? 1.5 : 1);
            p.setLocalScale(scale, scale, scale);
            p.setLocalPosition((i % 2 ? 1 : -1) * (1 + .61 * t), .14 + (mud ? 1.12 : .48) * t + .17 * Math.sin(t * 5 + i), 1.76 + 3.75 * t);
        });
        earth.forEach((e, i) => {
            const gap = (i * 30 + 15 - d + 600) % 600;
            e.enabled = intro ? gap > 447 || gap < 36 : gap < 147 || gap > 560;
        });
        arches.forEach(({ node, d: line }) => {
            const gap = (line - d + 600) % 600;
            node.enabled = intro || gap < 140;
        });
        if (intro) {
            const t = .24 * Math.sin(time * .35);
            camera.camera.fov = wide ? 37 : 47;
            camera.setPosition(...track(d + 7.33 + t, lateral - 4.83, 2.58));
            camera.lookAt(...track(d + (wide ? 1.41 : .23), lateral + (wide ? 1.12 : 0), wide ? 1.23 : 1.7));
        }
        else {
            camera.camera.fov = wide ? 55 : 64;
            camera.setPosition(...track(d - 8.95, lateral * .91 - .27, 4.19));
            camera.lookAt(...track(d + 9.8, lateral * .56 + .24, -.02));
        }
        sky.setPosition(camera.getPosition());
        app.render();
    };
}
