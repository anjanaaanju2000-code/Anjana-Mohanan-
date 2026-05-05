/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type HairStyle = 'straight' | 'wavy' | 'bob' | 'pixie' | 'shag';

export interface SalonState {
  length: number; // 0 to 100
  color: string;
  style: HairStyle;
  accessories: string[];
  background: string;
}

export const HAIR_COLORS = [
  { name: 'Pitch Black', value: '#1A1A1A' },
  { name: 'Espresso', value: '#3D2B1F' },
  { name: 'Honey Blonde', value: '#D4AF37' },
  { name: 'Platinum', value: '#E5E4E2' },
  { name: 'Auburn', value: '#A52A2A' },
  { name: 'Rose Gold', value: '#B76E79' },
  { name: 'Midnight Blue', value: '#191970' },
  { name: 'Mint', value: '#98FF98' },
];

export const SALON_STYLES: HairStyle[] = ['straight', 'wavy', 'bob', 'pixie', 'shag'];
