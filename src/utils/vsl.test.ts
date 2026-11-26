import test from 'node:test';
import assert from 'node:assert/strict';
import { getEmbedUrl, getVideoSourceKind } from './vsl';

test('classifies local MP4 path as direct video', () => {
  const url = '/assets/aistudio/VSL_Natal_Leve_7a5a70d8.mp4';
  assert.equal(getEmbedUrl(url), null);
  assert.equal(getVideoSourceKind(url), 'direct');
});

test('parses YouTube and Vimeo links as embed URLs', () => {
  assert.equal(
    getEmbedUrl('https://www.youtube.com/watch?v=abc123XYZ'),
    'https://www.youtube.com/embed/abc123XYZ?rel=0'
  );
  assert.equal(
    getEmbedUrl('https://youtu.be/abc123XYZ'),
    'https://www.youtube.com/embed/abc123XYZ?rel=0'
  );
  assert.equal(
    getEmbedUrl('https://vimeo.com/123456789'),
    'https://player.vimeo.com/video/123456789'
  );
  assert.equal(getVideoSourceKind('https://youtu.be/abc123XYZ'), 'embed');
});

test('classifies empty or null URL as placeholder', () => {
  assert.equal(getVideoSourceKind(null), 'placeholder');
  assert.equal(getVideoSourceKind('   '), 'placeholder');
});
