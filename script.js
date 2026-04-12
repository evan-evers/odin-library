const myLibrary = [];

function Book(title, author, pages, isRead) {
    if(!new.target) {
        throw Error("Use the 'new' operator.");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
    this.info = function() {
        return `${title} by ${author}, ${pages} pages, ` + (isRead ? "has been read" : "has not been read");
    }
    this.setAsRead = function() {
        isRead = true;
    }
}

function addBookToLibrary(title, author, pages, isRead) {
    let newBook = new Book(title, author, pages, isRead);

    myLibrary.push(newBook);
}

function displayLibrary()
{
    const shelf = document.querySelector("#shelf");
    shelf.innerHTML = "";

    for(const book of myLibrary)
    {
        const div = document.createElement("div");
        div.style.display = "flex";

        const p = document.createElement("p");
        p.textContent = book.info();
        div.appendChild(p);

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.setAttribute("data-id", book.id);
        removeBtn.addEventListener("click", (e) => {
            const elementIndex = myLibrary.findIndex((element) =>
                element.id === removeBtn.dataset.id
            );
            myLibrary.splice(elementIndex, 1);

            displayLibrary();
        });
        div.appendChild(removeBtn);

        const markReadBtn = document.createElement("button");
        markReadBtn.textContent = "Mark as Read";
        markReadBtn.setAttribute("data-id", book.id);
        markReadBtn.addEventListener("click", (e) => {
            const elementIndex = myLibrary.findIndex((element) =>
                element.id === markReadBtn.dataset.id
            );
            myLibrary[elementIndex].setAsRead();

            displayLibrary();
        });
        div.appendChild(markReadBtn);

        shelf.appendChild(div);
    }
}

function setupForm() {
    const dialog = document.querySelector("#add-book-dialog");
    const btn = document.querySelector("#add-book-button");
    btn.addEventListener("click", (event) => {
        const titleInput = document.querySelector("#title");
        const authorInput = document.querySelector("#author");
        const pagesInput = document.querySelector("#pages");
        const isReadInput = document.querySelector("#is-read");
        let title = titleInput.value;
        let author = authorInput.value;
        let pages = pagesInput.value;
        let isRead = isReadInput.checked;

        addBookToLibrary(title, author, pages, isRead);
        displayLibrary();
        event.preventDefault();
        dialog.close();
    });
}

addBookToLibrary("Joe's Nuts", "Darla McFarlain", 999, false);
addBookToLibrary("Noe's Juts", "Jakey Pork", 234, false);
addBookToLibrary("Soe's Junt", "Zunkey", 3457, false);
addBookToLibrary("Oes Uts", "Choss Rastain", 466, false);
addBookToLibrary("Glorp", "Bikeway Narrows", 2, true);

displayLibrary();
setupForm();