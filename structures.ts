class Stack<T> {
    #stack: T[] = [];

    push(value: T) {
        this.#stack.push(value);
    }

    pop() {
        return this.#stack.pop();
    }

    size() {
        return this.#stack.length;
    }

    peek() {
        return this.#stack[this.size() - 1];
    }
}

class Queue<T> {
    #queue: T[] = [];

    #last = 0;
    #first = 0;
    #size = 0

    enqueue(value: T) {
        this.#queue[this.#last] = value;
        this.#last = (this.#last + 1) % 5;

        if (this.#size < 5) {
            this.#size++;   
        } else {
            this.#first = (this.#first + 1) % 5;
        }
    }

    dequeue() {
        if (!this.#size) {
            return;
        }

        this.#size--;

        const result = this.#queue[this.#first];
        this.#first = (this.#first + 1) % 5;

        return result;
    }

    size() {
        return this.#size;
    }
}

class ListNode<T> {
    public value: T;

    next: ListNode<T> | null = null;
    prev: ListNode<T> | null = null;

    constructor(value: T) {
        this.value = value
    }
}

class LinkedList<T> {
    #first: ListNode<T> | null = null;
    #last: ListNode<T> | null = null;

    add(value: T) {
        const newNode = new ListNode(value);
        if (this.#last) {
            newNode.prev = this.#last;
            this.#last.next = newNode;

            this.#last = newNode;
        } else {
            this.#first = newNode;
            this.#last = newNode;
        }
    }

    prepend(value: T) {
        const newNode = new ListNode(value);
        if (this.#first) {
            newNode.next = this.#first;
            this.#first.prev = newNode;

            this.#first = newNode;
        } else {
            this.#first = newNode;
            this.#last = newNode;
        }
    }

    contains(searchValue: T) {
        if (!this.#first) {
            return false;
        }

        let currentNode: ListNode<T> | null = this.#first;
        
        while (currentNode) {
            if (currentNode.value === searchValue) {
                return true;
            }

            currentNode = currentNode.next;
        }

        return false;
    }

    remove(removeIndex: number) {
        let currentNode: ListNode<T> | null = this.#first;
        let index = 0;

        while (currentNode) {
            if (index === removeIndex) {
                if (currentNode.prev) {
                    currentNode.prev.next = currentNode.next;
                } else {
                    this.#first = currentNode.next;
                }

                if (currentNode.next) {
                    currentNode.next.prev = currentNode.prev;
                } else {
                    this.#last = currentNode.prev;
                }

                currentNode.next = null;
                currentNode.prev = null;

                return currentNode;
            }

            index++;
            currentNode = currentNode.next;
        }

        return null;
    }

    traverse(callback: (value: T) => void) {
        let currentNode: ListNode<T> | null = this.#first;
        while (currentNode) {
            callback(currentNode.value);
            currentNode = currentNode.next;
        }
    }
}

type Entry<T> = {
    key: string;
    value: T;
};

class HashTable<T> {
    #buckets: Entry<T>[][] = Array(16).fill(null).map(() => []);

    #hash(key: string): number {
        let hash = 0;

        for (let i = 0; i < key.length; i++) {
            hash += key.charCodeAt(i);
        }

        return hash % this.#buckets.length;
    }

    add(key: string, value: T): void {
        const index = this.#hash(key);
        const bucket = this.#buckets[index];

        for (const entry of bucket) {
            if (entry.key === key) {
                entry.value = value;
                return;
            }
        }

        bucket.push({ key, value });
    }

    find(key: string): T | null {
        const index = this.#hash(key);
        const bucket = this.#buckets[index];

        for (const entry of bucket) {
            if (entry.key === key) {
                return entry.value;
            }
        }

        return null;
    }

    remove(key: string): boolean {
        const index = this.#hash(key);
        const bucket = this.#buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                bucket.splice(i, 1);
                return true;
            }
        }

        return false;
    }
}