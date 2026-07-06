function generateArray() {
    const result: number[] = Array(20).fill(0);
    return result.map(() => Math.floor(Math.random() * 100));
}

function heapify(array: number[], size: number, i: number) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    let max = i;

    if (left < size && array[left] > array[max]) {
        max = left;
    }

    if (right < size && array[right] > array[max]) {
        max = right;
    }

    if (max !== i) {
        [array[i], array[max]] = [array[max], array[i]];
        heapify(array, size, max);
    }
}

// time O(n log n)
// space O(log n)
function heapSort(array: number[]) {
    for (let i = Math.floor(array.length / 2 - 1); i >= 0; i--) {
        heapify(array, array.length, i);
    }

    for (let i = array.length - 1; i > 0; i--) {
        [array[0], array[i]] = [array[i], array[0]];
        heapify(array, i, 0);
    }

    return array;
}

class TreeNode<T> {
    public value: T;

    constructor(value: T) {
        this.value = value;
    }

    left: TreeNode<T> | null = null;
    right: TreeNode<T> | null = null;
}

class Tree<T> {
    #root: TreeNode<T> | null = null;
    
    insertNode(value: T) {
        const node = new TreeNode(value);

        if (this.#root === null) {
            this.#root = node;
            return;
        }

        let currentNode: TreeNode<T> | null = this.#root;
        while (currentNode) {
            if (value > currentNode.value) {
                if (currentNode.right) {
                    currentNode = currentNode.right;
                } else {
                    currentNode.right = node;
                    return;
                }
            } else {
                if (currentNode.left) {
                    currentNode = currentNode.left
                } else {
                    currentNode.left = node;
                    return;
                }
            }
        }
    }
    
    findNode(value: T) {
        let currentNode = this.#root;
        while (currentNode) {
            if (currentNode.value === value) {
                return currentNode;
            }
            if (value < currentNode.value) {
                currentNode = currentNode.left;
            } else {
                currentNode = currentNode.right
            }
        }

        return null;
    }

    remove(removeValue: T) {
        const removeNode = (node: TreeNode<T> | null, value: T): TreeNode<T> | null  => {
            if (!node) {
                return null;
            }

            if (value < node.value) {
                node.left = removeNode(node.left, value);
                return node;
            } else if (value > node.value) {
                node.right = removeNode(node.right, value);
                return node;
            } else {
                if (!node.left && !node.right) {
                    return null;
                }

                if (!node.left) {
                    return node.right;
                }
                if (!node.right) {
                    return node.left;
                }

                let min = node.right;
                while (min.left) {
                    min = min.left;
                }

                node.value = min.value;
                node.right = removeNode(node.right, min.value);
                return node;
            }            
        };

        this.#root = removeNode(this.#root, removeValue);
    }

    findMin() {
        let currentNode = this.#root;
        while (currentNode?.left) {
            currentNode = currentNode.left;
        }
        return currentNode?.value;
    }

    findMax() {
        let currentNode = this.#root;
        while (currentNode?.right) {
            currentNode = currentNode.right;
        }
        return currentNode?.value;
    }

    traverseBFS(callback: (value: T) => void) {
        if (this.#root === null) {
            return;
        }

        const queue: TreeNode<T>[] = [this.#root];
        while (queue.length) {
            const node = queue.shift()!;
            callback(node.value);

            if (node.left) {
                queue.push(node.left);
            }

            if (node.right) {
                queue.push(node.right);
            }
        }
    }

    traverseInOrder(callback: (value: T) => void) {
        const traverse = (node: TreeNode<T> | null) => {
            if (!node) return;

            traverse(node.left);
            callback(node.value);
            traverse(node.right);
        }

        traverse(this.#root);
    }

    traversePreOrder(callback: (value: T) => void) {
        const traverse = (node: TreeNode<T> | null) => {
            if (!node) return;

            callback(node.value);
            traverse(node.left);
            traverse(node.right);
        }

        traverse(this.#root);
    }

    traversePostOrder(callback: (value: T) => void) {
        const traverse = (node: TreeNode<T> | null) => {
            if (!node) return;

            traverse(node.left);
            traverse(node.right);
            callback(node.value);
        }

        traverse(this.#root);
    }
}

class Graph<T> {
    #adjacencyList: Map<T, T[]> = new Map();

    addVertex(vertex: T) {
        if (!this.#adjacencyList.has(vertex)) {
            this.#adjacencyList.set(vertex, []);
        }
    }

    addEdge(vertex1: T, vertex2: T) {
        this.addVertex(vertex1);
        this.addVertex(vertex2);

        const v1 = this.#adjacencyList.get(vertex1)!;
        const v2 = this.#adjacencyList.get(vertex2)!;

        if (!v1.includes(vertex2)) {
            v1.push(vertex2);
        }
        if (!v2.includes(vertex1)) {
            v2.push(vertex1);
        }
    }

    traverseBFS(start: T, callback: (value: T) => void) {
        if (!this.#adjacencyList.has(start)) {
            return;
        }

        const queue: T[] = [start];
        const visited: Set<T> = new Set([start]);

        while (queue.length) {
            const vertex = queue.shift()!;
            callback(vertex);

            this.#adjacencyList.get(vertex)?.forEach(elem => {
                if (!visited.has(elem)) {
                    visited.add(elem);
                    queue.push(elem);
                }
            });

        }
    }

    traverseDFS(start: T, callback: (value: T) => void) {
        if (!this.#adjacencyList.has(start)) {
            return;
        }

        const visited: Set<T> = new Set([start]);

        const traverse = (vertex: T) => {
            visited.add(vertex);
            callback(vertex);

            this.#adjacencyList.get(vertex)?.forEach(elem => {
                if (!visited.has(elem)) {
                    traverse(elem);
                }
            });
        }

        traverse(start);
    }
}

interface Edge<T> {
    node: T;
    weight: number;
}

class WeightedGraph<T> {
    #adjacencyList: Map<T, Edge<T>[]> = new Map();

    addVertex(vertex: T) {
        if (!this.#adjacencyList.has(vertex)) {
            this.#adjacencyList.set(vertex, []);
        }
    }

    addEdge(source: T, destination: T, weight: number) {
        this.addVertex(source);
        this.addVertex(destination);

        this.#adjacencyList.get(source)!.push({
            node: destination,
            weight
        });
        this.#adjacencyList.get(destination)!.push({
            node: source,
            weight
        });
    }

    dijkstra(start: T) {
        const distances: Map<T, number> = new Map();
        const queue: [T, number][] = [[start, 0]];
        const visited: Set<T> = new Set();

        for (const edge of this.#adjacencyList) {
            const vertex = edge[0];
            if (vertex === start) {
                distances.set(vertex, 0);
            } else {
                distances.set(vertex, Infinity);
            }
        }

        while (queue.length) {
            queue.sort((a, b) => a[1] - b[1]);
            const [vertex, dist] = queue.shift()!;

            if (visited.has(vertex)) {
                continue;
            }

            visited.add(vertex);

            this.#adjacencyList.get(vertex)?.forEach(elem => {
                if (!visited.has(elem.node)) {
                    const newDist = dist + elem.weight;
                    const oldDist = distances.get(elem.node)!;
                    if (newDist < oldDist) {
                        distances.set(elem.node, newDist);
                        queue.push([elem.node, newDist]);
                    }
                }
            });
        }

        return distances;
    }
}

class TrieNode {
    childrens: Map<string, TrieNode> = new Map();
    isFinal = false;
}

class Trie {
    private root: TrieNode = new TrieNode();

    insert(word: string) {
        let current = this.root;
        for (const letter of word) {
            if (!current.childrens.has(letter)) {
                current.childrens.set(letter, new TrieNode());
            }
            current = current.childrens.get(letter)!;
        }
        
        current.isFinal = true;
    }

    search(word: string) {
        let current = this.root;
        for (const letter of word) {
            if (!current.childrens.has(letter)) {
                return false;
            }
            current = current.childrens.get(letter)!;
        }

        return current.isFinal;
    }

    startsWith(prefix: string) {
        let current = this.root;
        for (const letter of prefix) {
            if (!current.childrens.has(letter)) {
                return false;
            }
            current = current.childrens.get(letter)!;
        }

        return true;
    }
}

class UnionFind<T> {
    private parent: Map<T, T> = new Map();
    private rank: Map<T, number> = new Map();

    makeSet(value: T) {
        if (!this.parent.has(value)) {
            this.parent.set(value, value);
            this.rank.set(value, 0);
        }
    }

    find(value: T): T | null {
        if (!this.parent.has(value)) return null;

        if (this.parent.get(value) === value) {
            return value;
        }

        const root = this.find(this.parent.get(value)!);
        this.parent.set(value, root!);

        return root;
    }

    union(value1: T, value2: T) {
        const root1 = this.find(value1);
        const root2 = this.find(value2);

        if (root1 === null || root2 === null || root1 === root2) {
            return false; 
        }

        const rank1 = this.rank.get(root1)!;
        const rank2 = this.rank.get(root2)!;

        if (rank1 < rank2) {
            this.parent.set(root1, root2);
        } else if (rank1 > rank2) {
            this.parent.set(root2, root1);
        } else {
            this.parent.set(root2, root1);
            this.rank.set(root1, rank1 + 1);
        }

        return true;
    }
}