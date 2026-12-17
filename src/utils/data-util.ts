import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export class DataUtil {
  static readJsonFile<T>(fileName: string): T {
    const filePath = resolve(__dirname, '..', 'data', fileName);
    const fileContents = readFileSync(filePath, 'utf8');
    return JSON.parse(fileContents) as T;
  }
}
