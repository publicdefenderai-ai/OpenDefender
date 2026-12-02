import { PRIVATE_CLEANUP_INTERVAL_MS, PRIVATE_RECORD_TTL_MS } from '../config/privacy-retention';

/** Process-local bindings with both read-time expiry and scheduled removal. */
export class ExpiringMap<K, V> extends Map<K, V> {
  private deadlines = new Map<K, number>();
  private timer: ReturnType<typeof setInterval>;
  constructor(private readonly ttl = PRIVATE_RECORD_TTL_MS) {
    super();
    this.timer = setInterval(() => this.sweep(), PRIVATE_CLEANUP_INTERVAL_MS);
    this.timer.unref();
  }
  set(key: K, value: V): this { this.deadlines.set(key, Date.now() + this.ttl); return super.set(key, value); }
  get(key: K): V | undefined { if ((this.deadlines.get(key) ?? 0) <= Date.now()) this.delete(key); return super.get(key); }
  has(key: K): boolean { this.get(key); return super.has(key); }
  delete(key: K): boolean { this.deadlines.delete(key); return super.delete(key); }
  clear(): void { this.deadlines.clear(); super.clear(); }
  sweep(): void { for (const [key, deadline] of this.deadlines) if (deadline <= Date.now()) this.delete(key); }
  entries(): MapIterator<[K, V]> { this.sweep(); return super.entries(); }
  keys(): MapIterator<K> { this.sweep(); return super.keys(); }
  values(): MapIterator<V> { this.sweep(); return super.values(); }
  [Symbol.iterator](): MapIterator<[K, V]> { return this.entries(); }
  forEach(callback: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void {
    this.sweep(); super.forEach(callback, thisArg);
  }
  close(): void { clearInterval(this.timer); this.clear(); }
}
