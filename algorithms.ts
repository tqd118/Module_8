function generateArray() {
    const result: number[] = Array(20).fill(0);
    return result.map(() => Math.floor(Math.random() * 100));
}

// time O(n^2)
// space O(1)
function bubbleSort(array: number[]): number[] {
    for (let i = 0; i < array.length; i++) {
        let swapped = false
        for (let j = 0; j < array.length - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                swapped = true;
            }
        }

        if (!swapped) {
            break;
        }
    }

    return array;
}

// time O(n^2)
// space O(1)
function insertionSort(array: number[]): number[] {
    for (let i = 1; i < array.length; i++) {
        const current = array[i];
        let j = i - 1;

        while (j >= 0 && array[j] > current) {
            array[j + 1] = array[j];
            j--;
        }

        array[j + 1] = current;
    }

    return array;
}

// time O(n^2)
// space O(1)
function selectionSort(array: number[]): number[] {
    let sortedCount = 0;

    while (sortedCount < array.length) {
        let min = sortedCount;
        for (let i = sortedCount; i < array.length; i++) {
            if (array[i] < array[min]) {
                min = i;
            }
        }

        [array[sortedCount], array[min]] = [array[min], array[sortedCount]];
        sortedCount++;
    }

    return array;
}

function merge(left: number[], right: number[]) {
    const result: number[] = [];

    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] > right[j]) {
            result.push(right[j]);
            j++;
        } else {
            result.push(left[i]);
            i++;
        }
    }

    if (i !== left.length) {
        for (let index = i; index < left.length; index++) {
            result.push(left[index]);
        }
    }

    if (j !== right.length) {
        for (let index = j; index < right.length; index++) {
            result.push(right[index]);
        }
    }

    return result;
}

// time O(n log n)
// space O(n)
function mergeSort(array: number[]): number[] {
    if (array.length <= 1) {
        return array;
    }

    let mid = Math.floor(array.length / 2);

    const left = array.slice(0, mid);
    const right = array.slice(mid, array.length);

    return merge(
        mergeSort(left),
        mergeSort(right)
    )
}

// time O(n log n)
// space O(log n)
function quickSort(array: number[]): number[] {
    if (array.length <= 1) {
        return array;
    }
    const pivot = array[0];

    const left: number[] = [];
    const right: number[] = [];

    for (let i = 1; i < array.length; i++) {
        if (array[i] >= pivot) {
            right.push(array[i]);
        } else {
            left.push(array[i]);
        }
    }

    return [...quickSort(left), pivot, ...quickSort(right)]
}

// time O(n)
// space O(1)
function linearSearch(array: number[], value: number): number {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === value) {
            return i;
        }
    }
    return -1;
}

// time O(log n)
// space O(1)
function binarySearch(array: number[], value: number) {
    let start = 0;
    let end = array.length - 1;

    let mid: number;

    while (start <= end) {
        mid = Math.floor((start + end) / 2);

        if (array[mid] === value) {
            return mid;
        }
        if (value < array[mid]) {
            end = mid - 1;
        } else {
            start = mid + 1;
        }
    }

    return -1;
}

console.log(bubbleSort(generateArray()));
console.log(insertionSort(generateArray()));
console.log(selectionSort(generateArray()));
console.log(mergeSort(generateArray()));
console.log(quickSort(generateArray()));

const arr1 = generateArray();
const arr2 = quickSort(generateArray());

const elementInArr1 = arr1[Math.floor(Math.random() * 20)];
const elementInArr2 = arr2[Math.floor(Math.random() * 20)];

console.log(`
linear: ${elementInArr1} at index ${linearSearch(arr1, elementInArr1)}
array: ${arr1}
`);

console.log(`
binary: ${elementInArr2} at index ${binarySearch(arr2, elementInArr2)}
array: ${arr2}
`);