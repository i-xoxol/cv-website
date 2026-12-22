// Optional artwork build, run from the project root. Requires ffmpeg with libx264.
// The checked-in, silent video is the only part served to visitors.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync } from 'node:fs';

const W = 1200, H = 720, fps = 30, seconds = 12;
const { sin, cos, PI, exp } = Math;
const tau = PI * 2;
const length = W * H;
const image = Buffer.alloc(length * 3);
const cyan = new Float32Array(length);
const blue = new Float32Array(length);

// Project a luminous lattice through a perspective camera. Several depths
// share the same wave, which makes bright folds where points overlap.
function dot(field, x, y, light) {
  if (x < 0 || y < 0 || x >= W - 1 || y >= H - 1) return;
  const i = (y | 0) * W + (x | 0);
  const u = x % 1, v = y % 1;
  field[i] += light * (1-u) * (1-v);
  field[i+1] += light * u * (1-v);
  field[i+W] += light * (1-u) * v;
  field[i+W+1] += light * u * v;
}

function halo(field, x, y, radius, brightness) {
  if (x < -radius || y < -radius || x >= W+radius || y >= H+radius) return;
  const k = -4 / (radius * radius);
  for (let j = Math.max(0, Math.floor(y-radius)); j < Math.min(H, y+radius); ++j) {
    const line = brightness * exp(k * (j-y)**2);
    for (let i = Math.max(0, Math.floor(x-radius)); i < Math.min(W, x+radius); ++i)
      field[j*W+i] += line * exp(k * (i-x)**2);
  }
}

function ribbon(phase, layer) {
  const field = layer ? blue : cyan;
  const rows = layer ? 45 : 55;
  const wave = phase * (layer ? -1 : 1);
  for (let j=0; j<rows; ++j) {
    const v = (j/(rows-1) - .5) * 2;
    const fade = .18 + .82 * cos(v * PI/2)**2;
    const perspective = 1 / (1 + .22 * v);
    const tilt = cos(wave + 2*v);
    for (let i=-145; i<=145; ++i) {
      // A whole number of column spacings per cycle keeps the seam continuous.
      const u = (i + 24 * phase/tau) / 180;
      const screenX = .5 + u * perspective;
      if (screenX < -.04 || screenX > 1.04) continue;
      const height = .088 * sin(10*u + wave + v*1.5) + .044 * cos(17*u - 2*wave - v)
        + .04 * sin(6*u - wave + 3*v) + .028 * tilt;
      const plane = layer ? -.08 + u*.48 : .08 - u*.62;
      const x = W * screenX;
      const y = H * (.5 + perspective * (plane + height + .13 * v));
      const pulse = (.5 + .5 * cos(15*u - 3*wave + v))**5;
      const strength = fade * (layer ? .76 : 1) * (.5 + .8*pulse + .2*cos(j*2.4));
      dot(field, x, y, strength*160);
      dot(field, x, y+1, strength*52);
      dot(field, x+1, y, strength*44);
      if (!(j%3)) halo(field,x,y,6,6*strength);
      if (!(j%5)) halo(field,x,y,19,1.8*strength);
    }
  }
}

// Small glints follow closed paths at different apparent depths.
let seed = 5873;
function random() {
  seed = (Math.imul(1664525,seed)+1013904223)>>>0;
  return seed / 4294967296;
}
const motes = Array.from({length:220}, () => ({
  x: random(), y: random(), z: random(), offset: tau*random(),
}));
const tone = new Uint8Array(4096);
for(let i=0;i<tone.length;i++) tone[i]=Math.round(255*(1-exp(-i/255)));

// Avoid encoding detail under the headshot or outside the visible fade.
const mask = new Float32Array(length);
for (let y=0; y<H; y++) {
  for (let x=0; x<W; x++) {
    const r = Math.hypot(x-W/2, y-H/2);
    mask[y*W+x] = Math.max(0,Math.min(1,(r-135)/36,x/80,(W-x)/80,y/56,(H-y)/56));
  }
}

function render(t) {
  blue.fill(0); cyan.fill(0);
  ribbon(t,0); ribbon(t,1);
  for (const m of motes) {
    const a = t + m.offset;
    const x = W*m.x + 38*m.z*sin(a), y = H*m.y + 48*m.z*cos(a);
    const field = m.z>.52 ? cyan : blue;
    const light = (.5+.5*cos(2*a))**2;
    const size = 1 + 2.6*m.z;
    halo(field,x,y,size,light*220);
    halo(field,x,y,size*5,light*25);
  }
  for (let i=0, n=0; i<length; i++) {
    const a=cyan[i]*mask[i], b=blue[i]*mask[i];
    image[n++]=tone[Math.min(4095,(a*.19+b*.33)|0)];
    image[n++]=tone[Math.min(4095,(a*1.6+b*.72)|0)];
    image[n++]=tone[Math.min(4095,(a*1.32+b*2.5)|0)];
  }
  return image;
}

mkdirSync('public/media', {recursive:true});
const ffmpeg = spawn(process.env.FFMPEG || 'ffmpeg', [
  '-loglevel','error','-y','-f','rawvideo','-pixel_format','rgb24',
  '-video_size',W+'x'+H,'-framerate',String(fps),'-i','pipe:0','-an',
  '-c:v','libx264','-vf','scale=960:576:flags=lanczos','-crf','23','-preset','slow','-pix_fmt','yuv420p',
  '-movflags','+faststart','public/media/signal.mp4',
], {stdio:['pipe','inherit','inherit']});
const done = once(ffmpeg, 'exit');
for (let frame=0; frame<fps*seconds; frame++) {
  if(!ffmpeg.stdin.write(render(tau*frame/(fps*seconds)))) await once(ffmpeg.stdin,'drain');
}
ffmpeg.stdin.end();
const [code] = await done;
if (code !== 0) throw new Error('Could not encode signal.mp4');
