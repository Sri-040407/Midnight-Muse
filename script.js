<<<<<<< HEAD
const POSTS_KEY = "midnightMusePosts";
const COMMENTS_KEY = "midnightMuseComments";

const postsGrid = document.getElementById("postsGrid");
const featuredCount = document.getElementById("featuredCount");
const commentCount = document.getElementById("commentCount");

function generateId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }
    return `id-${Math.random().toString(36).slice(2)}-${Date.now()}`;
}
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const refreshBtn = document.getElementById("refreshBtn");
const categoryButtons = document.querySelectorAll(".category-pill");
const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("titleInput");
const categoryInput = document.getElementById("categoryInput");
const contentInput = document.getElementById("contentInput");
const clearBtn = document.getElementById("clearBtn");
const modalOverlay = document.getElementById("modalOverlay");
const postModal = document.getElementById("postModal");
const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");
const modalForm = document.getElementById("modalForm");
const modalHeading = document.getElementById("modalHeading");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalContent = document.getElementById("modalContent");
const openCreateBtn = document.getElementById("openCreateBtn");
const openCreateBtn2 = document.getElementById("openCreateBtn2");

let posts = [];
let comments = {};
let editPostId = null;
let activeCategory = "All";

const defaultPosts = [
    {
        id: generateId(),
        title: "Moonlit Design Patterns for elegant interfaces",
        author: "T. Sridevi",
        date: "June 05, 2026",
        category: "Design",
        content:
            "Explore subtle glassmorphism motions, refined spacing, and premium layout compositions that make a blog feel polished and immersive.",
    },
    {
        id: generateId(),
        title: "Building Delightful Experiences with local storage",
        author: "T. Sridevi",
        date: "June 04, 2026",
        category: "Technology",
        content: "Learn how to store drafts, comments, and post state locally so your blog stays interactive without requiring a backend.",
    },
    {
        id: generateId(),
        title: "Creative storytelling through modern UI",
        author: "T. Sridevi",
        date: "June 03, 2026",
        category: "Creativity",
        content: "Craft narratives that blend text, motion, and visual hierarchy for maximum impact across desktop and mobile readers.",
    },
];

function loadData() {
    const savedPosts = localStorage.getItem(POSTS_KEY);
    const savedComments = localStorage.getItem(COMMENTS_KEY);
    posts = savedPosts ? JSON.parse(savedPosts) : defaultPosts;
    comments = savedComments ? JSON.parse(savedComments) : {};
}

function saveData() {
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
}

function formatDate(date) {
    return new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "2-digit",
        year: "numeric",
    }).format(date);
}

function updateCounters() {
    featuredCount.textContent = posts.length;
    const totalComments = Object.values(comments).reduce((sum, items) => sum + items.length, 0);
    commentCount.textContent = totalComments;
}

function filterPosts() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    return posts.filter((post) => {
        const matchesCategory = activeCategory === "All" || post.category === activeCategory;
        const matchesSearch = [post.title, post.category, post.content].join(" ").toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
}

function clearActiveCategory() {
    categoryButtons.forEach((btn) => btn.classList.remove("active"));
    document.querySelector('[data-category="All"]').classList.add("active");
}

function renderPosts() {
    const visiblePosts = filterPosts();
    postsGrid.innerHTML = "";

    if (!visiblePosts.length) {
        postsGrid.innerHTML = '<div class="glass-card"><p>No posts match your search or filter yet.</p></div>';
        return;
    }

    visiblePosts.forEach((post) => {
        const card = document.createElement("article");
        card.className = "post-card";
        card.innerHTML = `
      <div>
        <p class="eyebrow">${post.category}</p>
        <h3>${post.title}</h3>
      </div>
      <div class="post-meta">
        <span>By ${post.author}</span>
        <span>${post.date}</span>
        <span>${post.category}</span>
      </div>
      <p class="post-body">${post.content.slice(0, 160)}${post.content.length > 160 ? "..." : ""}</p>
      <div class="post-actions">
        <button type="button" class="btn secondary-btn" data-action="read" data-id="${post.id}">Read More</button>
        <button type="button" class="btn subtle-btn" data-action="edit" data-id="${post.id}">Edit</button>
        <button type="button" class="btn subtle-btn" data-action="delete" data-id="${post.id}">Delete</button>
      </div>
      <div class="comment-section" id="comments-${post.id}">
        <div class="comment-header">
          <h4>${(comments[post.id] || []).length} comments</h4>
          <button type="button" class="btn subtle-btn" data-action="toggle-comments" data-id="${post.id}">Toggle</button>
        </div>
        <div class="comment-list" id="commentList-${post.id}"></div>
        <form class="comment-form" data-post-id="${post.id}">
          <input name="name" type="text" placeholder="Your name" required />
          <textarea name="message" rows="3" placeholder="Write a comment..." required></textarea>
          <button class="btn primary-btn" type="submit">Add Comment</button>
        </form>
      </div>
    `;

        postsGrid.appendChild(card);
        renderComments(post.id);
    });
}

function renderComments(postId) {
    const list = document.getElementById(`commentList-${postId}`);
    const postComments = comments[postId] || [];
    if (!list) return;
    list.innerHTML = postComments
        .map(
            (comment, index) => `
        <div class="comment-item" data-comment-index="${index}">
          <div class="comment-author">
            <span>${comment.name}</span>
            <button type="button" class="btn subtle-btn" data-action="delete-comment" data-id="${postId}" data-index="${index}">Delete</button>
          </div>
          <p class="comment-text">${comment.message}</p>
        </div>
      `,
        )
        .join("");
}

function openModal(post) {
    editPostId = post.id;
    modalHeading.textContent = "Edit Post";
    modalTitle.value = post.title;
    modalCategory.value = post.category;
    modalContent.value = post.content;
    modalForm.querySelector('[type="submit"]').textContent = "Save Changes";
    modalOverlay.classList.remove("hidden");
}

function openCreateModal() {
    editPostId = null;
    modalHeading.textContent = "Create Post";
    modalForm.reset();
    modalForm.querySelector('[type="submit"]').textContent = "Publish Post";
    modalOverlay.classList.remove("hidden");
}

function closeModalWindow() {
    modalOverlay.classList.add("hidden");
    editPostId = null;
}

function addPost(event) {
    event.preventDefault();
    const title = titleInput.value.trim();
    const category = categoryInput.value;
    const content = contentInput.value.trim();
    if (!title || !content) return;

    const newPost = {
        id: generateId(),
        title,
        author: "T. Sridevi",
        date: formatDate(new Date()),
        category,
        content,
    };

    posts.unshift(newPost);
    comments[newPost.id] = [];
    saveData();
    updateCounters();
    renderPosts();
    postForm.reset();
}

function handlePostAction(event) {
    const action = event.target.dataset.action;
    if (!action) return;

    const postId = event.target.dataset.id;
    const post = posts.find((item) => item.id === postId);

    if (action === "read") {
        const body = post.content;
        const excerpt = body.length > 380 ? `${body.slice(0, 380)}...` : body;
        alert(`${post.title}\n\n${excerpt}`);
    }

    if (action === "edit") {
        openModal(post);
    }

    if (action === "delete") {
        if (!confirm("Delete this post permanently?")) return;
        posts = posts.filter((item) => item.id !== postId);
        delete comments[postId];
        saveData();
        updateCounters();
        renderPosts();
    }

    if (action === "toggle-comments") {
        const section = document.getElementById(`comments-${postId}`);
        section.classList.toggle("collapsed");
    }
}

function handleComments(event) {
    const form = event.target.closest(".comment-form");
    if (!form) return;
    event.preventDefault();
    const postId = form.dataset.postId;
    const name = form.elements.name.value.trim();
    const message = form.elements.message.value.trim();
    if (!name || !message) return;

    const comment = { name, message };
    comments[postId] = comments[postId] ? [...comments[postId], comment] : [comment];
    saveData();
    renderComments(postId);
    form.reset();
    updateCounters();
}

function handleCommentDelete(event) {
    const action = event.target.dataset.action;
    if (action !== "delete-comment") return;
    const postId = event.target.dataset.id;
    const index = Number(event.target.dataset.index);
    comments[postId].splice(index, 1);
    saveData();
    renderComments(postId);
    updateCounters();
}

function handleModalSubmit(event) {
    event.preventDefault();
    const title = modalTitle.value.trim();
    const category = modalCategory.value;
    const content = modalContent.value.trim();
    if (!title || !content) return;

    if (editPostId) {
        const post = posts.find((item) => item.id === editPostId);
        if (!post) return;
        post.title = title;
        post.category = category;
        post.content = content;
        post.date = formatDate(new Date());
    } else {
        const newPost = {
            id: generateId(),
            title,
            author: "T. Sridevi",
            date: formatDate(new Date()),
            category,
            content,
        };
        posts.unshift(newPost);
        comments[newPost.id] = [];
    }

    saveData();
    closeModalWindow();
    renderPosts();
    updateCounters();
}

function setupEvents() {
    searchBtn.addEventListener("click", renderPosts);
    searchInput.addEventListener("input", renderPosts);
    refreshBtn.addEventListener("click", () => {
        activeCategory = "All";
        clearActiveCategory();
        searchInput.value = "";
        renderPosts();
    });

    categoryButtons.forEach((button) => {
        button.addEventListener("click", () => {
            categoryButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");
            activeCategory = button.dataset.category;
            renderPosts();
        });
    });

    postForm.addEventListener("submit", addPost);
    clearBtn.addEventListener("click", () => postForm.reset());

    postsGrid.addEventListener("click", handlePostAction);
    postsGrid.addEventListener("submit", handleComments);
    postsGrid.addEventListener("click", handleCommentDelete);

    openCreateBtn?.addEventListener("click", openCreateModal);
    openCreateBtn2?.addEventListener("click", openCreateModal);

    closeModal.addEventListener("click", closeModalWindow);
    cancelModal.addEventListener("click", closeModalWindow);
    modalOverlay.addEventListener("click", (event) => {
        if (event.target === modalOverlay) closeModalWindow();
    });
    modalForm.addEventListener("submit", handleModalSubmit);

    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");
    navToggle.addEventListener("click", () => navLinks.classList.toggle("show"));

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => navLinks.classList.remove("show"));
    });
}

function init() {
    loadData();
    updateCounters();
    renderPosts();
    setupEvents();
}

init();
=======
const products = [
    {
        id: 1,
        name: "Luna Velvet Dress",
        price: 128,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=700&q=80",
        category: "Fashion",
    },
    {
        id: 2,
        name: "Silk Blossom Scarf",
        price: 42,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1495121605193-b116b5b9c5d6?auto=format&fit=crop&w=700&q=80",
        category: "Accessories",
    },
    {
        id: 3,
        name: "Radiant Glow Serum",
        price: 38,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=80",
        category: "Beauty Products",
    },
    {
        id: 4,
        name: "Wildflower Candle Set",
        price: 54,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=700&q=80",
        category: "Home Decor",
    },
    {
        id: 5,
        name: "Pearl Drop Earrings",
        price: 64,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80",
        category: "Accessories",
    },
    {
        id: 6,
        name: "Dreamy Satin Pillow",
        price: 34,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
        category: "Home Decor",
    },
    {
        id: 7,
        name: "Petal Matte Lipstick",
        price: 22,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80",
        category: "Beauty Products",
    },
    {
        id: 8,
        name: "Lacey Couture Blouse",
        price: 98,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80",
        category: "Fashion",
    },
];

const cart = new Map();
const productsGrid = document.getElementById("productsGrid");
const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const drawerTotal = document.getElementById("drawerTotal");
const summaryItems = document.getElementById("summaryItems");
const summaryTotal = document.getElementById("summaryTotal");
const checkoutForm = document.getElementById("checkoutForm");
const orderSuccess = document.getElementById("orderSuccess");
const closeSuccess = document.getElementById("closeSuccess");

function formatCurrency(value) {
    return `$${value.toFixed(2)}`;
}

function renderProducts() {
    productsGrid.innerHTML = products
        .map(
            (product) => `
      <article class="product-card fade-in-up">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div>
          <h4>${product.name}</h4>
          <p class="price">${formatCurrency(product.price)}</p>
          <div class="rating">${renderRating(product.rating)} <span>${product.rating}</span></div>
        </div>
        <div class="card-actions">
          <button class="button secondary add-cart-btn" data-product-id="${product.id}">Add to Cart</button>
        </div>
      </article>
    `,
        )
        .join("");
}

function renderRating(rating) {
    const fullStars = Math.floor(rating);
    const stars = Array.from({ length: 5 }, (_, index) => (index < fullStars ? "★" : "☆")).join("");
    return `<span class="stars">${stars}</span>`;
}

function updateCartCount() {
    const totalItems = [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderCart() {
    cartItemsContainer.innerHTML = "";
    if (cart.size === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-note">Your cart is feeling light. Add something special.</p>`;
    } else {
        cart.forEach((item) => {
            const product = products.find((product) => product.id === item.id);
            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";
            cartItem.innerHTML = `
        <img src="${product.image}" alt="${product.name}" />
        <div class="cart-item-details">
          <h5>${product.name}</h5>
          <div class="cart-actions">
            <div class="quantity-control">
              <button class="quantity-btn" data-action="decrease" data-id="${item.id}">-</button>
              <span>${item.quantity}</span>
              <button class="quantity-btn" data-action="increase" data-id="${item.id}">+</button>
            </div>
            <button class="button secondary" data-action="remove" data-id="${item.id}">Remove</button>
          </div>
        </div>
      `;
            cartItemsContainer.appendChild(cartItem);
        });
    }
    updateDrawerTotal();
    renderOrderSummary();
}

function updateDrawerTotal() {
    const total = [...cart.values()].reduce((sum, item) => {
        const product = products.find((product) => product.id === item.id);
        return sum + product.price * item.quantity;
    }, 0);
    drawerTotal.textContent = formatCurrency(total);
}

function renderOrderSummary() {
    summaryItems.innerHTML = "";
    if (cart.size === 0) {
        summaryItems.innerHTML = `<p class="empty-note">Add items to see the order summary.</p>`;
        summaryTotal.textContent = "$0.00";
        return;
    }
    cart.forEach((item) => {
        const product = products.find((product) => product.id === item.id);
        const summaryItem = document.createElement("div");
        summaryItem.className = "summary-item";
        summaryItem.innerHTML = `
      <span>${item.quantity} × ${product.name}</span>
      <strong>${formatCurrency(product.price * item.quantity)}</strong>
    `;
        summaryItems.appendChild(summaryItem);
    });
    const total = [...cart.values()].reduce((sum, item) => {
        const product = products.find((product) => product.id === item.id);
        return sum + product.price * item.quantity;
    }, 0);
    summaryTotal.textContent = formatCurrency(total);
}

function addToCart(id) {
    const existingItem = cart.get(id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.set(id, { id, quantity: 1 });
    }
    updateCartCount();
    renderCart();
    openCart();
}

function changeQuantity(id, delta) {
    const item = cart.get(id);
    if (!item) return;
    item.quantity = Math.max(1, item.quantity + delta);
    if (item.quantity === 0) {
        cart.delete(id);
    }
    updateCartCount();
    renderCart();
}

function removeFromCart(id) {
    cart.delete(id);
    updateCartCount();
    renderCart();
}

function openCart() {
    cartDrawer.classList.add("open");
}

function closeCartDrawer() {
    cartDrawer.classList.remove("open");
}

function attachProductListeners() {
    productsGrid.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-product-id]");
        if (!button) return;
        const id = Number(button.dataset.productId);
        addToCart(id);
    });
}

function attachCartListeners() {
    cartItemsContainer.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        const id = Number(button.dataset.id);
        const action = button.dataset.action;
        if (action === "remove") removeFromCart(id);
        if (action === "increase") changeQuantity(id, 1);
        if (action === "decrease") changeQuantity(id, -1);
    });

    cartButton.addEventListener("click", openCart);
    closeCart.addEventListener("click", closeCartDrawer);
    cartDrawer.addEventListener("click", (event) => {
        if (event.target === cartDrawer) closeCartDrawer();
    });
}

function handleCheckoutSubmit(event) {
    event.preventDefault();
    const total = [...cart.values()].reduce((sum, item) => {
        const product = products.find((product) => product.id === item.id);
        return sum + product.price * item.quantity;
    }, 0);

    if (cart.size === 0) {
        alert("Add something to your cart before placing an order.");
        return;
    }

    orderSuccess.classList.remove("hidden");
    orderSuccess.classList.add("visible");
    cart.clear();
    updateCartCount();
    renderCart();
    checkoutForm.reset();
    summaryTotal.textContent = "$0.00";
}

function closeSuccessPopup() {
    orderSuccess.classList.add("hidden");
}

function setupScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 },
    );
    document.querySelectorAll(".fade-in-up").forEach((section) => observer.observe(section));
}

function init() {
    renderProducts();
    attachProductListeners();
    attachCartListeners();
    renderCart();
    setupScrollAnimations();
    checkoutForm.addEventListener("submit", handleCheckoutSubmit);
    closeSuccess.addEventListener("click", closeSuccessPopup);
    orderSuccess.addEventListener("click", (event) => {
        if (event.target === orderSuccess) closeSuccessPopup();
    });
}

init();
>>>>>>> origin/main
