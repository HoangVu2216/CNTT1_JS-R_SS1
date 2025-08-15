function checkParity(value) {
    // Kiểm tra xem value có phải là số không
    if (typeof value !== "number" || isNaN(value)) {
        console.log(`${value} is not number`);
        return;
    }

    // Kiểm tra chẵn / lẻ
    if (value % 2 === 0) {
        console.log(`${value} is an even number`);
    } else {
        console.log(`${value} is odd`);
    }
}

// Test theo đề bài
checkParity('a');   // a is not number
checkParity(10);    // 10 is an even number
checkParity(7);     // 7 is odd
