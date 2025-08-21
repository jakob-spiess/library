const myLibrary = [];

function Book(title, author, pages, read, id) {
    if(!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;

    this.info = function() {
        return this.title + " by " + this.author + ", " + this.pages + " pages, " + this.read;
    }
}

function addBookToLibrary(title, author, pages, read) {
    myLibrary.push(new Book(title, author, pages, read, crypto.randomUUID()));
}

function displayBooks() {
    const display = document.querySelector('.book-display');

    for (const book of myLibrary) {
        const card = document.createElement('div');
        card.classList.add('.card'); //style .card class in the CSS
        card.textContent = book.info();
        card.style.color = 'red';

        display.appendChild(card);
    }
}

//Add a couple books to test the displayBooks() function
addBookToLibrary('harry poter', 'jk rowling', '200', 'read');
addBookToLibrary('lord of  the rings', 'jrr tolkien', '500', 'read');
addBookToLibrary('Quantum Thief', 'namu jami', '265', 'unread');
addBookToLibrary('Bible', 'God', '1000', 'unread');

displayBooks();