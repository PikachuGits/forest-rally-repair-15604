import * as pc from 'playcanvas';
import { course } from './course.js';
export const tau = Math.PI * 2, radius = course.length / tau;
export const height = (d) => 2.7 * Math.sin(d / radius * 3 + .3) + 1.6 * Math.sin(d / radius * 5 + .8);
export function track(d, x = 0, y = 0) {
    const a = d / radius;
    return [radius + (x - radius) * Math.cos(a), height(d) + y, (x - radius) * Math.sin(a)];
}
export function random(seed) {
    return () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
}
export const shade = (c, f) => (Math.min(255, (c >> 16) * f) << 16) | (Math.min(255, ((c >> 8) & 255) * f) << 8) | (Math.min(255, (c & 255) * f) | 0);
export function ink(sky = false) {
    const material = new pc.ShaderMaterial({
        uniqueName: sky ? 'CanopySky' : 'Canopy',
        attributes: { vertex_position: pc.SEMANTIC_POSITION, vertex_color: pc.SEMANTIC_COLOR },
        vertexCode: `
      attribute vec3 vertex_position;
      attribute vec4 vertex_color;
      uniform mat4 matrix_model;
      uniform mat4 matrix_viewProjection;
      varying vec3 tint;
      varying vec3 world;
      void main(){
        vec4 p=matrix_model*vec4(vertex_position,1.);
        world=p.xyz;
        gl_Position=matrix_viewProjection*p;
        tint=vertex_color.rgb;
      }`,
        fragmentCode: `
      varying vec3 tint;
      varying vec3 world;
      uniform vec3 view_position;
      void main(){
        vec3 delta=world-view_position;
        float d=length(delta);
        vec3 dir=normalize(delta);
        vec3 sun=normalize(vec3(0.32,0.23,1.));
        float glow=max(0.,dot(dir,sun));
        vec3 mist=mix(vec3(.70,.84,.80),vec3(1.,.88,.61),pow(glow,6.));
        ${sky ? `
        vec3 c=mix(mist,vec3(.12,.58,.76),smoothstep(.01,.61,dir.y));
        float wave=dir.x*9.+dir.z*6.;
        float puff=sin(wave)+.52*sin(wave*3.8)+.27*sin(wave*9.);
        float bank=dir.y+.035*puff;
        if(bank>.22 && dir.y<.224) c=mix(c,vec3(1.,.97,.82),.72);
        if(bank>.39 && dir.y<.4) c=mix(c,vec3(1.,.99,.89),.52);
        c+=vec3(.38,.29,.14)*pow(glow,22.);
        c+=.055*step(.978,glow)+.08*step(.991,glow);
        if(glow>.9974) c=vec3(1.,1.,.87);
        float ridge=.07+.04*sin(wave)+.024*sin(3.3*wave)+.013*sin(11.*wave);
        c=mix(c,mist*.79,1.-smoothstep(ridge,ridge+.003,dir.y));
        ` : `
        float haze=smoothstep(6.,107.,d)*.95;
        // Sun through the canopy, projected on the terrain.
        vec2 v=world.xz+world.y*vec2(.47,.28);
        float leaves=sin(v.x*.99+v.y*.87)+.42*sin(v.x*2.68+v.y*3.5)+.25*cos(v.x*7.-v.y*6.);
        float crown=cos(v.x*.56-v.y*.39)+.57*cos(v.y*1.65);
        float shadow=smoothstep(.78,1.,leaves*.57+crown)*smoothstep(4.,11.,d);
        vec3 c=mix(tint*mix(vec3(1.),vec3(.74,.8,.86),shadow),mist,haze);
        c+=pow(glow,9.)*vec3(.19,.12,.04)*smoothstep(4.,57.,d);
        `}
        gl_FragColor=vec4(c,1.);
      }`
    });
    material.cull = pc.CULLFACE_NONE;
    material.update();
    return material;
}
// Faceted surfaces are batched by track sector. The same builder handles local car parts.
export class Batch {
    positions = [];
    colors = [];
    indices = [];
    transform = p => p;
    at(d, x, y = 0) {
        const [cx, cy, cz] = track(d, x, y), a = d / radius, c = Math.cos(a), s = Math.sin(a);
        this.transform = ([u, v, w]) => [cx + u * c - w * s, cy + v, cz + w * c + u * s];
    }
    face(c, ...points) {
        const base = this.positions.length / 3;
        for (let i = 0; i < points.length; i++) {
            this.positions.push(...this.transform(points[i]));
            this.colors.push(c >> 16, (c >> 8) & 255, c & 255, 255);
            if (i > 1)
                this.indices.push(base, base + i - 1, base + i);
        }
    }
    box(x, y, z, w, h, l, c) {
        const a = x - w / 2, b = x + w / 2, r = y - h / 2, t = y + h / 2, n = z - l / 2, f = z + l / 2;
        this.face(c, [a, t, n], [b, t, n], [b, t, f], [a, t, f]);
        this.face(shade(c, .86), [a, r, f], [a, t, f], [b, t, f], [b, r, f]);
        this.face(shade(c, .73), [a, r, n], [a, t, n], [b, t, n], [b, r, n]);
        this.face(shade(c, .69), [b, r, n], [b, t, n], [b, t, f], [b, r, f]);
        this.face(shade(c, .94), [a, r, n], [a, t, n], [a, t, f], [a, r, f]);
        this.face(shade(c, .54), [a, r, n], [b, r, n], [b, r, f], [a, r, f]);
    }
    taper(x, y, z, r, top, h, c, n = 7, aspect = 1, twist = 0) {
        const pt = (i, t) => {
            const a = tau * i / n + twist, width = t ? top : r;
            return [x + width * Math.cos(a), t ? y + h : y, z + width * aspect * Math.sin(a)];
        };
        const cap = [];
        for (let i = 0; i < n; i++) {
            const light = .8 + .18 * Math.sin((i + .5) * tau / n + twist - 1.1);
            this.face(shade(c, light), pt(i, false), pt(i + 1, false), pt(i + 1, true), pt(i, true));
            cap.push(pt(i, true));
        }
        if (top > 0)
            this.face(c, ...cap);
    }
    mount(app, parent, material, name) {
        const node = new pc.Entity(name);
        parent.addChild(node);
        const mesh = new pc.Mesh(app.graphicsDevice);
        mesh.setPositions(this.positions);
        mesh.setColors32(new Uint8Array(this.colors));
        mesh.setIndices(this.indices);
        mesh.update(pc.PRIMITIVE_TRIANGLES);
        node.addComponent('render', { meshInstances: [new pc.MeshInstance(mesh, material, node)], castShadows: false, receiveShadows: false });
        return node;
    }
}
