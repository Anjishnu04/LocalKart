// ===== GLOBAL VARIABLES =====
let users = {};
let products = [
    {
        id: 1,
        name: "Darjeeling Tea Collection",
        seller: "Demo Seller",
        sellerId: "demo",
        location: "Darjeeling",
        category: "food",
        icon: "☕",
        image: "",
        story: "Premium organic tea from high-altitude estates, hand-picked and traditionally processed.",
        phone: "8927378557",
        price: "500", // 🆕 Price
        status: "active",
        views: 0
    },
    {
        id: 2,
        name: "Handwoven Shawls",
        seller: "Demo Seller",
        sellerId: "demo",
        location: "Kalimpong",
        category: "crafts",
        icon: "🧣",
        image: "",
        story: "Beautiful traditional shawls woven by local artisans using age-old techniques.",
        phone: "8583008513",
        price: "1200", // 🆕 Price
        status: "active",
        views: 0
    },
    {
        id: 3,
        name: "Organic Honey",
        seller: "Nature's Gift",
        sellerId: "naturesgift",
        location: "Sundarbans",
        category: "food",
        icon: "🍯",
        image: "",
        story: "Pure organic honey collected from the untouched forests by local beekeepers.",
        phone: "8583008513",
        price: "800", // 🆕 Price
        status: "active",
        views: 0
    },
    {
        id: 4,
        name: "Handmade Pottery",
        seller: "Clay Creations",
        sellerId: "claycreations",
        location: "Kolkata",
        category: "crafts",
        icon: "🏺",
        image: "",
        story: "Unique handcrafted pottery items made with traditional techniques and natural clay.",
        phone: "8583008513",
        price: "1500", // 🆕 Price
        status: "active",
        views: 0
    },
    {
        id: 5,
        name: "Woolen Socks",
        seller: "Alpine Threads",
        sellerId: "alpinet",
        location: "Gangtok",
        category: "clothing",
        icon: "🧦",
        image: "",
        story: "Warm, cozy woolen socks knitted by local artisans perfect for cold climates.",
        phone: "8583008513",
        price: "300", // 🆕 Price
        status: "active",
        views: 0
    },
    {
        id: 6,
        name: "Handmade Jute Bags",
        seller: "Eco Crafts",
        sellerId: "ecocrafts",
        location: "Siliguri",
        category: "crafts",
        icon: "👜",
        image: "",
        story: "Durable and eco-friendly jute bags handcrafted by local artisans in Siliguri.",
        phone: "8583008513",
        price: "600", // 🆕 Price
        status: "active",
        views: 0
    }
];

let currentUser = null;
let currentFilter = 'all';
let currentLocation = '';
let searchQuery = '';
let editingProductId = null;

// ===== PHONE FORMAT HELPER =====
function formatPhoneNumber(number) {
    number = number.replace(/\D/g, ''); // Remove non-digit chars
    if(number.startsWith('91') && number.length === 12) return '+' + number;
    if(number.length === 10) return '+91' + number;
    return number; // fallback, leave as-is
}

// ===== INITIALIZATION =====
function init() {
    loadUsers();
    loadProducts();
    checkLoginStatus();
    renderProducts();
    setupEventListeners();
}

// ===== LOCAL STORAGE =====
function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}
function loadUsers() {
    const stored = localStorage.getItem('users');
    if (stored) users = JSON.parse(stored);
}
function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}
function loadProducts() {
    const stored = localStorage.getItem('products');
    if (stored) products = JSON.parse(stored);

    // Ensure all phone numbers have +91
    products = products.map(p => {
        return { ...p, phone: formatPhoneNumber(p.phone) };
    });
}

// ===== LOGIN STATUS =====
function checkLoginStatus() {
    const storedUser = sessionStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        showUserNav();
    } else hideUserNav();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.category;
            renderProducts();
        });
    });

    const locationFilter = document.getElementById('locationFilter');
    if (locationFilter) {
        locationFilter.addEventListener('change', function () {
            currentLocation = this.value;
            renderProducts();
        });
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            searchQuery = this.value.toLowerCase();
            renderProducts();
        });
    }
}

// ===== MODALS =====
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    if (modalId === 'addProductModal') resetProductForm();
}
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        if (event.target.querySelector('form')) resetProductForm();
    }
};

// ===== AUTH =====
function register(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const business = document.getElementById('registerBusiness').value;
    const email = document.getElementById('registerEmail').value;
    const phone = formatPhoneNumber(document.getElementById('registerPhone').value);
    const location = document.getElementById('registerLocation').value;
    const password = document.getElementById('registerPassword').value;

    if (users[email]) return alert('Email already registered!');

    users[email] = { name, business, email, phone, location, password };
    saveUsers();
    alert('Registration successful! Please login.');
    closeModal('registerModal');
    openModal('loginModal');
}

function login(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const user = users[email];
    if (!user || user.password !== password) return alert('Invalid email or password!');
    currentUser = user;
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    closeModal('loginModal');
    showUserNav();
    showDashboard();
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    hideUserNav();
    showHome();
}

// ===== NAVIGATION =====
function showUserNav() {
    document.getElementById('navButtons').style.display = 'none';
    document.getElementById('userNav').style.display = 'flex';
    document.getElementById('userName').innerText = currentUser.name;
}
function hideUserNav() {
    document.getElementById('navButtons').style.display = 'flex';
    document.getElementById('userNav').style.display = 'none';
}

// ===== PAGE SWITCH =====
function showHome() {
    document.getElementById('homePage').style.display = 'block';
    document.getElementById('dashboardPage').style.display = 'none';
}
function showDashboard() {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('dashboardPage').style.display = 'block';
    renderDashboard();
}

// ===== PRODUCT FORM =====
function resetProductForm() {
    document.getElementById('productModalTitle').innerText = 'Add New Product';
    document.getElementById('editProductId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productLocation').value = '';
    document.getElementById('productStory').value = '';
    document.getElementById('productImage').value = '';
    document.getElementById('productPhone').value = '';
    document.getElementById('productPrice').value = ''; // 🆕 Reset price
    const preview = document.getElementById('imagePreview');
    preview.src = '';
    preview.style.display = 'none';
    editingProductId = null;
}

// ===== IMAGE PREVIEW =====
function previewImage(event) {
    const preview = document.getElementById('imagePreview');
    preview.src = URL.createObjectURL(event.target.files[0]);
    preview.style.display = 'block';
}

// ===== ADD / EDIT PRODUCT =====
function saveProduct(e) {
    e.preventDefault();
    if (!currentUser) return alert('Please login to add products.');

    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const location = document.getElementById('productLocation').value;
    const story = document.getElementById('productStory').value;
    const price = document.getElementById('productPrice').value; // 🆕 Price
    let phoneInput = document.getElementById('productPhone').value || currentUser.phone;
    const phone = formatPhoneNumber(phoneInput);
    const imageInput = document.getElementById('productImage');
    let image = '';
    if (imageInput.files[0]) image = URL.createObjectURL(imageInput.files[0]);

    if (editingProductId) {
        const prod = products.find(p => p.id === editingProductId);
        prod.name = name;
        prod.category = category;
        prod.location = location;
        prod.story = story;
        prod.phone = phone;
        prod.price = price; // 🆕 Update price
        if (image) prod.image = image;
        alert('Product updated successfully!');
    } else {
        const newProduct = {
            id: Date.now(),
            name,
            seller: currentUser.name,
            sellerId: currentUser.email,
            category,
            location,
            story,
            price, // 🆕 Add price
            image,
            icon: '🛒',
            phone,
            status: 'active',
            views: 0
        };
        products.push(newProduct);
        alert('Product added successfully!');
    }

    saveProducts();
    closeModal('addProductModal');
    renderDashboard();
    renderProducts();
}

// ===== RENDER PRODUCTS ON HOME =====
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = products.filter(p => {
        const matchC = currentFilter === 'all' || p.category === currentFilter;
        const matchL = !currentLocation || p.location === currentLocation;
        const matchS = !searchQuery || p.name.toLowerCase().includes(searchQuery);
        return matchC && matchL && matchS;
    });

    if (!filtered.length) return grid.innerHTML = `<div class="no-results">No products found.</div>`;

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <div class="product-image" style="background-image: url('${p.image || ''}');">${!p.image ? p.icon : ''}</div>
            <div class="product-info">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-story">${p.story}</p>
                <span class="product-location">📍 ${p.location}</span>
                <p class="product-phone">📞 ${p.phone}</p>
                <p class="product-price">💰 ₹${p.price}</p> <!-- 🆕 Show price -->
                <button class="contact-btn" onclick="contactSeller('${p.phone}')">Contact Seller</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// ===== CONTACT SELLER =====
function contactSeller(phone) {
    const formatted = formatPhoneNumber(phone);
    window.open(`https://wa.me/${formatted.replace(/\D/g,'')}`, '_blank');
}

// ===== DASHBOARD =====
function renderDashboard() {
    const tableBody = document.getElementById('productTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const userProducts = products.filter(p => p.sellerId === currentUser.email);
    document.getElementById('totalProducts').innerText = userProducts.length;
    document.getElementById('activeProducts').innerText = userProducts.filter(p => p.status === 'active').length;
    document.getElementById('totalViews').innerText = userProducts.reduce((sum, p) => sum + (p.views || 0), 0);

    userProducts.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><div style="width:50px;height:50px;background:#f0f0f0;border-radius:8px;overflow:hidden;">
                ${p.image ? `<img src="${p.image}" style="width:100%;height:100%;object-fit:cover;">` : p.icon}
            </div></td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${p.location}</td>
            <td>${p.phone}</td>
            <td>₹${p.price}</td> <!-- 🆕 Show price -->
            <td>${p.status}</td>
            <td class="action-btns">
                <button class="edit-btn" onclick="editProduct(${p.id})">Edit</button>
                <button class="delete-btn" onclick="deleteProduct(${p.id})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function editProduct(id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    editingProductId = id;
    document.getElementById('productModalTitle').innerText = 'Edit Product';
    document.getElementById('productName').value = prod.name;
    document.getElementById('productCategory').value = prod.category;
    document.getElementById('productLocation').value = prod.location;
    document.getElementById('productStory').value = prod.story;
    document.getElementById('productPhone').value = prod.phone;
    document.getElementById('productPrice').value = prod.price; // 🆕 Load price
    if (prod.image) {
        const preview = document.getElementById('imagePreview');
        preview.src = prod.image;
        preview.style.display = 'block';
    }
    openModal('addProductModal');
}

function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    products = products.filter(p => p.id !== id);
    saveProducts();
    renderDashboard();
    renderProducts();
}

// ===== INIT =====
init();

