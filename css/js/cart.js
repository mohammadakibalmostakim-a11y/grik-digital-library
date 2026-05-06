// --- 1. Global Cart State Management ---
// Pull existing cart data from the browser, or start an empty array if there is none
let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

// Function to update the tiny number next to "Cart" in the navigation bar
function updateCartCount() {
    const countElements = document.querySelectorAll("#cart-count");
    countElements.forEach(el => el.textContent = cartItems.length);
}
// Run this immediately so the number is accurate on every page
updateCartCount();


// --- 2. Premium Books Rendering & Add To Cart Logic ---
const paidBookContainer = document.getElementById("paid-book-container");
const paidSearchBar = document.getElementById("paid-search-bar");

if (paidBookContainer) {
    // Fetch the paid books data
    fetch('data/paid-books.json')
        .then(response => response.json())
        .then(data => {
            displayPaidBooks(data);

            // Search logic (same as free books, applied to paid data)
         const paidSearchBtn = document.getElementById("paid-search-btn");

            function performPaidSearch() {
                const searchTerm = paidSearchBar.value.toLowerCase();
                const filteredBooks = data.filter(book => 
                    book.title.toLowerCase().includes(searchTerm) || 
                    book.author.toLowerCase().includes(searchTerm)
                );
                displayPaidBooks(filteredBooks);
            }

            if (paidSearchBtn && paidSearchBar) {
                paidSearchBtn.addEventListener('click', performPaidSearch);
                paidSearchBar.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') performPaidSearch();
                });
            }
function displayPaidBooks(books) {
    paidBookContainer.innerHTML = ""; // Clear container

    if (books.length === 0) {
        paidBookContainer.innerHTML = "<h3 style='color: var(--text-muted);'>No books found</h3>";
        return;
    }

    books.forEach(book => {
        const card = document.createElement("div");
        card.className = "card";
        
        // Build the inner HTML elements manually so we can attach events to the button
        const title = document.createElement("h3");
        title.textContent = book.title;
        
        const author = document.createElement("p");
        author.style.color = "var(--text-muted)";
        author.textContent = `Author: ${book.author}`;
        
        const price = document.createElement("h4");
        price.style.margin = "1rem 0";
        price.style.color = "var(--accent-color)";
        price.textContent = `$${book.price.toFixed(2)}`; // Formats to 2 decimal places
        
        // Replicating the logic from PDF: const addToCartButton = document.createElement("button");
        const addToCartButton = document.createElement("button");
        addToCartButton.className = "btn btn-primary";
        
        // CHECK FOR DUPLICATES: Is this book already in the array we pulled from localStorage?
        const isInCart = cartItems.some((item) => item.title === book.title);
        
        if (isInCart) {
            // Requirement Met: Disable button if already added
            addToCartButton.disabled = true;
            addToCartButton.textContent = "Added to Cart";
            addToCartButton.style.opacity = "0.5";
            addToCartButton.style.cursor = "not-allowed";
        } else {
            // If not in cart, set it up to be clickable
            addToCartButton.textContent = "Add to Cart";
            
            addToCartButton.addEventListener("click", function() {
                // Add book to the array
                cartItems.push(book);
                // Save the new array back into the browser's memory
                localStorage.setItem("cartItems", JSON.stringify(cartItems));
                
                // Update button state visually
                addToCartButton.disabled = true;
                addToCartButton.textContent = "Added to Cart";
                addToCartButton.style.opacity = "0.5";
                addToCartButton.style.cursor = "not-allowed";
                
                // Update the navbar counter
                updateCartCount();
                
                // Requirement Met: Alert the user
                alert("Successful. Click on CART from the menu and you will be redirected");
            });
        }

        // Assemble the card
        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(price);
        card.appendChild(addToCartButton);
        
        paidBookContainer.appendChild(card);
    });
}
// --- 3. Cart Page Logic & Checkout Simulation ---
const cartContainer = document.getElementById("cart-items-container");
const subtotalDisplay = document.getElementById("cart-subtotal");
const checkoutBtn = document.getElementById("checkout-btn");

if (cartContainer) {
    function renderCart() {
        cartContainer.innerHTML = "";
        let subtotal = 0;

        if (cartItems.length === 0) {
            cartContainer.innerHTML = "<p style='color: var(--text-muted);'>Your cart is empty.</p>";
            subtotalDisplay.textContent = "Subtotal: $0.00";
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = "0.5";
            return;
        }

        // Loop through items and build the cart list
        cartItems.forEach((item, index) => {
            subtotal += item.price;
            const itemDiv = document.createElement("div");
            
            // Inline styling for the cart rows
            itemDiv.style.display = "flex";
            itemDiv.style.justifyContent = "space-between";
            itemDiv.style.alignItems = "center";
            itemDiv.style.padding = "1rem 0";
            itemDiv.style.borderBottom = "1px solid var(--bg-dark)";

            itemDiv.innerHTML = `
                <div>
                    <h3 style="margin-bottom: 0.5rem;">${item.title}</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">By ${item.author}</p>
                </div>
                <div style="display: flex; align-items: center; gap: 1.5rem;">
                    <span style="font-weight: bold; font-size: 1.2rem;">$${item.price.toFixed(2)}</span>
                    <button onclick="removeItem(${index})" class="btn btn-outline" style="padding: 0.5rem 1rem;">Remove</button>
                </div>
            `;
            cartContainer.appendChild(itemDiv);
        });

        subtotalDisplay.textContent = `Subtotal: $${subtotal.toFixed(2)}`;
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = "1";
    }

    // Function to remove an item and save the updated list
    window.removeItem = function(index) {
        cartItems.splice(index, 1);
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
        updateCartCount();
        renderCart();
    };

    renderCart();

    // The Simulated Payment Process
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            checkoutBtn.textContent = "Processing Payment...";
            checkoutBtn.disabled = true;
            
            // Simulates a 2-second delay for the payment gateway
            setTimeout(() => {
                window.location.href = "thank-you.html";
            }, 2000); 
        });
    }
}