import { getCollection, type CollectionEntry } from 'astro:content';

export type Treatment = CollectionEntry<'treatments'>;
export type Case = CollectionEntry<'cases'>;

export async function getTreatments(): Promise<Treatment[]> {
  return (await getCollection('treatments')).sort((a, b) => a.data.order - b.data.order);
}

export async function getCases(): Promise<Case[]> {
  return (await getCollection('cases')).sort((a, b) => a.data.order - b.data.order);
}

export async function getTreatmentIndex(): Promise<Map<string, Treatment>> {
  return new Map((await getTreatments()).map((t) => [t.id, t]));
}
