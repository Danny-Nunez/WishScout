type Unlock = () => void;

const queues = new Map<string, Promise<void>>();

/**
 * Serialize writers per collection key to avoid lost updates.
 */
export async function withCollectionLock<T>(
  key: string,
  fn: () => Promise<T>,
): Promise<T> {
  const previous = queues.get(key) ?? Promise.resolve();
  let release!: Unlock;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const next = previous.then(() => gate);
  queues.set(
    key,
    next.catch(() => undefined).then(() => undefined),
  );

  await previous.catch(() => undefined);
  try {
    return await fn();
  } finally {
    release();
  }
}
