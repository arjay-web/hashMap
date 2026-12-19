import { LinkedList } from "./linkedList.js";
export class HashMap {
  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
    this.buckets = new Array(this.capacity);
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    return hashCode;
  }

  set(key, value) {
    const index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
    if (this.buckets[index] === undefined) {
      this.buckets[index] = new LinkedList();
      this.buckets[index].append(key, value);
    } else {
      this.buckets[index].append(key, value);
    }
  }

  get(key) {
    let index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    if (this.buckets[index] === undefined) return;

    let currentNode = this.buckets[index].headNode;
    while (currentNode !== null && currentNode.key !== key) {
      currentNode = currentNode.nextNode;
    }
    if (currentNode === null) return undefined;
    return currentNode.value;
  }

  has(key) {
    let index = this.hash(key);

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    if (this.buckets[index] === undefined) return false;
    let currentNode = this.buckets[index].headNode;
    while (currentNode !== null && currentNode.key !== key) {
      currentNode = currentNode.nextNode;
    }
    return currentNode !== null;
  }

  remove(key) {
    let index = this.hash(key);
    const bucket = this.buckets[index];

    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }

    if (bucket === undefined) return false;

    let currentNode = bucket.headNode;
    let previousNode = null;
    while (currentNode !== null && currentNode.key !== key) {
      previousNode = currentNode;
      currentNode = currentNode.nextNode;
    }

    if (currentNode === null) return false;

    if (currentNode === bucket.headNode) {
      bucket.headNode = currentNode.nextNode;
    } else {
      previousNode.nextNode = currentNode.nextNode;
    }

    if (currentNode === bucket.tailNode) {
      bucket.tailNode = previousNode;
    }

    if (bucket.headNode === null) {
      bucket.tailNode = null;
    }
    return true;
  }

  length() {
    let length = 0;
    this.buckets.forEach((bucket) => {
      if (bucket === undefined) return;
      bucket.forEach(() => length++);
    });
    return length;
  }

  clear() {
    this.buckets.forEach((bucket) => {
      if (bucket === undefined) return;
      bucket.splice(0, bucket.length);
    });
  }

  keys() {
    let keys = [];

    this.buckets.forEach((bucket) => {
      if (bucket === undefined) return;
      bucket.forEach((entry) => {
        keys.push(entry[0]);
      });
    });
    return keys;
  }

  values() {
    let values = [];
    this.buckets.forEach((bucket) => {
      if (bucket === undefined) return;
      bucket.forEach((entry) => values.push(entry[1]));
    });
    return values;
  }

  entries() {
    let entries = [];
    this.buckets.forEach((bucket) => {
      if (bucket === undefined) return;
      bucket.forEach((entry) => {
        entries.push(entry);
      });
    });
    return entries;
  }
}
