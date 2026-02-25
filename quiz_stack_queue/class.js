/**
 * Stack - LIFO (Last In First Out)
 * ใส่ท้าย ดึงท้าย
 */
class Stack {
    constructor() {
        this.items = [];
    }
    push(value) {
        this.items.push(value);
        return this.items.length;
    }
    pop() {
        if (this.isEmpty()) return undefined;
        return this.items.pop();
    }

    peek() {
        if (this.isEmpty()) return undefined;
        return this.items[this.items.length - 1];
    }
    isEmpty() {
        return this.items.length === 0;
    }
    getLength() {
        return this.items.length;
    }
    getList() {
        return [...this.items];
    }
}

/**
 * Queue - FIFO (First In First Out)
 * ใส่ท้าย ดึงหน้า
 */
class Queue {
    constructor() {
        this.items = [];
    }
    enqueue(value) {
        this.items.push(value);
        return this.items.length;
    }
    dequeue() {
        if (this.isEmpty()) return undefined;
        return this.items.shift();
    }
    peek() {
        if (this.isEmpty()) return undefined;
        return this.items[0];
    }
    peekRear() {
        if (this.isEmpty()) return undefined;
        return this.items[this.items.length - 1];
    }
    isEmpty() {
        return this.items.length === 0;
    }
    getLength() {
        return this.items.length;
    }
    getList() {
        return [...this.items];
    }
}
