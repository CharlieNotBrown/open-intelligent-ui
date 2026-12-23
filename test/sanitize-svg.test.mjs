import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeSvg } from '../src/shared/sanitize-svg.js';

test('keeps valid SVG with defs, gradient, marker, and responsive viewBox', () => {
  const raw = `<svg width="600" height="240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#dbeafe"/>
        <stop offset="100%" stop-color="#ffedd5"/>
      </linearGradient>
      <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#1e3a8a"/>
      </marker>
    </defs>
    <rect x="20" y="20" width="200" height="80" rx="12" fill="url(#g1)"/>
    <path d="M 220 60 L 340 60" stroke="#1e3a8a" marker-end="url(#arr)"/>
    <text x="120" y="65" text-anchor="middle">热交换示意</text>
  </svg>`;

  const res = sanitizeSvg(raw);
  assert.equal(res.ok, true);
  assert.ok(res.svg.includes('viewBox="0 0 600 240"'));
  assert.ok(res.svg.includes('class="diui-custom-svg"'));
  assert.ok(res.svg.includes('fill="url(#g1)"'));
  assert.ok(res.svg.includes('marker-end="url(#arr)"'));
  assert.ok(!/\swidth="600"/.test(res.svg.split('>')[0]));
  assert.ok(!/\sheight="240"/.test(res.svg.split('>')[0]));
});

test('strips script, foreignObject, events, external hrefs, image/use, and css expression', () => {
  const malicious = `<svg viewBox="0 0 300 120" onload="alert(1)">
    <script>alert("xss")</script>
    <style>.a { fill: url(https://evil.com/x.svg); }</style>
    <foreignObject width="100" height="100"><div>hi</div></foreignObject>
    <image href="https://evil.com/tracker.png" width="10" height="10"/>
    <use xlink:href="https://evil.com/sprite.svg#a"/>
    <a href="javascript:alert(2)"><text x="10" y="20">link</text></a>
    <rect x="10" y="10" width="80" height="40" onclick="evil()" fill="url(https://evil.com/f)" style="color:expression(alert(3));fill:url(https://evil.com/s);opacity:0.9"/>
    <text x="50" y="35" fill="#111827">安全文字</text>
  </svg>`;

  const res = sanitizeSvg(malicious);
  assert.equal(res.ok, true);
  assert.ok(!/script/i.test(res.svg));
  assert.ok(!/foreignObject/i.test(res.svg));
  assert.ok(!/<style/i.test(res.svg));
  assert.ok(!/<image/i.test(res.svg));
  assert.ok(!/<use/i.test(res.svg));
  assert.ok(!/<a\b/i.test(res.svg));
  assert.ok(!/onload=/i.test(res.svg));
  assert.ok(!/onclick=/i.test(res.svg));
  assert.ok(!/javascript:/i.test(res.svg));
  assert.ok(!/evil\.com/i.test(res.svg));
  assert.ok(!/expression\(/i.test(res.svg));
  assert.ok(res.svg.includes('安全文字'));
});

test('strips data: URLs and rejects non-SVG input', () => {
  const res1 = sanitizeSvg('<svg viewBox="0 0 10 10"><rect fill="data:image/svg+xml;base64,abc" width="5" height="5"/></svg>');
  assert.equal(res1.ok, true);
  assert.ok(!/data:/i.test(res1.svg));

  const res2 = sanitizeSvg('<div>not an svg</div>');
  assert.equal(res2.ok, false);
  const res3 = sanitizeSvg('');
  assert.equal(res3.ok, false);
});
