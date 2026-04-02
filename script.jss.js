class Node {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = Number(price);
        this.time = new Date().toLocaleTimeString();
        this.next = null;
    }
}

class Cart {
    constructor() {
        this.head = null;
        this.size = 0;
        this.id = 1;
    }

    add(type, name, price) {
        const node = new Node(this.id++, name, price);

        if (type === "head") {
            node.next = this.head;
            this.head = node;
        } else {
            if (!this.head) {
                this.head = node;
            } else {
                let t = this.head;
                while (t.next) t = t.next;
                t.next = node;
            }
        }

        this.size++;
    }

    remove(id) {
        if (!this.head) return false;

        if (this.head.id == id) {
            this.head = this.head.next;
            this.size--;
            return true;
        }

        let t = this.head;

        while (t.next && t.next.id != id) {
            t = t.next;
        }

        if (t.next) {
            t.next = t.next.next;
            this.size--;
            return true;
        }

        return false;
    }

    getData() {
        let arr = [], total = 0, t = this.head;

        while (t) {
            arr.push(t);
            total += t.price;
            t = t.next;
        }

        return { arr, total };
    }
}

const cart = new Cart();

/* UI */

function add(type) {
    const name = document.getElementById("name").value.trim();
    const price = document.getElementById("price").value;

    if (!name || price <= 0) {
        status("Invalid input ❌");
        return;
    }

    cart.add(type, name, price);
    status(`Added at ${type} ✅`);

    clear();
    render();
}

function removeItem() {
    const id = document.getElementById("removeId").value;

    if (cart.remove(id)) {
        status("Removed 🗑️");
    } else {
        status("Not found ❌");
    }

    render();
}

function render() {
    const list = document.getElementById("list");
    const totalEl = document.getElementById("total");
    const count = document.getElementById("count");
    const empty = document.getElementById("empty");

    const { arr, total } = cart.getData();

    list.innerHTML = "";

    if (arr.length === 0) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";

        arr.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = `
                <strong>#${item.id} ${item.name}</strong> — ₹${item.price}
                <small>Added at ${item.time}</small>
            `;
            list.appendChild(li);
        });
    }

    totalEl.innerText = `₹${total}`;
    count.innerText = cart.size;
}

function status(msg) {
    document.getElementById("status").innerText = msg;
}

function clear() {
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
}