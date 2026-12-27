import { Batch, tau, shade } from './mesh.js';
const coal = 0x1c282d, rubber = 0x111c21, alloy = 0xb2c8ba, white = 0xfff0cf, red = 0xff481f, gold = 0xff9022;
// Axles along the X axis. The tire tread and hub rotate as one unit.
export function wheel() {
    const g = new Batch();
    const drum = (x, r, w, c, n = 16) => {
        const p = (i, t) => [x + t * w / 2, r * Math.cos(i * tau / n), r * Math.sin(i * tau / n)];
        for (let i = 0; i < n; i++) {
            g.face(shade(c, .8 + .2 * Math.cos(i * tau / n)), p(i, 1), p(i, -1), p(i + 1, -1), p(i + 1, 1));
            for (const t of [-1, 1])
                g.face(c, [x + t * w / 2, 0, 0], p(i, t), p(i + 1, t));
        }
    };
    drum(0, .485, .42, 0x283038);
    drum(0, .443, .46, rubber);
    drum(0, .306, .47, white);
    drum(0, .245, .48, coal);
    drum(0, .118, .52, gold, 8);
    for (let i = 0; i < 24; i++) {
        const a = i * tau / 24;
        g.transform = ([x, y, z]) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
        g.box(0, .48, 0, .46, .054, .084, i % 2 ? coal : 0x323d41);
        if (i % 4 === 0)
            g.box(0, .192, 0, .49, .17, .064, alloy);
    }
    return g;
}
export function truck() {
    const g = new Batch();
    const b = g.box.bind(g);
    b(0, .55, 0, 1.91, .54, 3.97, coal);
    b(0, .91, 0, 2.14, .62, 4.02, red);
    b(0, 1.17, -1.32, 2.09, .23, 1.44, gold);
    b(0, 1.29, -1.46, 1.41, .08, .89, red);
    b(0, 1.36, -1.4, .75, .078, .28, coal);
    for (const s of [-1, 1]) {
        b(s * .75, 1.289, -1.41, .112, .012, 1.2, white);
        b(s * 1.055, 1.22, .41, .062, .07, 2.9, gold);
        b(s * 1.077, 1.06, .1, .03, .103, 3.59, white);
        b(s * 1.079, 1, .28, .028, .053, 3.27, gold);
        b(s * 1.066, .93, -.15, .049, .61, .86, white);
        // Black race number 07
        for (const dir of [-1, 1])
            b(s * 1.104, .92, -.315 + dir * .11, .017, .41, .07, coal);
        for (const dir of [-1, 1])
            b(s * 1.104, .92 + dir * .175, -.315, .017, .064, .23, coal);
        b(s * 1.104, 1.095, .055, .02, .064, .28, coal);
        b(s * 1.104, .92, .16, .02, .41, .074, coal);
        b(s * 1.079, 1.14, .55, .06, .065, .24, coal);
        b(s * 1.105, .5, .02, .18, .1, 1.81, alloy);
        b(s * 1.15, 1.38, -.68, .39, .07, .074, coal);
        b(s * 1.32, 1.48, -.65, .23, .21, .12, red);
        b(s * 1.32, 1.48, -.58, .19, .16, .03, 0xb6e2d6);
        for (const z of [-1.31, 1.3]) {
            b(s * 1.036, .915, z, .42, .31, 1.23, coal);
            b(s * 1.039, 1.08, z, .43, .058, 1.27, gold);
            b(s * 1.045, .433, z + .56, .39, .49, .087, coal);
            b(s * 1.045, .233, z + .56, .39, .12, .091, red);
        }
    }
    // Tapered greenhouse with inset tinted windows and reflected bands.
    const side = (s, y, z) => [s * (1.065 - .19 * (y - 1.2)), y, z];
    for (const s of [-1, 1]) {
        g.face(red, side(s, 1.21, -1.03), side(s, 2.02, -.41), side(s, 2.02, 1.57), side(s, 1.21, 1.93));
        const win = (y, z) => side(s * 1.018, y, z);
        g.face(0x19404a, win(1.31, -.85), win(1.95, -.35), win(1.95, 1.49), win(1.31, 1.77));
        const high = (y, z) => side(s * 1.026, y, z);
        g.face(0x487783, high(1.94, -.31), high(1.94, 1.47), high(1.77, 1.53), high(1.54, -.51));
        for (const z of [.47, 1.25])
            g.face(coal, side(s * 1.034, 1.3, z), side(s * 1.034, 1.3, z + .097), side(s * 1.034, 1.97, z + .097), side(s * 1.034, 1.97, z));
    }
    for (const t of [-1, 1]) {
        const pt = (x, y) => [x * (1.062 - .19 * (y - 1.2)), y, t === 1 ? 1.93 - .445 * (y - 1.21) : -1.03 + .765 * (y - 1.21)];
        const band = (lo, hi, c) => g.face(c, pt(-.999, lo), pt(.999, lo), pt(.999, hi), pt(-.999, hi));
        band(1.21, 1.34, red);
        band(1.34, 1.67, 0x173646);
        band(1.67, 1.96, 0x315c6c);
        band(1.96, 2.035, coal);
        for (const s of [-1, 1])
            g.face(gold, pt(s * .94, 1.205), pt(s * 1.02, 1.21), pt(s * 1.02, 2.03), pt(s * .94, 2.03));
    }
    b(0, 2.04, .54, 1.94, .11, 2.22, white);
    for (const z of [-.21, .51, 1.23])
        b(0, 2.135, z, 1.87, .094, .1, coal);
    for (const s of [-1, 1])
        b(s * .86, 2.184, .49, .066, .096, 1.59, coal);
    b(-.24, 2.306, .74, 1.12, .257, .82, 0x3d5853);
    b(-.24, 2.445, .74, 1.143, .07, .851, 0x607168);
    for (const x of [-.59, .11])
        b(x, 2.331, .74, .063, .31, .897, coal);
    b(.603, 2.269, .69, .397, .241, 1.05, red);
    b(0, 2.218, -.344, 1.59, .221, .206, coal);
    for (let i = 0; i < 6; i++)
        b((i - 2.5) * .25, 2.224, -.451, .171, .118, .029, 0xfff6bd);
    // Grille, bumpers, headlamps and twin tow hooks
    b(0, .955, -2.027, 2.03, .44, .114, coal);
    for (let i = 0; i < 4; i++)
        b(0, .8 + i * .095, -2.092, .95, .04, .043, 0x597174);
    b(0, .98, -2.123, .16, .18, .04, gold);
    for (const s of [-1, 1]) {
        b(s * .769, .97, -2.12, .375, .272, .065, white);
        b(s * .791, .985, -2.155, .219, .157, .035, 0xfffff5);
        b(s * .92, .742, -2.102, .193, .079, .052, gold);
        b(0, .55, s * 2.052, 2.31, .232, .24, coal);
        b(0, .392, s * 2.029, 1.42, .15, .223, alloy);
        for (const t of [-1, 1])
            b(t * .69, .406, s * 2.118, .134, .154, .15, red);
        b(s * .9, 1.002, 2.045, .289, .423, .14, coal);
        b(s * .9, 1.089, 2.121, .221, .17, .046, 0xff3026);
        b(s * .9, .918, 2.121, .221, .091, .046, white);
    }
    b(-.473, .93, 2.035, .674, .274, .106, 0xffbc1f);
    for (let i = 0; i < 5; i++)
        b(-.684 + .105 * i, .94, 2.094, .052, .13, .026, coal);
    b(0, 1.987, 1.679, .54, .072, .081, 0xff291b);
    return g;
}
