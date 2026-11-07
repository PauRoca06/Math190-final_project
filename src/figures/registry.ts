/**
 * Custom figures available to `scene: { type: custom, component: <Name> }`.
 * To add one: write a component in ./custom/, then list it here.
 */
import type { ComponentType } from 'react';
import { SequenceDots } from './custom/SequenceDots';

export const CUSTOM_FIGURES: Record<string, ComponentType<any>> = {
  SequenceDots,
};
