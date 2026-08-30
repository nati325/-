import { readJsonFile, writeJsonFile } from './storage';

export async function loadJson<T>(
  _key: 'articles' | 'stats',
  filename: string,
  fallback: T
): Promise<T> {
  return readJsonFile<T>(filename, fallback);
}

export async function saveJson(
  _key: 'articles' | 'stats',
  filename: string,
  data: unknown
): Promise<void> {
  writeJsonFile(filename, data);
}
