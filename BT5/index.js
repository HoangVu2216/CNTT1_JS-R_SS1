const response = {
    data: {
        id: 1,
        title: "Destructuring in JavaScript",
        author: {
            name: "Dev",
            email: "Dev@gmail.com",
        },
    },
};

function extractData({ data }) {
    // Trích xuất title và author từ data
    const { title, author } = data;

    // Trích xuất name và email từ author
    const { name: authorName, email: authorEmail } = author;

    // In ra kết quả
    console.log("Title:", title);
    console.log("Author:", author);
    console.log("AuthorName:", authorName);
    console.log("AuthorEmail:", authorEmail);
}

// Gọi hàm
extractData(response);
