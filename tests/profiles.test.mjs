import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profiles, selectProfile, whatsappHref, safeHttps, contactLinks } from '../src/data/profiles.ts';

test('ID individual selecciona únicamente su perfil', () => {
  assert.equal(selectProfile('?id=001')?.name, 'Johan Rodríguez');
  assert.equal(selectProfile('?id=002')?.name, 'Ejecutivo de prueba 02');
});
test('ID ausente, inválido, ambiguo o desconocido no tiene fallback', () => {
  for (const query of ['', '?id=', '?id=999', '?id=001&id=002', '?id=<script>', '?id=1']) {
    assert.equal(selectProfile(query), undefined);
  }
});
test('los identificadores son únicos y los perfiles inactivos no se seleccionan', () => {
  assert.equal(new Set(profiles.map(p => p.id)).size, profiles.length);
  for (const p of profiles.filter(p => !p.active)) assert.equal(selectProfile('?id=' + p.id), undefined);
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
test('Johan tiene sus cuatro destinos de contacto', () => {
  assert.deepEqual(contactLinks(selectProfile('?id=001')), {
    whatsapp: 'https://wa.me/525519160969',
    instagram: 'https://www.instagram.com/ultrabrandsmx/',
    facebook: 'https://www.facebook.com/ultrabrandsmx',
    website: 'https://ultrabrands.mx/',
  });
});
test('el perfil ficticio comparte redes pero no hereda WhatsApp de Johan', () => {
  const demo = contactLinks(selectProfile('?id=002'));
  const johan = contactLinks(selectProfile('?id=001'));
  assert.equal(demo.whatsapp, '');
  assert.deepEqual({...demo, whatsapp: johan.whatsapp}, johan);
});
