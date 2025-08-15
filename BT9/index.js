function mergeSortedArrays(arr1, arr2) {
    return [...arr1, ...arr2].sort((a, b) => a - b);
}

// Test
console.log(mergeSortedArrays([1, 2, 3, 5, 9], [4, 6, 7, 8]));
// Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]
