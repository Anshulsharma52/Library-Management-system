const bookInput = document.getElementById("bookName");
const authorInput = document.getElementById("authorName");
const categoryInput = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("search");


// Add Book
addBtn.addEventListener("click", () => {
    if (bookInput.value.trim() === "" || authorInput.value.trim() === "") {
        alert("Enter book and author name!");
        return;
    }

    addRow(bookInput.value, authorInput.value, categoryInput.value);

    bookInput.value = "";
    authorInput.value = "";
});

// Function to add a row
function addRow(book, author, category) {
    const tr = document.createElement("tr");

    const tdBook = document.createElement("td");
    tdBook.textContent = book;

    const tdAuthor = document.createElement("td");
    tdAuthor.textContent = author;

    const tdCategory = document.createElement("td");
    tdCategory.textContent = category;

    const tdAction = document.createElement("td");

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editRow(tr);

    // Delete Button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => tr.remove();

    tdAction.appendChild(editBtn);
    tdAction.appendChild(delBtn);

    tr.appendChild(tdBook);
    tr.appendChild(tdAuthor);
    tr.appendChild(tdCategory);
    tr.appendChild(tdAction);

    tableBody.appendChild(tr);
}

// Edit Row
function editRow(row) {
    const tds = row.querySelectorAll("td");

    const book = tds[0];
    const author = tds[1];
    const category = tds[2];
    const action = tds[3];

    // Convert to input fields
    const bookInput = document.createElement("input");
    bookInput.value = book.textContent;

    const authorInput = document.createElement("input");
    authorInput.value = author.textContent;

    const categoryInput = document.createElement("select");
    ["Fiction", "Science", "History"].forEach(cat => {
        const opt = document.createElement("option");
        opt.textContent = cat;
        if (cat === category.textContent) opt.selected = true;
        categoryInput.appendChild(opt);
    });

    book.textContent = "";
    author.textContent = "";
    category.textContent = "";

    book.appendChild(bookInput);
    author.appendChild(authorInput);
    category.appendChild(categoryInput);

    // Change Edit → Save
    action.innerHTML = "";
    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";

    saveBtn.onclick = () => {
        book.textContent = bookInput.value;
        author.textContent = authorInput.value;
        category.textContent = categoryInput.value;

        // Restore Edit/Delete
        action.innerHTML = "";
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editRow(row);

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => row.remove();

        action.appendChild(editBtn);
        action.appendChild(delBtn);
    };

    action.appendChild(saveBtn);
}

// Live Search
searchInput.addEventListener("keyup", () => {
    const filter = searchInput.value.toLowerCase();
    const rows = tableBody.getElementsByTagName("tr");

    Array.from(rows).forEach(row => {
        const book = row.children[0].textContent.toLowerCase();
        row.style.display = book.includes(filter) ? "" : "none";
    });
});
