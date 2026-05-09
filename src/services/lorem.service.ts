import { store } from '../store/index.js';
import { LoremFlavor } from '../types/index.js';

export const getAll = () => Array.from(store.values());
export const getById = (id: string) => store.get(id);
export const create = (data: Omit<LoremFlavor, 'id'>) => {
  const id = data.name.toLowerCase().replace(/\s+/g, '-');
  const newFlavor = { ...data, id };
  store.set(id, newFlavor);
  return newFlavor;
};
export const update = (id: string, data: Partial<LoremFlavor>) => {
  if (!store.has(id)) return null;
  const updated = { ...store.get(id)!, ...data };
  store.set(id, updated);
  return updated;
};
export const remove = (id: string) => store.delete(id);