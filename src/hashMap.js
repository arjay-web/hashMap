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
    let hash = this.hash(key);

    if (this.buckets[hash] === undefined) {
      this.buckets[hash] = [];
    }
    const exisitngEntry = this.buckets[hash].find((entry) => entry[0] === key);

    if (exisitngEntry !== undefined) {
      exisitngEntry[1] = value;
    } else {
      this.buckets[hash].push([key, value]);
    }
  }
}
