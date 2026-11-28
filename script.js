// Expanded Games Database (20+ Games)
        const gamesData = [
            { id: 1, title: "Cyberpunk 2077", category: "Action", price: 59.99, oldPrice: 79.99, rating: 4.8, img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80", desc: "An open-world, action-adventure RPG set in the megalopolis of Night City.", featured: true, latest: true },
            { id: 2, title: "Forza Horizon 5", category: "Racing", price: 49.99, oldPrice: 69.99, rating: 4.9, img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80", desc: "Explore vibrant open-world landscapes of Mexico with hundreds of world-class cars.", featured: true, latest: false },
            { id: 3, title: "Elden Ring", category: "Adventure", price: 69.99, oldPrice: 89.99, rating: 5.0, img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80", desc: "Brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.", featured: true, latest: true },
            { id: 4, title: "EA Sports FC 26", category: "Sports", price: 59.99, oldPrice: 69.99, rating: 4.3, img: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80", desc: "The most realistic football simulation experience featuring updated squads and leagues.", featured: false, latest: true },
            { id: 5, title: "Grand Theft Auto V", category: "Action", price: 29.99, oldPrice: 49.99, rating: 4.7, img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80", desc: "Pull off a series of dangerous heists in the massive open world of Los Santos.", featured: true, latest: false },
            { id: 6, title: "Spider-Man Remastered", category: "Adventure", price: 49.99, oldPrice: 59.99, rating: 4.8, img: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80", desc: "Worlds of Peter Parker and Spider-Man collide in an original action-packed story.", featured: false, latest: true },
            { id: 7, title: "God of War Ragnarök", category: "Action", price: 69.99, oldPrice: 79.99, rating: 4.9, img: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=600&q=80", desc: "Embark on an epic and heartfelt journey as Kratos and Atreus struggle with holding on and letting go.", featured: true, latest: true },
            { id: 8, title: "Red Dead Redemption 2", category: "Adventure", price: 39.99, oldPrice: 59.99, rating: 4.9, img: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=600&q=80", desc: "An epic tale of life in America's unforgiving heartland at the dawn of the modern age.", featured: true, latest: false },
            { id: 9, title: "Need for Speed Unbound", category: "Racing", price: 39.99, oldPrice: 69.99, rating: 4.2, img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80", desc: "Race against time, outsmart the cops, and take on weekly qualifiers to reach The Grand.", featured: false, latest: true },
            { id: 10, title: "NBA 2K26", category: "Sports", price: 59.99, oldPrice: 69.99, rating: 4.1, img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80", desc: "Experience authentic basketball culture and compete with top NBA teams and players.", featured: false, latest: true },
            { id: 11, title: "The Witcher 3: Wild Hunt", category: "RPG", price: 24.99, oldPrice: 39.99, rating: 4.9, img: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80", desc: "You are Geralt of Rivia, mercenary monster slayer tasked with finding a child of prophecy.", featured: false, latest: false },
            { id: 12, title: "Resident Evil 4 Remake", category: "Action", price: 49.99, oldPrice: 59.99, rating: 4.8, img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80", desc: "Survival is just the beginning in this reimagining of Capcom's classic horror masterpiece.", featured: false, latest: true },
            { id: 13, title: "Horizon Forbidden West", category: "Adventure", price: 49.99, oldPrice: 69.99, rating: 4.7, img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80", desc: "Join Aloy as she braves the Forbidden West, a majestic but dangerous frontier.", featured: false, latest: false },
            { id: 14, title: "F1 25", category: "Racing", price: 49.99, oldPrice: 69.99, rating: 4.4, img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80", desc: "Enter the new era of Formula 1 with official teams, drivers, and circuits.", featured: false, latest: true },
            { id: 15, title: "Madden NFL 26", category: "Sports", price: 59.99, oldPrice: 69.99, rating: 4.0, img: "https://images.unsplash.com/photo-1566958769312-82771f4f224e?auto=format&fit=crop&w=600&q=80", desc: "Call your shots with confidence in the latest iteration of NFL football simulation.", featured: false, latest: true },
            { id: 16, title: "Baldur's Gate 3", category: "RPG", price: 59.99, oldPrice: 69.99, rating: 5.0, img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80", desc: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal.", featured: true, latest: false },
            { id: 17, title: "Hogwarts Legacy", category: "RPG", price: 49.99, oldPrice: 59.99, rating: 4.6, img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80", desc: "Experience Hogwarts in the 1800s. Your character is a student who holds the key to an ancient secret.", featured: false, latest: false },
            { id: 18, title: "Street Fighter 6", category: "Action", price: 39.99, oldPrice: 59.99, rating: 4.7, img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80", desc: "Powered by Capcom's proprietary RE ENGINE, Street Fighter 6 spans across three distinct game modes.", featured: false, latest: true },
            { id: 19, title: "Dirt Rally 2.0", category: "Racing", price: 19.99, oldPrice: 39.99, rating: 4.5, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80", desc: "Pave your way through a selection of iconic rally locations across the globe.", featured: false, latest: false },
            { id: 20, title: "WWE 2K25", category: "Sports", price: 49.99, oldPrice: 69.99, rating: 4.2, img: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80", desc: "Step inside the squared circle with expanded rosters, immersive match types, and legends.", featured: false, latest: true }
        ];

        // Local Storage State Management
        let cart = JSON.parse(localStorage.getItem('nexus_cart')) || [];
        let wishlist = JSON.parse(localStorage.getItem('nexus_wishlist')) || [];
        let reviews = JSON.parse(localStorage.getItem('nexus_reviews')) || [
            { user: "AlexGamer", text: "Cyberpunk 2077 runs amazing after all updates! Highly recommended." },
            { user: "ProDriver99", text: "Forza Horizon 5 graphics and physics are unbelievable." }
        ];
        let currentUser = localStorage.getItem('nexus_user') || null;

        // Initialization
        window.onload = () => {
            renderFeatured();
            renderLatest();
            renderLibrary();
            renderWishlist();
            renderReviews();
            updateCartBadge();
            checkAuthUI();
        };

        // Navigation between the 6 Pages
        function switchPage(pageId) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            
            document.getElementById(`${pageId}-page`).classList.add('active');
            
            if(pageId === 'home') document.querySelector('.nav-links li:nth-child(1) a').classList.add('active');
            if(pageId === 'library') document.querySelector('.nav-links li:nth-child(2) a').classList.add('active');
            if(pageId === 'wishlist') document.querySelector('.nav-links li:nth-child(3) a').classList.add('active');
            if(pageId === 'community') document.querySelector('.nav-links li:nth-child(4) a').classList.add('active');

            window.scrollTo({ top: 0, behavior: 'smooth' });
            if(pageId === 'cart') renderCart();
            if(pageId === 'wishlist') renderWishlist();
            if(pageId === 'community') renderReviews();
        }

        // Render Home sections
        function renderFeatured() {
            const grid = document.getElementById('featuredGrid');
            const featured = gamesData.filter(g => g.featured);
            grid.innerHTML = featured.map(game => createGameCard(game)).join('');
        }

        function renderLatest() {
            const grid = document.getElementById('latestGrid');
            const latest = gamesData.filter(g => g.latest);
            grid.innerHTML = latest.map(game => createGameCard(game)).join('');
        }

        // Render Library with search, filter, sort
        function renderLibrary() {
            const grid = document.getElementById('libraryGrid');
            const searchVal = document.getElementById('searchInput').value.toLowerCase();
            const catVal = document.getElementById('categoryFilter').value;
            const sortVal = document.getElementById('sortSelect').value;

            let filtered = gamesData.filter(game => {
                const matchesSearch = game.title.toLowerCase().includes(searchVal);
                const matchesCat = (catVal === 'all' || game.category === catVal);
                return matchesSearch && matchesCat;
            });

            if(sortVal === 'low-price') filtered.sort((a,b) => a.price - b.price);
            if(sortVal === 'high-price') filtered.sort((a,b) => b.price - a.price);
            if(sortVal === 'rating') filtered.sort((a,b) => b.rating - a.rating);

            if(filtered.length === 0) {
                grid.innerHTML = `<div class="empty-state">No games match your search criteria.</div>`;
            } else {
                grid.innerHTML = filtered.map(game => createGameCard(game)).join('');
            }
        }

        function filterGames() {
            renderLibrary();
        }

        // Create Game Card HTML template
        function createGameCard(game) {
            const isWishlisted = wishlist.includes(game.id);
            return `
                <div class="game-card">
                    <div class="game-img-container" onclick="openGameDetails(${game.id})">
                        <img src="${game.img}" alt="${game.title}">
                        <span class="game-tag">${game.category}</span>
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${game.id})" title="Wishlist">
                            <i class="fa-solid fa-heart"></i>
                        </button>
                    </div>
                    <div class="game-content">
                        <h3 class="game-title" onclick="openGameDetails(${game.id})">${game.title}</h3>
                        <div class="game-footer">
                            <div class="price-box">
                                <span class="current-price">$${game.price.toFixed(2)}</span>
                                <span class="old-price">$${game.oldPrice.toFixed(2)}</span>
                            </div>
                            <button class="add-cart-btn" onclick="addToCart(${game.id})"><i class="fa-solid fa-cart-plus"></i></button>
                        </div>
                    </div>
                </div>
            `;
        }

        // Game Details Page View
        function openGameDetails(id) {
            const game = gamesData.find(g => g.id === id);
            if(!game) return;

            const isWishlisted = wishlist.includes(game.id);
            document.getElementById('gameDetailsContent').innerHTML = `
                <div class="details-container">
                    <img src="${game.img}" class="details-img" alt="${game.title}">
                    <div class="details-info">
                        <h2>${game.title}</h2>
                        <div class="details-meta">
                            <span><i class="fa-solid fa-tag"></i> ${game.category}</span>
                            <span><i class="fa-solid fa-star" style="color: #eab308;"></i> ${game.rating} / 5.0</span>
                        </div>
                        <p class="details-desc">${game.desc}</p>
                        <div class="details-price-row">
                            <span class="current-price" style="font-size: 28px;">$${game.price.toFixed(2)}</span>
                            <span class="old-price" style="font-size: 16px;">$${game.oldPrice.toFixed(2)}</span>
                        </div>
                        <div style="display: flex; gap: 15px;">
                            <button class="btn-primary" onclick="addToCart(${game.id})"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
                            <button class="icon-btn ${isWishlisted ? 'active' : ''}" style="width: 45px; height: 45px;" onclick="toggleWishlist(${game.id})"><i class="fa-solid fa-heart fa-lg"></i></button>
                        </div>
                    </div>
                </div>
            `;
            switchPage('details');
        }

        // Cart Management
        function addToCart(id) {
            const game = gamesData.find(g => g.id === id);
            const existing = cart.find(item => item.id === id);
            if(existing) {
                existing.quantity += 1;
            } else {
                cart.push({ ...game, quantity: 1 });
            }
            saveCart();
            showToast(`Added "${game.title}" to cart`);
        }

        function renderCart() {
            const list = document.getElementById('cartItemsList');
            if(cart.length === 0) {
                list.innerHTML = `<div class="empty-state">Your shopping cart is currently empty.</div>`;
                document.getElementById('cartSubtotal').textContent = `$0.00`;
                document.getElementById('cartTotal').textContent = `$0.00`;
                return;
            }

            let subtotal = 0;
            list.innerHTML = cart.map(item => {
                subtotal += item.price * item.quantity;
                return `
                    <div class="cart-item">
                        <img src="${item.img}" alt="${item.title}">
                        <div class="cart-item-details">
                            <div class="cart-item-title">${item.title}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        </div>
                        <div class="quantity-controls">
                            <button onclick="changeQty(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeQty(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-cart-item" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                `;
            }).join('');

            document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('cartTotal').textContent = `$${subtotal.toFixed(2)}`;
        }

        function changeQty(id, delta) {
            const item = cart.find(i => i.id === id);
            if(item) {
                item.quantity += delta;
                if(item.quantity <= 0) {
                    cart = cart.filter(i => i.id !== id);
                }
                saveCart();
                renderCart();
            }
        }

        function removeFromCart(id) {
            cart = cart.filter(i => i.id !== id);
            saveCart();
            renderCart();
            showToast("Item removed from cart");
        }

        function saveCart() {
            localStorage.setItem('nexus_cart', JSON.stringify(cart));
            updateCartBadge();
        }

        function updateCartBadge() {
            const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cartCount').textContent = totalCount;
        }

        function checkout() {
            if(cart.length === 0) return;
            showToast("Order placed successfully! Thank you for shopping.");
            cart = [];
            saveCart();
            renderCart();
        }

        // Wishlist Management
        function toggleWishlist(id) {
            const index = wishlist.indexOf(id);
            if(index > -1) {
                wishlist.splice(index, 1);
                showToast("Removed from wishlist");
            } else {
                wishlist.push(id);
                showToast("Added to wishlist");
            }
            localStorage.setItem('nexus_wishlist', JSON.stringify(wishlist));
            renderFeatured();
            renderLatest();
            renderLibrary();
            renderWishlist();
        }

        function renderWishlist() {
            const grid = document.getElementById('wishlistGrid');
            const wishGames = gamesData.filter(g => wishlist.includes(g.id));
            if(wishGames.length === 0) {
                grid.innerHTML = `<div class="empty-state">No games added to wishlist yet.</div>`;
            } else {
                grid.innerHTML = wishGames.map(game => createGameCard(game)).join('');
            }
        }

        // Community Reviews Page Logic
        function submitReview() {
            const text = document.getElementById('reviewInput').value.trim();
            if(!text) {
                showToast("Please write a review first");
                return;
            }
            const author = currentUser || "Guest Gamer";
            reviews.unshift({ user: author, text: text });
            localStorage.setItem('nexus_reviews', JSON.stringify(reviews));
            document.getElementById('reviewInput').value = '';
            renderReviews();
            showToast("Review posted successfully!");
        }

        function renderReviews() {
            const list = document.getElementById('reviewsList');
            list.innerHTML = reviews.map(rev => `
                <div class="review-card">
                    <div class="review-header"><i class="fa-solid fa-user-circle"></i> ${rev.user}</div>
                    <div class="review-body">${rev.text}</div>
                </div>
            `).join('');
        }

        // Authentication System
        function openAuthModal() {
            document.getElementById('authModal').classList.add('open');
        }

        function closeAuthModal() {
            document.getElementById('authModal').classList.remove('open');
        }

        function handleAuth() {
            const username = document.getElementById('usernameInput').value.trim();
            if(!username) {
                showToast("Please enter a username");
                return;
            }
            currentUser = username;
            localStorage.setItem('nexus_user', currentUser);
            checkAuthUI();
            closeAuthModal();
            showToast(`Welcome back, ${currentUser}!`);
        }

        function checkAuthUI() {
            const btn = document.getElementById('authBtn');
            if(currentUser) {
                btn.textContent = currentUser;
                btn.onclick = () => {
                    if(confirm("Do you want to sign out?")) {
                        localStorage.removeItem('nexus_user');
                        currentUser = null;
                        checkAuthUI();
                        showToast("Signed out successfully");
                    }
                };
            } else {
                btn.textContent = "Sign In";
                btn.onclick = openAuthModal;
            }
        }

        // Dark / Light Theme Toggle
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', () => {
            const html = document.documentElement;
            const currentTheme = html.getAttribute('data-theme');
            if(currentTheme === 'dark') {
                html.setAttribute('data-theme', 'light');
                themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;
            } else {
                html.setAttribute('data-theme', 'dark');
                themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i>`;
            }
        });

        // Toast Notifications
        function showToast(msg) {
            const toast = document.getElementById('toast');
            toast.textContent = msg;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
