// Vòng lặp với let
for (let i = 0; i <= 5; i++) {
    console.log("Trong vòng lặp, i =", i);
}

// Thử truy cập i ngoài vòng lặp
try {
    console.log("Ngoài vòng lặp, i =", i);
} catch (error) {
    console.log("Lỗi:", error.message);
}
