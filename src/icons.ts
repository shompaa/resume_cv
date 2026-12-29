import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as si from 'simple-icons';
import { badges } from './i18n';

type Icon = { path?: string; text?: string; title: string; hex: string };

/** Logos que simple-icons ya no trae (o trae casi negros): se sacan de devicon, versión `plain` de un solo trazo. */
const devicon: Record<string, { file: string; title: string; hex: string }> = {
  Amazonaws: { file: 'amazonwebservices/amazonwebservices-plain', title: 'AWS', hex: 'FF9900' },
  Oracle: { file: 'oracle/oracle-original', title: 'Oracle', hex: 'EA1B22' },
  Sqlserver: { file: 'microsoftsqlserver/microsoftsqlserver-plain', title: 'SQL Server', hex: 'EE352C' },
  Dynamodb: { file: 'dynamodb/dynamodb-plain', title: 'DynamoDB', hex: '4053D6' },
  Playwright: { file: 'playwright/playwright-plain', title: 'Playwright', hex: '2EAD33' },
  Angular: { file: 'angular/angular-plain', title: 'Angular', hex: 'DD0031' },
  Java: { file: 'java/java-plain', title: 'Java', hex: 'ED8B00' },
  Azure: { file: 'azure/azure-plain', title: 'Azure', hex: '0078D4' },
};

const fromDevicon = (key: string) => {
  const d = devicon[key];
  if (!d) return undefined;
  const svg = readFileSync(join(process.cwd(), 'node_modules/devicon/icons', `${d.file}.svg`), 'utf8');
  const path = svg.match(/<path[^>]*\sd="([^"]+)"/)?.[1];
  return path ? { title: d.title, hex: d.hex, path, viewBox: '0 0 128 128' } : undefined;
};

export const icon = (n: string): Icon | undefined => (si as unknown as Record<string, Icon | undefined>)['si' + n] ?? badges[n];
export const name = (n: string) => devicon[n]?.title ?? icon(n)?.title ?? n;

/** Datos serializables para `TechIcon` del DS. */
export const tech = (n: string) => {
  const dev = fromDevicon(n);
  if (dev) return dev;
  const i = icon(n);
  return i ? { title: i.title, hex: i.hex, ...(i.path ? { path: i.path } : { text: i.text }) } : null;
};
