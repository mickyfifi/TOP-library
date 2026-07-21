let myLibrary = [];

function Book(title, author, pageCount) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }

    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pageCount = pageCount;
    this.isRead = false;

}

function addBookToLibrary(title, author, pageCount) {
    const book = new Book(title, author, pageCount);
    myLibrary.push(book);
    return book;
}

function addBookDisplay(book) {
    let row = document.createElement('tr');
    row.dataset.id = book.id;

    const tdTitle = document.createElement('td');
    tdTitle.textContent = book.title;

    const tdAuthor = document.createElement('td');
    tdAuthor.textContent = book.author;

    const tdPageCount = document.createElement('td');
    tdPageCount.textContent = book.pageCount;

    const tdIsRead = document.createElement('td');
    tdIsRead.textContent = book.isRead;

    const tdActions = document.createElement('td');
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';

    removeButton.addEventListener('click', (event) => {
        myLibrary = myLibrary.filter((book) => book.id != row.dataset.id);
        row.remove();
    });

    const readButton = document.createElement('button');
    readButton.textContent = 'Toggle Read';

    readButton.addEventListener('click', (event) => {
        let bookFound = myLibrary.find((book) => row.dataset.id == book.id );
        
        if (bookFound.isRead) {
            bookFound.isRead = false;
            tdIsRead.textContent = bookFound.isRead;
            return;
        }

        bookFound.isRead = true;
        tdIsRead.textContent = bookFound.isRead;

    });

    tdActions.appendChild(removeButton);
    tdActions.appendChild(readButton);

    row.appendChild(tdTitle);
    row.appendChild(tdAuthor);
    row.appendChild(tdPageCount);
    row.appendChild(tdIsRead);
    row.appendChild(tdActions);

    //adding to html
    const tbody = document.querySelector('tbody');

    tbody.appendChild(row);
}

function displayBooks(booksArray) {
    booksArray.forEach((book) => { addBookDisplay(book) });
}

addBookToLibrary('Harry Potter', 'J.K. Rowlings', 500);
addBookToLibrary('LOTR', 'Lotr author', 310);
displayBooks(myLibrary);

const formEntry = document.querySelector('#bookEntry');

const titleField = document.querySelector('#title');
const authorField = document.querySelector('#author');
const pageCountField = document.querySelector('#pageCount');

formEntry.addEventListener('submit', function(event) {
    
    event.preventDefault(); 

    titleField.setCustomValidity('');

    if (titleField.value.trim() === '') {
        titleField.setCustomValidity('The book title must be filled!');
        titleField.reportValidity();
        return;
    }

    const title = titleField.value;

    authorField.setCustomValidity('');

     if (authorField.value.trim() === '') {
        authorField.setCustomValidity('The author name must be filled!');
        authorField.reportValidity();
        return;
    }

    const author = authorField.value;

    pageCountField.setCustomValidity('');

     if (pageCountField.value.trim() === '') {
        pageCountField.setCustomValidity('The page count must be filled!');
        pageCountField.reportValidity();
        return;
    }

    if (isNaN(pageCountField.value)) {
        pageCountField.setCustomValidity('Page count must be a number!');
        pageCountField.reportValidity();
        return;
    }
    
    const pageCount = pageCountField.value;

    const book = addBookToLibrary(title, author, pageCount);
    
    addBookDisplay(book);

    formEntry.reset();
    
});

