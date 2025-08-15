// Khai báo const
const a = 5;             // số nguyên
const arr = [1, 2, 3];   // mảng

// Thử thay đổi giá trị số nguyên
try {
    a = 10; // ❌ Lỗi
} catch (error) {
    console.log("Lỗi khi thay đổi 'a':", error.message);
}

// Thêm phần tử mới vào mảng
arr.push(4); // ✅ Không lỗi
console.log("Mảng sau khi thêm phần tử:", arr);
