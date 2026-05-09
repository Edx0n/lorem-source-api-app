import { LoremFlavor } from '../types/index.js';

export const store = new Map<string, LoremFlavor>([
  ['classic', { id: 'classic', name: 'Classic', description: 'Standard Lorem Ipsum', isActive: true }],
  ['hipster', { id: 'hipster', name: 'Hipster', description: 'Artisanal beard-themed text', isActive: true }],
  ['corporate', { id: 'corporate', name: 'Corporate', description: 'Synergy-driven buzzwords', isActive: true }]
]);