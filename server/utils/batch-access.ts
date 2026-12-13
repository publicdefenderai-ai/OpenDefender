import { ExpiringMap } from './expiring-map';

// Each session has one short-lived set. Removing that set invalidates in-flight
// operations too. A later submission in the same browser gets a different set.
export class BatchAccess {
  private readonly owners: ExpiringMap<string, Set<string>>;

  constructor(ttl?: number) {
    this.owners = new ExpiringMap(ttl);
  }

  revoke(sessionId: string) {
    this.owners.delete(sessionId);
  }

  async submit<T extends { batchId: string }>(sessionId: string | undefined, create: () => Promise<T>) {
    if (!sessionId) return null;
    let batches = this.owners.get(sessionId);
    if (!batches) {
      batches = new Set();
      this.owners.set(sessionId, batches);
    }
    const result = await create();
    if (this.owners.get(sessionId) !== batches) return null;
    batches.add(result.batchId);
    return result;
  }

  async poll<T>(sessionId: string | undefined, batchId: string, retrieve: (id: string) => Promise<T>) {
    if (!sessionId) return null;
    const batches = this.owners.get(sessionId);
    if (!batches?.has(batchId)) return null;
    const result = await retrieve(batchId);
    return this.owners.get(sessionId) === batches ? result : null;
  }
}
