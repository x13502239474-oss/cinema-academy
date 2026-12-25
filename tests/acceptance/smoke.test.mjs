import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

test('dist 构建入口与 PWA 核心产物存在且非空', () => {
  for (const rel of [
    'index.html',
    'manifest.webmanifest',
    'sw.js',
    'favicon.svg',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'icons/apple-touch-icon.png',
    'icons/icon-maskable.svg',
  ]) {
    const full = path.join(distDir, rel);
    assert.ok(fs.existsSync(full), `缺少构建产物: ${rel}`);
    assert.ok(fs.statSync(full).size > 0, `构建产物为空: ${rel}`);
  }
});

test('index.html 兼容 GitHub Pages 子路径部署（无根绝对 /assets/ 或 /icons/ 引用）', () => {
  const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(html, /Cinema Academy｜世界电影史/);
  assert.doesNotMatch(html, /(?:src|href)="\/(?:assets|icons|favicon\.svg)/, '发现根绝对路径引用，会在 GitHub Pages 子目录 404');
});

test('manifest.webmanifest 为合法 JSON 且所有图标均存在于 dist/', () => {
  const raw = fs.readFileSync(path.join(distDir, 'manifest.webmanifest'), 'utf8');
  const manifest = JSON.parse(raw);
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    assert.ok(!icon.src.startsWith('/'), `manifest 图标路径应为相对路径: ${icon.src}`);
    const iconFile = path.join(distDir, icon.src);
    assert.ok(fs.existsSync(iconFile), `manifest 引用的图标缺失: ${icon.src}`);
  }
});
