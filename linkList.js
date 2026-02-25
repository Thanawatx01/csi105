// Array: เก็บหน่วยความจำ
// Linked List: เก็บข้อมูลเป็นกล่องต่อกันด้วยตัวชี้ (link) แต่ล่ะกล่องเรียกว่า Node
// Node มี 2 ส่วน
// data -> element
// next -> redirect next node
// [data | next] -> [data | next] -> [data | null]

// class Node {
//     constructor(data) {
//         this.data = data;
//         this.next = null;
//     }
// }

// let node1 = new Node(10);

// let node2 = new Node(20);
// node1.next = node2;
// let node3 = new Node(30);
// node2.next = node3;

// console.log(node1);

// class LinkedList {
//     constructor(data) {
//         this.head = data;
//         this.next = data.next;
//     }
// }

class Node {
    constructor(value = 'x', next = null) {
        this.value = value;
        this.next = next;
    }
    getValue() {
        console.log(`this values: ${this.value}, this next: ${JSON.stringify(this.next)}`);
    }
    setValue(value) {
        this.value = value
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }
    getList() {
        if(this.head === null) {
            console.log('List is empty');
        } else {
            console.log(JSON.stringify(this.head));
        }
    }
    unshift(value) {
        let newNode = new Node(value);
        if(this.head === null) {
            this.head = newNode;
        } else {
            newNode.next = this.head;
            this.head = newNode;
        }
    }
    shift() {
        if(this.head === null) {
            console.log('List is empty');
        } else {
            this.head = this.head.next;
        }
    }
    push(value) {
        let newNode = new Node(value);
        if(this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;
            while(current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
        }
    }
    pop() {
        if(this.head === null) {
            console.log('List is empty');
        } else if(this.head.next === null) {
            this.head = null;
        } else {
            let current = this.head;
            while(current.next.next !== null) {
                current = current.next;
            }
            current.next = null;
        }
    }
    insert(value, index) {
        let newNode = new Node(value);
        if (index === 0) {
            this.unshift(value);
        }
        if (this.head === null) {
            // list ว่าง และ index > 0 → เพิ่มท้ายแทน
            this.push(value);
        }
        let current = this.head;
        for (let i = 0; i < index - 1; i++) {
            current = current.next;
            if (current === null) {
                // index เกินขอบเขต → เพิ่มท้าย
                this.push(value);
            }
        }
        newNode.next = current.next;
        current.next = newNode;
    }
    set(value, index) {
        let current = this.head;
        for (let i = 0; i < index; i++) {
            if (current === null) return undefined; // ตำแหน่งไม่มีอยู่
            current = current.next;
        }
        if (current === null) return undefined; // index เกินขอบเขต
        current.setValue(value); // อัปเดตค่าโหนดที่มีอยู่แล้ว
    }
    remove(index) {
        if(this.head === null) return undefined;
        if(index === 0) {
            this.shift();
        } else {
            let current = this.head;
            for(let i = 0; i < index - 1; i++) {
                current = current.next;
                if(current === null) return undefined;
            }
            if(current.next === null) return undefined;
            current.next = current.next.next;
        }
    }
    get(index) {
        let current = this.head;
        for(let i = 0; i < index; i++) {
            if(current === null) return undefined;
            current = current.next;
        }
        return current === null ? undefined : current.value;
    }
    getLength() {
        let count = 0;
        let current = this.head;
        while(current !== null) {
            count++;
            current = current.next;
        }
        return count;
    }
}

let linkedList = new LinkedList();

class ManageList {
    constructor() {
        this.lists = {};
        this.currentName = null;
    }

    addList(name) {
        const key = String(name).trim();
        if (!key) return false;
        if (this.lists[key]) return false;
        this.lists[key] = new LinkedList();
        if (this.currentName === null) this.currentName = key;
        return true;
    }

    removeList(name) {
        const key = String(name).trim();
        if (!this.lists[key]) return false;
        delete this.lists[key];
        if (this.currentName === key) {
            const names = this.getListNames();
            this.currentName = names.length > 0 ? names[0] : null;
        }
        return true;
    }

    getList(name) {
        if (name !== undefined && name !== null) return this.lists[String(name).trim()] || null;
        return this.currentName ? this.lists[this.currentName] : null;
    }

    setCurrent(name) {
        const key = String(name).trim();
        if (!this.lists[key]) return false;
        this.currentName = key;
        return true;
    }

    getCurrentName() {
        return this.currentName;
    }

    getListNames() {
        return Object.keys(this.lists);
    }

    getListLength(name) {
        const list = name ? this.getList(name) : this.getList();
        return list ? list.getLength() : 0;
    }
}

let manageList = new ManageList();