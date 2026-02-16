// ===== Book Database =====
const books = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        price: 12.99,
        rating: 4.5,
        reviews: 328,
        emoji: "📖",
        description: "A classic American novel set in the Jazz Age. Follow the mysterious millionaire Jay Gatsby and his obsessive love for Daisy Buchanan in this timeless tale of ambition, love, and the American Dream."
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "Fiction",
        price: 14.99,
        rating: 4.8,
        reviews: 512,
        emoji: "📕",
        description: "A gripping tale of racial injustice and childhood innocence in the American South. Through the eyes of Scout Finch, witness the moral growth and the triumph of human dignity."
    },
    {
        id: 3,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "Science",
        price: 18.99,
        rating: 4.6,
        reviews: 856,
        emoji: "🧬",
        description: "A sweeping history of humankind from the Stone Age to the modern era. Explore how Homo sapiens came to dominate the world through cognition, agriculture, and imagination."
    },
    {
        id: 4,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "Science",
        price: 16.99,
        rating: 4.3,
        reviews: 645,
        emoji: "⏱️",
        description: "An accessible introduction to cosmology, black holes, and the nature of time itself. Perfect for anyone curious about the universe and our place in it."
    },
    {
        id: 5,
        title: "The Selfish Gene",
        author: "Richard Dawkins",
        category: "Science",
        price: 15.99,
        rating: 4.4,
        reviews: 723,
        emoji: "🧬",
        description: "A revolutionary look at evolution from the gene's perspective. Understand how genes drive behavior and shape the living world in this influential scientific work."
    },
    {
        id: 6,
        title: "1984",
        author: "George Orwell",
        category: "Fiction",
        price: 13.99,
        rating: 4.7,
        reviews: 1205,
        emoji: "👁️",
        description: "A dystopian masterpiece depicting a totalitarian regime. An unsettling and thought-provoking novel that remains remarkably relevant to modern times."
    },
    {
        id: 7,
        title: "The Book of Awakening",
        author: "Mark Nepo",
        category: "Self-help",
        price: 17.99,
        rating: 4.5,
        reviews: 432,
        emoji: "🌅",
        description: "A 365-day meditation guide for personal growth and spiritual awakening. Each day offers wisdom to help you live more fully and authentically."
    },
    {
        id: 8,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self-help",
        price: 19.99,
        rating: 4.8,
        reviews: 2341,
        emoji: "⚛️",
        description: "Transform your life through small, incremental changes. Learn the science of habit formation and practical strategies for building better habits."
    },
    {
        id: 9,
        title: "The Power of Now",
        author: "Eckhart Tolle",
        category: "Self-help",
        price: 16.99,
        rating: 4.6,
        reviews: 1876,
        emoji: "⏰",
        description: "A guide to spiritual enlightenment and living in the present moment. Discover how to transcend ego and find inner peace in your daily life."
    },
    {
        id: 10,
        title: "Guns, Germs, and Steel",
        author: "Jared Diamond",
        category: "History",
        price: 20.99,
        rating: 4.5,
        reviews: 734,
        emoji: "🔫",
        description: "An exploration of how geography and environment shaped human civilizations. Understand why some societies thrived while others were left behind."
    },
    {
        id: 11,
        title: "The Code Breaker",
        author: "Walter Isaacson",
        category: "History",
        price: 19.99,
        rating: 4.4,
        reviews: 562,
        emoji: "🧬",
        description: "A biography of Jennifer Doudna, co-inventor of CRISPR gene editing. A fascinating story of scientific discovery that changed medicine forever."
    },
    {
        id: 12,
        title: "A People's History",
        author: "Howard Zinn",
        category: "History",
        price: 18.99,
        rating: 4.3,
        reviews: 487,
        emoji: "📚",
        description: "An alternative perspective on American history told from the viewpoint of ordinary people. Challenge conventional narratives and discover hidden stories."
    },
    {
        id: 13,
        title: "Educated",
        author: "Tara Westover",
        category: "Fiction",
        price: 17.99,
        rating: 4.7,
        reviews: 1543,
        emoji: "🎓",
        description: "A gripping memoir of a woman who leaves her survivalist family to pursue education. A powerful story of resilience, self-discovery, and the transformative power of learning."
    },
    {
        id: 14,
        title: "Mindfulness for Beginners",
        author: "Jon Kabat-Zinn",
        category: "Self-help",
        price: 14.99,
        rating: 4.5,
        reviews: 876,
        emoji: "🧘",
        description: "Learn the fundamentals of mindfulness meditation and stress reduction. Practical techniques to calm your mind and improve your overall well-being."
    },
    {
        id: 15,
        title: "The Grand Tour",
        author: "Voyager 1",
        category: "Science",
        price: 22.99,
        rating: 4.9,
        reviews: 243,
        emoji: "🚀",
        description: "Follow humanity's greatest space journey through stunning photographs and descriptions. Explore the solar system from the vantage point of Voyager 1."
    }
];

// ===== Cart Management =====
function getCart() {
    const cart = localStorage.getItem('bookstoreCart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('bookstoreCart', JSON.stringify(cart));
}

function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    let cart = getCart();
    const existingItem = cart.find(item => item.id === bookId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: book.id,
            title: book.title,
            price: book.price,
            quantity: 1
        });
    }

    saveCart(cart);
    updateCartCount();
    showNotification(`"${book.title}" added to cart!`);
}

function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
    });
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--success-color);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== Book Card Creation =====
function createBookCard(book) {
    return `
        <div class="book-card">
            <div class="book-cover">${book.emoji}</div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <span class="book-category">${book.category}</span>
                <div class="book-rating">
                    ${'⭐'.repeat(Math.floor(book.rating))} ${book.rating} (${book.reviews})
                </div>
                <p class="book-price">$${book.price.toFixed(2)}</p>
                <div class="book-actions">
                    <button class="btn-details" onclick="openBookModal(${book.id})">Preview</button>
                    <button class="btn-add-cart" onclick="addToCart(${book.id})">Add Cart</button>
                </div>
            </div>
        </div>
    `;
}

function attachBookCardListeners() {
    // Listeners are attached inline with onclick handlers
}

// ===== Modal Management =====
function openBookModal(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    document.getElementById('modal-cover').textContent = book.emoji;
    document.getElementById('modal-title').textContent = book.title;
    document.getElementById('modal-author').textContent = `by ${book.author}`;
    document.getElementById('modal-category').textContent = book.category;
    document.getElementById('modal-rating').textContent = `${'⭐'.repeat(Math.floor(book.rating))} ${book.rating}`;
    document.getElementById('modal-rating-count').textContent = `(${book.reviews} reviews)`;
    document.getElementById('modal-price').textContent = `$${book.price.toFixed(2)}`;
    document.getElementById('modal-description').textContent = book.description;
    document.getElementById('modal-add-btn').onclick = function() {
        addToCart(book.id);
        closeBookModal();
    };

    const modal = document.getElementById('book-modal');
    modal.classList.add('show');
}

function closeBookModal() {
    const modal = document.getElementById('book-modal');
    modal.classList.remove('show');
}

// ===== Modal Event Listeners =====
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('book-modal');
    
    if (modal) {
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeBookModal);
        }

        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeBookModal();
            }
        });
    }

    // Update cart count on page load
    updateCartCount();
});

// ===== Add CSS animations for notifications =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
