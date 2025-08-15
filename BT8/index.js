function insertArray(arr1, arr2, position) {
    if (position < 0 || position > arr1.length) {
        console.log("Vị trí không hợp lệ");
        return;
    }

    const result = [
        ...arr1.slice(0, position),
        ...arr2,
        ...arr1.slice(position)
    ];

    console.log(result);
}

// Test
insertArray([1, 2, 3, 7, 8], [4, 5, 6], 3);
// Output: [1, 2, 3, 4, 5, 6, 7, 8]

insertArray(['a', 'b', 'e', 'f'], ['c', 'd'], 2);
// Output: ['a', 'b', 'c', 'd', 'e', 'f']
