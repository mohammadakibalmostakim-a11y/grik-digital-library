// --- 1. Rotating Quotes Feature (Home Page) ---
const quotes = [
    "\"The only way to do great work is to love what you do.\" - Steve Jobs",
    "\"The more that you read, the more things you will know. The more that you learn, the more places you'll go.\" - Dr. Seuss",
    "\"A room without books is like a body without a soul.\" - Marcus Tullius Cicero",
    "\"Knowledge is power.\" - Sir Francis Bacon"
];

let quoteIndex = 0;
const quoteDisplay = document.getElementById("quote-display");

function changeQuote() {
    if (quoteDisplay) {
        quoteDisplay.textContent = quotes[quoteIndex];
        quoteIndex = (quoteIndex + 1) % quotes.length;
    }
}

if (quoteDisplay) {
    changeQuote(); // Load first quote immediately
    setInterval(changeQuote, 10000); // Change every 10 seconds
}

// --- 2. Dynamic Search & Book Rendering (Free Books Page) ---
const bookContainer = document.getElementById("book-container");
const searchInput = document.getElementById("search-bar");

const searchBtn = document.getElementById("search-btn");

if (bookContainer) {
    // Fetch data from our JSON file
    fetch('data/books.json')
        .then(response => response.json())
        .then(data => {
            displayBooks(data); // Display all books initially

            // Function to run the search
            function performSearch() {
                const searchTerm = searchInput.value.toLowerCase();
                const filteredBooks = data.filter(book => 
                    book.title.toLowerCase().includes(searchTerm) || 
                    book.author.toLowerCase().includes(searchTerm)
                );
                displayBooks(filteredBooks);
            }

            // Listen for Button Click OR Enter Key
            if (searchBtn && searchInput) {
                searchBtn.addEventListener('click', performSearch);
                searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') performSearch();
                });
            }
        })
        .catch(error => console.error("Error loading books:", error));
}
            // Listen for user typing in the search bar
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    const searchTerm = e.target.value.toLowerCase();
                    const filteredBooks = data.filter(book => 
                        book.title.toLowerCase().includes(searchTerm) || 
                        book.author.toLowerCase().includes(searchTerm)
                    );
                    displayBooks(filteredBooks);
                });
            }
        })
        .catch(error => console.error("Error loading books:", error));
}

// Function to generate the HTML cards
function displayBooks(books) {
    bookContainer.innerHTML = ""; // Clear current display
    
    if (books.length === 0) {
        bookContainer.innerHTML = "<h3 style='color: var(--text-muted);'>No books found</h3>";
        return;
    }

    books.forEach(book => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${book.title}</h3>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Author: ${book.author}</p>
            <a href="${book.link}" class="btn btn-primary" target="_blank">Read Online</a>
        `;
        bookContainer.appendChild(card);
    });
}