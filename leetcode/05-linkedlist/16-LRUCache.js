class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();

    this.head = {};
    this.tail = {};

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  removeLastUsed() {
    const node = this.head.next;

    this.map.delete(node.key);

    this.head.next = node.next;
    node.next.prev = this.head;
  }

  put(key, value) {
    const hasKey = this.get(key) !== -1;
    const isAtCapacity = this.map.size === this.capacity;

    if (hasKey) {
      const node = this.map.get(key);
      node.value = value;
      return;
    }
    if (isAtCapacity) this.removeLastUsed();

    const node = { key, value };
    this.map.set(key, node);
    this.moveToFront(node);
  }

  moveToFront(node) {
    const [prev, next] = [this.tail.prev, this.tail];

    this.tail.prev.next = node;
    this.connectNode(node, { prev, next });
    this.tail.prev = node;
  }

  connectNode(node, top) {
    node.prev = top.prev;
    node.next = top.next;
  }

  get(key) {
    const hasKey = this.map.has(key);

    if (!hasKey) return -1;

    const node = this.map.get(key);

    this.disconnectNode(node);
    this.moveToFront(node);

    return node.value;
  }

  disconnectNode(node) {
    node.next.prev = node.prev;
    node.prev.next = node.next;
  }
}

const lru = new LRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
console.log(lru.get(1));
lru.put(3, 3);
console.log(lru.get(2));
lru.put(4, 4);
console.log(lru.get(1));
console.log(lru.get(3));
console.log(lru.get(4));