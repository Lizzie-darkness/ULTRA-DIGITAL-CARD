import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profiles, selectProfile, selectProfileBySlug, whatsappHref, safeHttps, contactLinks } from '../src/data/profiles.ts';

const expected = [
  { id: '004', slug: 'oscar-gomez', name: 'Oscar Gómez', whatsapp: '525525055228' },
  { id: '005', slug: 'adriana-martinez', name: 'Adriana Martínez', whatsapp: '525510149150' },
  { id: '006', slug: 'yonatan-garnica', name: 'Yonatan Garnica', whatsapp: '525519160969' },
];

test('solo los tres ejecutivos autorizados se publican', () => {
  assert.deepEqual(profiles.map(({ active, ...p }) => p), expected);
  assert.ok(profiles.every(p => p.active));
});
test('IDs, slugs y números únicos; rutas correctas por ejecutivo', () => {
  for (const key of ['id', 'slug', 'whatsapp']) {
    assert.equal(new Set(profiles.map(p => p[key])).size, profiles.length);
  }
  for (const p of expected) {
    assert.equal(selectProfile('?id=' + p.id)?.name, p.name);
    assert.equal(selectProfileBySlug(p.slug)?.name, p.name);
  }
});
test('IDs de revisión retirados y valores inválidos sin fallback', () => {
  for (const query of ['', '?id=', '?id=001', '?id=002', '?id=003', '?id=999', '?id=004&id=005', '?id=<script>', '?id=4']) {
    assert.equal(selectProfile(query), undefined);
  }
  for (const slug of ['', 'johan-rodriguez', 'no-existe']) assert.equal(selectProfileBySlug(slug), undefined);
});
test('WhatsApp valida formato internacional y no inventa destinos', () => {
  assert.equal(whatsappHref(''), '');
  assert.equal(whatsappHref('123'), '');
  assert.equal(whatsappHref('https://example.com'), '');
  assert.equal(whatsappHref('+1 202 555 0100'), 'https://wa.me/12025550100');
});
test('enlaces corporativos aceptan únicamente HTTPS sin credenciales', () => {
  assert.equal(safeHttps('https://example.com/contacto'), 'https://example.com/contacto');
  for (const url of ['', 'javascript:alert(1)', 'http://example.com', 'https://a:b@example.com']) assert.equal(safeHttps(url), '');
});
test('cada ejecutivo tiene su WhatsApp individual y redes compartidas', () => {
  for (const p of expected) {
    assert.deepEqual(contactLinks(selectProfileBySlug(p.slug)), {
      whatsapp: 'https://wa.me/' + p.whatsapp,
      instagram: 'https://www.instagram.com/ultrabrandsmx/',
      facebook: 'https://www.facebook.com/ultrabrandsmx',
      website: 'https://ultrabrands.mx/',
    });
  }
});
