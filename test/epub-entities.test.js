'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { decodeEntities } = require('../src/main/epub');

test('decodes named, decimal and hex entities', () => {
  assert.equal(decodeEntities('Tom &amp; Jerry &lt;3 &gt; &quot;hi&quot; &apos;x&apos;'), 'Tom & Jerry <3 > "hi" \'x\'');
  assert.equal(decodeEntities('caf&#233; &#x2014; na&#xEF;ve'), 'café — naïve');
});

test('decodes only once (an escaped entity stays literal text)', () => {
  assert.equal(decodeEntities('&amp;lt;b&amp;gt;'), '&lt;b&gt;');
  assert.equal(decodeEntities('&#38;amp;'), '&amp;');
  assert.equal(decodeEntities('&#x26;quot;'), '&quot;');
});

test('leaves unknown and out-of-range entities alone instead of throwing', () => {
  assert.equal(decodeEntities('&nbsp;x &#x110000; &#99999999;'), '&nbsp;x &#x110000; &#99999999;');
});

test('collapses whitespace and trims', () => {
  assert.equal(decodeEntities('  Part\n\t One  '), 'Part One');
});
