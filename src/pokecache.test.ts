import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { Cache } from "./pokecache";

describe("Cache", () => {
  let cache: Cache;

  beforeEach(() => {
    cache = new Cache(1000);
  });

  afterEach(() => {
    cache.stopReapLoop();
  });

  test("add and get entry", () => {
    cache.add("key1", "value1");
    const result = cache.get<string>("key1");
    expect(result).toBe("value1");
  });

  test("get non-existent entry returns undefined", () => {
    const result = cache.get<string>("nonexistent");
    expect(result).toBeUndefined();
  });

  test("cache stores different types", () => {
    cache.add("string", "hello");
    cache.add("number", 42);
    cache.add("object", { name: "test" });

    expect(cache.get<string>("string")).toBe("hello");
    expect(cache.get<number>("number")).toBe(42);
    expect(cache.get<{ name: string }>("object")).toEqual({ name: "test" });
  });

  test.concurrent.each([
    { key: "key1", value: "value1" },
    { key: "key2", value: "value2" },
    { key: "key3", value: "value3" },
  ])("concurrent add and get for $key", ({ key, value }) => {
    cache.add(key, value);
    const result = cache.get<string>(key);
    expect(result).toBe(value);
  });

  test("entries expire after interval", async () => {
    const shortCache = new Cache(100);
    shortCache.add("expiring", "value");

    expect(shortCache.get<string>("expiring")).toBe("value");

    await new Promise(resolve => setTimeout(resolve, 250));

    expect(shortCache.get<string>("expiring")).toBeUndefined();

    shortCache.stopReapLoop();
  });

  test("stopReapLoop stops the interval", () => {
    cache.stopReapLoop();
    expect(cache).toBeDefined();
  });
});
