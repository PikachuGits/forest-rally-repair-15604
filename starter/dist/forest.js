import { Batch, track, shade, random } from './mesh.js';
import { course, inMud } from './course.js';
const tar = 0x243836, paint = 0xfff2c9, orange = 0xff6435, mint = 0x61ffba;
const bridge = (d) => d >= 283 && d < 344;
export function gate(g, d, side) {
    const x = side * 2.5, color = side ? mint : orange;
    g.at(d, x);
    for (const dir of [-1, 1]) {
        const xx = dir * (side ? 2.34 : 5.2);
        g.box(xx, 2.36, 0, .32, 5.2, .48, tar);
        g.box(xx, 2.4, .25, .19, 4.8, .04, color);
        for (let i = 0; i < 3; i++)
            g.box(xx, .28 + i * .45, 0, .45, .24, .58, i === 1 ? tar : paint);
        g.box(xx, 4.98, 0, .16, 1.5, .16, tar);
        g.face(color, [xx, 5.72, 0], [xx, 5, 0], [xx + dir * 1.9, 5.42, .3]);
    }
    g.box(0, 4.58, 0, side ? 5 : 10.6, .92, .49, tar);
    for (const y of [4.09, 5.08])
        g.box(0, y, 0, side ? 5.1 : 10.6, .12, .5, color);
    for (let j = 0; j < (side ? 8 : 20); j++)
        for (let i = 0; i < 2; i++) {
            if (side && (j === 3 || j === 4))
                continue;
            g.box((j - (side ? 3.5 : 9.5)) * .49, 4.36 + i * .44, 0, .49, .44, .524, (i + j) % 2 ? tar : paint);
        }
    if (side) {
        for (const z of [-.27, .27]) {
            g.face(color, [-.6, 4.84, z], [.6, 4.84, z], [0, 4.24, z]);
        }
        for (let i = 0; i < 3; i++) {
            const line = d - 4 - i * 5;
            g.transform = p => p;
            for (const s of [-1, 1])
                g.face(mint, track(line, x, .055), track(line - 1.2, x + s * 1.6, .055), track(line - 2, x + s * 1.6, .055), track(line - .8, x, .055));
        }
    }
}
function pine(g, h, c, k) {
    g.taper(0, -1, 0, h * .045, h * .017, h * .8, 0x764839, 6);
    for (let j = 0; j < 3; j++)
        g.taper(0, h * (.18 + j * .21), 0, h * (.25 - j * .044), .008, h * (.41 - .012 * j), shade(c, .77 + j * .17), 7, .91, k + j * .43);
}
function garage(g) {
    g.at(220, 10.5);
    g.box(0, 1.35, 0, 7, 5.5, 14, 0x307973);
    for (let i = -6; i < 7; i += 4) {
        g.box(-3.54, 1.8, i, .2, 2.9, 3.4, tar);
        for (let j = 0; j < 4; j++)
            g.box(-3.68, 2 + j * .28, i, .1, .23, 3.16, 0x537875);
    }
    g.box(0, 2.45, 7.06, 5.8, 2.1, .09, tar);
    g.box(0, 2.45, 7.13, 5.4, 1.72, .09, 0x419c88);
    g.box(0, 2.45, 7.19, 1.41, .39, .08, paint);
    g.box(0, 2.45, 7.25, .39, 1.41, .08, paint);
    for (const side of [-1, 1])
        for (let i = 0; i < 3; i++)
            g.box((1.23 + .45 * i) * side, 2.45, 7.21, .24, .74, .08, paint);
    g.box(0, 4, 0, 9.3, .53, 15.2, orange);
    g.box(-2, 4.04, 0, 6.7, .25, 15.5, paint);
    for (const z of [-6, 6])
        g.box(-5, 1.8, z, .22, 4.1, .22, tar);
    for (const d of [201, 240]) {
        g.at(d, 5.55);
        g.box(0, 2, 0, .18, 5, .18, tar);
        g.box(0, 3.65, 0, 2.1, 2.1, .23, 0x009b91);
        for (const f of [-1, 1]) {
            g.box(0, 3.65, f * .13, 1.55, .46, .04, paint);
            g.box(0, 3.65, f * .154, .46, 1.55, .04, paint);
        }
        for (let i = 0; i < 3; i++)
            g.taper(0, i * .25, 0, .58, .58, .24, i === 1 ? paint : tar, 10);
    }
}
export function sector(start) {
    const g = new Batch(), rng = random(course.seed + start);
    const pick = (arr) => arr[Math.floor(rng() * arr.length)];
    for (let d = start; d < start + 30; d++) {
        g.transform = p => p;
        const strip = (a, b, y, c, y2 = y) => {
            g.face(c, track(d, a, y), track(d, b, y2), track(d + 1, b, y2), track(d + 1, a, y));
        };
        const mud = inMud(d + 1), pit = d >= 200 && d < 240, wood = bridge(d);
        const dirt = mud ? 0x844738 : wood ? 0xbd7951 : 0xd8955a;
        strip(-5, 5, 0, shade(dirt, .98 + rng() * .045));
        if (wood) {
            for (let n = 0; n < 2; n++)
                g.face(0x663927, track(d + n * .5, -5, .01), track(d + n * .5, 5, .01), track(d + .04 + n * .5, 5, .01), track(d + .04 + n * .5, -5, .01));
        }
        if (pit) {
            strip(.1, 4.94, .013, 0x209d89);
            strip(.12, .24, .023, mint);
            strip(4.68, 4.82, .023, mint);
            if (d % 6 === 1) {
                strip(1.3, 3.7, .03, paint);
                for (const i of [-1, 1])
                    g.face(paint, track(d, 2, .03), track(d, 3, .03), track(d + .5 + i * 1.25, 3, .03), track(d + .5 + i * 1.25, 2, .03));
            }
        }
        if (mud || d % 5 < 3)
            strip(-.075, .075, .025, paint);
        if (d === 0 || d === 1)
            for (let i = 0; i < 16; i++)
                strip(-5 + i * .625, -5 + (i + 1) * .625, .034, (i + d) % 2 ? tar : paint);
        for (const side of [-1, 1]) {
            g.transform = p => p;
            if (!wood) {
                const bank = side === 1 && d >= 193 && d <= 251;
                strip(5 * side, 6.4 * side, -.01, 0x97623d, -.13);
                strip(6.4 * side, 13 * side, -.13, bank ? 0x9c8958 : 0x8fab49, bank ? -.1 : .34);
                strip(13 * side, 35 * side, bank ? -.1 : .34, 0x658648, 3);
                strip(35 * side, 55 * side, 3, 0x426958, 4);
            }
            strip(4.73 * side, 5 * side, .027, (d % 4 < 2) ? orange : paint);
            if (!(pit && side > 0)) {
                for (const u of [-.84, .84]) {
                    const x = (2.5 + u) * side;
                    strip(x - .16, x + .16, .009, shade(dirt, .89 + rng() * .06));
                }
                if (mud) {
                    const x = (.95 + rng() * 3) * side;
                    g.face(pick([0xb36a45, 0x542e2d, 0x64362e, 0x65362d]), track(d, x - 1, .018), track(d + .2, x + 1, .018), track(d + .88, x + .3, .018), track(d + 1, x - .4, .018));
                }
                for (let n = 0; n < 4; n++) {
                    const x = (.26 + rng() * 4.28) * side, s = d + .1 + rng() * .76;
                    g.face(shade(dirt, .77 + rng() * .53), track(s, x - .09, .021), track(s + .05, x + .14, .021), track(s + rng() * .21, x, .021));
                }
            }
            if (wood || d % 7 === 0) {
                g.at(d, 5.23 * side);
                if (wood) {
                    g.box(0, .55, 0, .22, .23, 1.12, 0x83492a);
                    g.box(0, .84, 0, .26, .14, 1.12, 0xedbc6a);
                    g.box(0, -.28, 0, .5, .39, 1.15, 0x492e28);
                }
                if (!wood || d % 3 === 0) {
                    g.box(0, wood ? -.8 : .34, 0, .22, wood ? 3.8 : 1.38, .24, wood ? 0x77452b : paint);
                    g.box(0, .8, 0, .24, .24, .26, wood ? paint : tar);
                    g.box(0, .82, .14, .14, .11, .02, orange);
                }
            }
            const station = side === 1 && d > 194 && d < 246;
            if (!wood && !station) {
                g.at(d, side * (6 + rng() * 1.8));
                if (rng() < .3)
                    g.taper(0, -.19, 0, .34 + rng() * .63, .33, .24 + rng() * .8, 0x848677, 5, .77, d);
                else {
                    const green = pick([0xb0c83e, 0x5c9938, 0x6aaf55, 0xe7cd54]);
                    for (let i = -1; i < 2; i++) {
                        const x = .22 * i;
                        g.face(green, [x - .21, -.14, .23], [x + .2, -.18, -.2], [x * 2.2, .2 + rng() * .62, .06]);
                    }
                    if (d % 4 === 1)
                        g.taper(.12, .29, .09, .21, .08, .14, pick([0xff8131, 0xffef83, paint]), 5);
                }
                if (d % 3 === 0) {
                    g.at(d, side * (8 + rng() * 5));
                    if ((d > 430 && d < 510 && side > 0) || rng() < .22)
                        g.taper(0, -.46, 0, 2.7, .8, rng() * 3 + 1.3, 0x80887e, 6, 1.4, d);
                    else
                        pine(g, 4 + rng() * 10, pick([0x257257, 0x377f54, 0x578e39, 0x2b6d5f, 0xf29826, 0x82af3e]), d);
                }
            }
            if (d % 4 === 1 && !wood) {
                g.at(d, side * (16 + rng() * 13), 1);
                pine(g, 10 + rng() * 12, pick([0x154c48, 0x1b5e52, 0x3d7560, 0x96ad39]), d);
            }
            if (d % 10 === 0) {
                g.at(d, side * (36 + rng() * 14), 2);
                g.taper(0, -6, 0, 13, 1, rng() * 21 + 8, 0x477466, 6, 1.45, d);
            }
            if ((d % 60 === 12 || d % 60 === 16 || d % 60 === 20) && side < 0) {
                g.at(d, -6);
                g.box(0, .76, 0, .12, 2.3, .12, tar);
                g.box(0, 1.68, 0, 1.35, 1.34, .16, 0xffc739);
                for (const v of [-1, 1])
                    g.face(tar, [-.51, 1.68 + .54 * v, .09], [.02, 1.68 + .54 * v, .09], [.55, 1.68, .09], [.01, 1.68, .09]);
            }
            if ((d < 40 || d > 565 || d === 194 || d === 251) && d % 6 === 0) {
                g.at(d, side * 6.05);
                g.box(0, 2, 0, .065, 5.7, .065, tar);
                const color = (d % 12) ? orange : 0x0db7a1;
                g.face(color, [0, 4.8, 0], [side, 4.56, .3], [side, 1.21, .3], [0, 1.55, 0]);
                g.face(paint, [0, 3.8, .03], [side, 3.55, .33], [side, 3.09, .33], [0, 3.34, .03]);
            }
        }
        if (d === 220)
            garage(g);
    }
    return g;
}
export function lake() {
    const g = new Batch(), rng = random(79);
    g.box(95, -5.55, 0, 500, .4, 500, 0x379eae);
    for (let i = 0; i < 300; i++) {
        const x = rng() * 110 - 45, z = rng() * 100 - 50;
        g.transform = ([a, b, c]) => [181 + x + a, -5.33 + b, c];
        g.box(0, 0, z, .5 + rng() * 4, .07, .21, 0x89e5d9);
    }
    return g;
}
