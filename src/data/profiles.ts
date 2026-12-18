/**
 * Datos comerciales públicos. Este módulo se incluye en el JavaScript de la
 * landing: no guardar aquí datos privados, tokens ni teléfonos no autorizados.
 * Los ID son permanentes. No reutilizar ID de perfiles dados de baja.
 */
export interface ExecutiveProfile {
  readonly id: string;
  readonly name: string;
  readonly whatsapp: string;
  readonly active: boolean;
}

export const corporateLinks = {
  instagram: 'https://www.instagram.com/ultrabrandsmx/',
  facebook: 'https://www.facebook.com/ultrabrandsmx',
  website: 'https://ultrabrands.mx/',
} as const;

export const profiles: readonly ExecutiveProfile[] = [
  { id: '001', name: 'Johan Rodríguez', whatsapp: '525519160969', active: true },
  { id: '002', name: 'Ejecutivo de prueba 02', whatsapp: '', active: true },
  { id: '003', name: 'Ejecutivo de prueba inactivo', whatsapp: '', active: false },
];

export type ContactKind = 'whatsapp' | 'instagram' | 'facebook' | 'website';
export type ContactLinks = Record<ContactKind, string>;

export function selectProfile(search: string): ExecutiveProfile | undefined {
  const values = new URLSearchParams(search).getAll('id');
  if (values.length !== 1 || !/^\d{3,}$/.test(values[0])) return undefined;
  return profiles.find(profile => profile.id === values[0] && profile.active);
}

export function whatsappHref(value: string): string {
  const digits = value.replace(/[+\s()-]/g, '');
  return /^[1-9]\d{7,14}$/.test(digits) ? `https://wa.me/${digits}` : '';
}

export function safeHttps(value: string): string {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

export function contactLinks(profile: ExecutiveProfile): ContactLinks {
  return {
    whatsapp: whatsappHref(profile.whatsapp),
    instagram: safeHttps(corporateLinks.instagram),
    facebook: safeHttps(corporateLinks.facebook),
    website: safeHttps(corporateLinks.website),
  };
}
