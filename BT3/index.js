// Tạo mảng sinh viên
const students = [
    { id: 1, name: "Nguyễn A" },
    { id: 2, name: "Trần B" },
    { id: 3, name: "Lê C" }
];

// In lời chào bằng Template String
students.forEach(student => {
    console.log(`Xin chào ${student.name}! Mã số: ${student.id}`);
});
