import type { ComponentType } from 'react';
import * as choices from './choices';
import * as items from './items';

const registry: Record<string, ComponentType> = { ...choices, ...items };

/** Menampilkan ikon dari nama komponen yang tersimpan di data level. */
export function Icon({ name }: { name: string }) {
  const Component = registry[name];
  return Component ? <Component /> : null;
}
