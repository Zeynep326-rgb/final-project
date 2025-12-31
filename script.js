// --- 1. ÜRÜN VERİTABANI ---
const products = [
    { id: 1, name: "Kışlık Kaşe Kaban", price: 2500, category: "mont", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Su Geçirmez Yağmurluk", price: 1200, category: "mont", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Balıkçı Yaka Kazak", price: 650, category: "kazak", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Basic Beyaz Tişört", price: 300, category: "tisort", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Slim Fit Kot Pantolon", price: 850, category: "pantolon", image: "https://images.unsplash.com/photo-1542272617-08f086302542?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Yünlü Atkı", price: 250, category: "aksesuar", image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" },
    { id: 7, name: "Deri Ceket", price: 3500, category: "mont", image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" },
    { id: 8, name: "Kapüşonlu Sweatshirt", price: 750, category: "kazak", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" }
];

// --- 2. HAVA DURUMU API AYARLARI ---
const apiKey = "34716f264c0928454ca585fc78d11f00"; 

// --- 3. SEPET FONKSİYONLARI ---
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countElement = document.getElementById('cart-count');
    if(countElement) countElement.innerText = cart.length;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(product.name + " sepete eklendi!");
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateCartCount();
}

// --- 4. SAYFAYA ÖZEL FONKSİYONLAR ---

// Mağaza (Shop) Sayfası İçin
function loadShopProducts(category = "all") {
    const container = document.getElementById('shop-products-container');
    if (!container) return;

    container.innerHTML = "";
    const filtered = category === "all" ? products : products.filter(p => p.category === category);

    filtered.forEach(product => {
        const card = `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <span class="price">${product.price} TL</span>
                    <button class="btn-primary" onclick="addToCart(${product.id})">Sepete Ekle</button>
                </div>
            </div>`;
        container.innerHTML += card;
    });
}

// Sepet (Cart) Sayfası İçin
function displayCartItems() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    container.innerHTML = "";
    let total = 0;

    cart.forEach((product, index) => {
        total += product.price;
        container.innerHTML += `
            <tr>
                <td>
                    <div class="cart-item-info">
                        <img src="${product.image}">
                        <span>${product.name}</span>
                    </div>
                </td>
                <td>${product.price} TL</td>
                <td><button onclick="removeFromCart(${index})" style="color:red; border:none; background:none; cursor:pointer;"><i class="fas fa-trash"></i> Sil</button></td>
            </tr>`;
    });

    const totalEl = document.getElementById('final-total');
    if(totalEl) totalEl.innerText = total + " TL";
}


async function getWeatherSuggestion() {
    const cityInput = document.getElementById('city-input');
    const resultDiv = document.getElementById('weather-result');
    
    if(!cityInput.value) { alert("Lütfen şehir girin"); return; }

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityInput.value}&appid=${apiKey}&units=metric&lang=tr`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod === 200) {
            let temp = Math.round(data.main.temp);
            let suggestion = temp < 15 ? "Hava soğuk, montlara bakmalısın! ❄️" : "Hava güzel, tişörtler harika gider! ☀️";
            
            resultDiv.innerHTML = `
                <h3>${data.name}: ${temp}°C, ${data.weather[0].description}</h3>
                <p>${suggestion}</p>
                <a href="shop.html" class="btn-primary" style="margin-top:10px; display:inline-block;">Alışverişe Başla</a>
            `;
        } else {
            resultDiv.innerHTML = "Şehir bulunamadı.";
        }
    } catch (error) {
        console.error(error);
        resultDiv.innerHTML = "Hata oluştu.";
    }
}


document.addEventListener("DOMContentLoaded", () => {
    updateCartCount(); 
    
    if(document.getElementById('shop-products-container')) {
        loadShopProducts(); 
        
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                loadShopProducts(e.target.dataset.category);
            });
        });
    }

    if(document.getElementById('cart-items-container')) {
        displayCartItems(); 
    }

    const weatherBtn = document.getElementById('get-weather-btn');
    if(weatherBtn) {
        weatherBtn.addEventListener('click', getWeatherSuggestion); 
    }
});