// --- The Thank You Page Logic & Bug Fix ---
const purchasedContainer = document.getElementById("purchased-books");

// Fetch the purchased books data from local storage
const purchasedBooks = JSON.parse(localStorage.getItem("cartItems")) || [];

console.log("Retrieved Purchased Books from Local Storage:", purchasedBooks);

if (purchasedContainer) {
    if (purchasedBooks.length > 0) {
        purchasedBooks.forEach(book => {
            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
                <h3>${book.title}</h3>
                <p style="color: var(--text-muted); margin-bottom: 1.5rem;">By ${book.author}</p>
                <a href="${book.link}" target="_blank" class="btn btn-primary">Read Book</a>
            `;
            purchasedContainer.appendChild(card);
        });
    } else {
        purchasedContainer.innerHTML = "<p style='color: var(--text-muted);'>No books found. You may have already cleared your session.</p>";
    }
}

// BUG FIX: Securely remove the items AFTER rendering the page
// This mimics the code on page 16 of the PDF perfectly.
setTimeout(function () {
    localStorage.removeItem("cartItems");
    console.log("Cart items securely cleared after successful load.");
}, 5000);