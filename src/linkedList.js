import { Node } from "./node.js";

export class LinkedList {
  constructor() {
    this.headNode = null;
    this.tailNode = null;
  }

  append(key, value) {
    const newNode = new Node(key, value);

    if (this.headNode === null) {
      this.headNode = newNode;
      this.tailNode = newNode;
    } else {
      this.tailNode.nextNode = newNode;
      this.tailNode = newNode;
    }
  }

  find(key) {
    let currentNode = this.headNode;
  }
}
