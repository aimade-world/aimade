'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// The club games own their frame loop, input handlers and offscreen canvases.
// Roll the clock forward synchronously rather than depending on a real browser.
module.exports = function simulateClub(g, en) {
  const id = g.club, label = g.slug + (en ? ' (en)' : ' (zh)');
  const shared = {
    tower: 'foodgames', tea: 'foodgames', dimsum: 'foodgames',
    tram: 'playgames', keeper: 'playgames', mahjong: 'playgames',
    ferry: 'citygames', neon: 'citygames', laundry: 'citygames'
  };
  const files = id === 'bus' ? ['club/busart.js', 'bus/game.js'] :
    shared[id] ? ['club/' + shared[id] + '.js'] : [g.slug + '/game.js'];
  const raf = new Map(), noop = () => {};
  let clock = 1000, nextId = 0, paints = 0, text = 0, frames = 0, score, replay;
  function target() {
    const listeners = new Map();
    return {
      addEventListener(k, fn) {
        if (!listeners.has(k)) listeners.set(k, new Set());
        listeners.get(k).add(fn);
      },
      removeEventListener(k, fn) { listeners.get(k)?.delete(fn); },
      fire(k, props) { for (const fn of listeners.get(k) || []) fn({type:k, target:this, ...props}); },
      count() { return [...listeners.values()].reduce((n, set) => n + set.size, 0); }
    };
  }
  function makeCanvas(main = false) {
    const canvas = Object.assign(target(), {
      style:{}, width:800, height:1200, tabIndex:0, tagName:'CANVAS',
      getBoundingClientRect:() => ({left:15, top:63, width:360, height:540}),
      setPointerCapture:noop, releasePointerCapture:noop, focus:noop,
      getAttribute:() => null, setAttribute:noop, removeAttribute:noop
    });
    const gradient = () => ({addColorStop:noop});
    const draw = () => { if (main) paints++; };
    const ctx = {canvas, createLinearGradient:gradient, createRadialGradient:gradient,
      measureText:s => ({width:String(s).length * 15}),
      fillText(s, x, y) {
        assert(Number.isFinite(x) && Number.isFinite(y), label + ': invalid text position');
        if (main && String(s).trim()) text++;
        draw();
      }};
    for (const method of ['fill','stroke','fillRect','strokeRect','drawImage','strokeText']) ctx[method]=draw;
    for (const method of ['save','restore','beginPath','closePath','arc','arcTo','ellipse',
      'rect','roundRect','clearRect','moveTo','lineTo','bezierCurveTo','quadraticCurveTo','clip',
      'setTransform','resetTransform','translate','scale','rotate','transform','setLineDash']) ctx[method]=noop;
    canvas.getContext = type => { assert.equal(type,'2d'); return ctx; };
    return canvas;
  }
  const canvas = makeCanvas(true);
  const win = Object.assign(target(), {Games:{}, performance:{now:() => clock},
    requestAnimationFrame(fn) { raf.set(++nextId, fn); return nextId; },
    cancelAnimationFrame(key) { raf.delete(key); }});
  const document = {activeElement:canvas, querySelector:() => null,
    createElement(type) { assert.equal(type,'canvas'); return makeCanvas(); }};
  // Preserve the synchronous return shape expected by arcade.test.cjs while
  // checking that a replay really calls its resolver during simulated frames.
  class ReplayPromise extends Promise {
    constructor(executor) {
      let resolved = false;
      super((resolve, reject) => executor(value => { resolved = true; resolve(value); }, reject));
      this.resolved = () => resolved;
    }
  }
  const context = vm.createContext({window:win, document, navigator:{}, performance:win.performance,
    requestAnimationFrame:win.requestAnimationFrame, cancelAnimationFrame:win.cancelAnimationFrame,
    Promise:ReplayPromise});
  for (const file of files) {
    const src = fs.readFileSync(path.join(__dirname, '..', 'play', file), 'utf8');
    vm.runInContext(src, context, {filename:file, timeout:2000});
  }
  assert.equal(typeof win.Games[id], 'function', label);
  const instance = win.Games[id](canvas, {
    en:!!en, seed:33, skin:en ? 2 : 0, target:0, daily:false, custom:null, code:'', sfx:noop,
    finish(value, summary, fn) {
      assert.equal(score, undefined, label + ': finished twice');
      assert(Number.isSafeInteger(value) && value>=0, label + ': invalid score');
      assert.equal(typeof summary, 'string'); assert.equal(typeof fn, 'function');
      score=value; replay=fn;
    }
  });
  function advance(count) {
    for (let i=0; i<count && raf.size; i++) {
      clock += 1000/24;
      const before=paints;
      for (const [key, fn] of [...raf]) if (raf.delete(key)) fn(clock);
      if (paints>before) frames++;
    }
  }
  function touch(phase, x, y) {
    canvas.fire('pointer'+phase,{button:0, pointerId:1, pointerType:'touch', isPrimary:true,
      clientX:15+x*.9, clientY:63+y*.9, cancelable:true, preventDefault:noop});
  }
  function tap(x,y) { touch('down',x,y); touch('up',x,y); }
  function drag(x,y,dx,dy) {
    touch('down',x,y); touch('move',x+dx/2,y+dy/2);
    touch('move',x+dx,y+dy); touch('up',x+dx,y+dy);
  }
  try {
    assert(canvas.count()>0, label + ': no touch handlers');
    for (let f=0; f<144 && !replay; f++) {
      if (f>=3) {
        const n=f-3;
        if (id==='bus') {
          if (n<40 && n%2===0) tap(200,520);
          if (n===92) tap(88,526);
        } else if (id==='fish') { if (!n) drag(200,487,-70,70); }
        else if (id==='laundry') {
          if (!n) drag(79,164,0,52);
          if (n===16) drag(200,164,0,52);
        } else if (id==='neon') {
          if (!n) tap(200,349);
          if (n===12) tap(200,245);
          if (n>54 && n%10===0) tap(96+104*(n%3),245);
        } else if (id==='van') { if (!n || n===15) tap(110,550); }
        else if (id==='ferry') { if (!n) drag(90,550,110,0); }
        else if (id==='tea') {
          if (n%38===0) touch('down',200,545);
          if (n%38===17) touch('up',200,545);
        } else if (!n) tap(200,540);
        else if (n%9===0) {
          if (id==='market') tap([246,154,338,62][(n/9-1)%4],472);
          else drag(70+(n*17)%246,152+(n*23)%346,35,28);
        }
      }
      advance(1);
    }
    assert(frames>=12 && paints>100 && text>10, label + ': empty or static canvas');
    if (['bus','fish','laundry','van','ferry'].includes(id)) assert(replay, label + ': missing result');
    if (replay) {
      const previous=frames, promise=replay();
      assert(promise instanceof ReplayPromise, label + ': replay must return a promise');
      advance(216);
      assert(promise.resolved() && frames-previous>=12, label + ': replay incomplete');
    }
    return {rounds:replay?1:0,best:score??0};
  } finally {
    instance.destroy();
    assert.equal(raf.size,0,label + ': frame pending after destroy');
    assert.equal(win.count()+canvas.count(),0,label + ': handler leak');
  }
};
