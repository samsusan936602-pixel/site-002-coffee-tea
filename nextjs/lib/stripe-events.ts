import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const maxProcessedEvents = 500;

function storePath() {
  return process.env.STRIPE_EVENT_STORE_PATH;
}

async function readProcessedEvents(path: string): Promise<string[]> {
  try {
    const stored = JSON.parse(await readFile(path, 'utf8'));
    return Array.isArray(stored) ? stored.filter((id): id is string => typeof id === 'string') : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}

export async function stripeEventWasProcessed(eventId: string) {
  const path = storePath();
  return path ? (await readProcessedEvents(path)).includes(eventId) : false;
}

export async function markStripeEventProcessed(eventId: string) {
  const path = storePath();
  if (!path) return;

  await mkdir(dirname(path), { recursive: true });
  const processed = await readProcessedEvents(path);
  if (processed.includes(eventId)) return;

  const next = [...processed, eventId].slice(-maxProcessedEvents);
  const temporaryPath = `${path}.tmp`;
  await writeFile(temporaryPath, JSON.stringify(next), { encoding: 'utf8', mode: 0o600 });
  await rename(temporaryPath, path);
}
