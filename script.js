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

    this.readChange = function() {
        if (this.read === 'unread') {
            this.read = 'read';
        } else {
            this.read = 'unread';
        }
    }
}

function addBookToLibrary(title, author, pages, read) {
    myLibrary.push(new Book(title, author, pages, read, crypto.randomUUID()));
}

function displayBooks() {
    const display = document.querySelector('.book-display');
    display.innerHTML = '';

    for (const book of myLibrary) {
        const card = document.createElement('div');
        card.classList.add('.card'); //style .card class in the CSS => Looks like this isn't possible :(
        card.textContent = book.info();
        //card.style.color = 'red';

        const button = document.createElement('button');
        button.classList.add('remove-button');
        button.textContent = 'remove';
        button.setAttribute('data-index-number', book.id);
        card.appendChild(button);

        const readStatus = document.createElement('button');
        readStatus.classList.add('read-status');
        readStatus.textContent = 'read status';
        readStatus.setAttribute('data-index-number', book.id);
        card.appendChild(readStatus);

        display.appendChild(card);
    }
}

//Add a couple books to test the displayBooks() function

addBookToLibrary('harry poter', 'jk rowling', '200', 'read');
addBookToLibrary('lord of  the rings', 'jrr tolkien', '500', 'read');
addBookToLibrary('Quantum Thief', 'namu jami', '265', 'unread');
addBookToLibrary('Bible', 'God', '1000', 'unread');
displayBooks();


//For the form:
function openForm() {
  document.getElementById("myForm").style.display = "block";
}

function closeForm() {
  document.getElementById("myForm").style.display = "none";
}

//Even listener for form submit button:
document.getElementById('submit-button').addEventListener('click', function() {
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const read = document.getElementById('read').value;
    addBookToLibrary(title, author, pages, read);
    displayBooks();
});
document.querySelector('.book-display').addEventListener('click', (e) => {
  if (e.target.classList.contains('remove-button')) {
    const id = e.target.dataset.indexNumber;
    for (let i = 0; i < myLibrary.length; i++) {
        if (myLibrary[i].id === id) {
            myLibrary.splice(i, 1);
            break; // stop once found
        }
    }
    displayBooks();
  }
});

document.querySelector('.book-display').addEventListener('click', (e) => {
  if (e.target.classList.contains('read-status')) {
    const id = e.target.dataset.indexNumber;
    for (let i = 0; i < myLibrary.length; i++) {
        if (myLibrary[i].id === id) {
            myLibrary[i].readChange();
            break; // stop once found
        }
    }
    displayBooks();
  }
});