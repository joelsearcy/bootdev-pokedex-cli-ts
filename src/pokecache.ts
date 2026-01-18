
export type CacheEntry<T> = {
  value: T;
  createdAt: number;
};

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #intervalMS: number;

  constructor(intervalMS: number) {
    this.#intervalMS = intervalMS;
    this.#startReapLoop();
  }

  add<T>(key: string, value: T) {
    const entry: CacheEntry<T> = {
      value,
      createdAt: Date.now(),
    };
    this.#cache.set(key, entry);
  }

  get<T>(key: string): T | undefined {
    const entry = this.#cache.get(key);
    if (!entry) return undefined;
    if (this.#isExpired(entry, Date.now())) {
      this.#cache.delete(key);
      return undefined;
    }
    return entry.value as T;
  }

  #isExpired(entry: CacheEntry<unknown>, now: number): boolean {
    return now - entry.createdAt >= this.#intervalMS;
  }

  #reap() {
    const now = Date.now();
    for (const [key, entry] of this.#cache.entries()) {
      if (this.#isExpired(entry, now)) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => {
        this.#reap();
        }, this.#intervalMS);
  }

  stopReapLoop() {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = undefined;
    }
  }
};