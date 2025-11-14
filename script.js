let books = [];

function addBook() {
  const id = document.getElementById("bookId").value;
  const title = document.getElementById("bookTitle").value;
  const author = document.getElementById("bookAuthor").value;

  if (!id || !title || !author) {
    alert("Please fill all fields!");
    return;
  }

  const existing = books.find(b => b.id == id);
  if (existing) {
    alert("Book ID already exists!");
    return;
  }

  const newBook = { id, title, author, isIssued: false };
  books.push(newBook);
  clearForm();
  renderBooks();
}

function renderBooks() {
  const table = document.getElementById("bookTable");
  table.innerHTML = "";

  if (books.length === 0) {
    table.innerHTML = "<tr><td colspan='5'>No books available.</td></tr>";
    return;
  }

  books.forEach(book => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.id}</td>
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.isIssued ? "Issued" : "Available"}</td>
      <td>
        ${book.isIssued
          ? `<button class='return-btn' onclick='returnBook(${book.id})'>Return</button>`
          : `<button class='issue-btn' onclick='issueBook(${book.id})'>Issue</button>`}
      </td>
    `;
    table.appendChild(row);
  });
}

function issueBook(id) {
  const book = books.find(b => b.id == id);
  if (book && !book.isIssued) {
    book.isIssued = true;
    renderBooks();
  }
}

function returnBook(id) {
  const book = books.find(b => b.id == id);
  if (book && book.isIssued) {
    book.isIssued = false;
    renderBooks();
  }
}

function clearForm() {
  document.getElementById("bookId").value = "";
  document.getElementById("bookTitle").value = "";
  document.getElementById("bookAuthor").value = "";
}

renderBooks();
