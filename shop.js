
const products = [
    { id: 1, name: "Su Geçirmez Siyah Mont", price: 1800, category: "mont", image: "https://images.unsplash.com/photo-1551488852-0801464c9207?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", description: "Yağmurlu havalar için ideal." },
    { id: 2, name: "Kaşe Uzun Kaban", price: 2500, category: "kaban", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", description: "Kışlık yün kaban." },
    { id: 3, name: "Basic Beyaz Tişört", price: 350, category: "tisort", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", description: "%100 Pamuklu." },
    { id: 4, name: "Örgü Desenli Kazak", price: 850, category: "kazak", image: "https://images.unsplash.com/photo-1624835630664-9f886470081d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", description: "Sıcak tutan kazak." },
    { id: 5, name: "Kapüşonlu Gri Sweatshirt", price: 700, category: "sweatshirt", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", description: "Spor kesim sweatshirt." },
    { id: 6, name: "Mavi Jean Pantolon", price: 950, category: "pantolon", image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", description: "Slim fit kot." },
    { id: 7, name: "Keten Bej Pantolon", price: 1100, category: "pantolon", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60", description: "Yazlık keten pantolon." }
];


function displayProducts(list) {
    const container = document.getElementById('product-container');
    if (!container) return;

    container.innerHTML = ""; 

    if (list.length === 0) {
        container.innerHTML = "<h3 style='width:100%; text-align:center;'>Ürün bulunamadı.</h3>";
        return;
    }

    list.forEach(product => {
        const card = `
            <div class="product-card" style="border: 1px solid #ddd; border-radius: 10px; padding: 15px; width: 250px; text-align: center; box-shadow: 0 2px 5px rgba(0,0,0,0.1); background: #fff; transition: transform 0.2s;">
                
                <div onclick="goToDetail(${product.id})" style="cursor: pointer;">
                    <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px;">
                    <h3 style="font-size: 18px; margin: 10px 0; color: #333;">${product.name}</h3>
                </div>

                <p style="font-size: 14px; color: #777;">${product.description}</p>
                <div style="font-size: 20px; font-weight: bold; color: #2c3e50; margin: 10px 0;">${product.price} TL</div>
                
                <button onclick="addToCart(${product.id})" style="background-color: #ff6b6b; color: white; border: none; padding: 10px; border-radius: 5px; cursor: pointer; width: 100%; margin-top: 5px;">
                    Sepete Ekle
                </button>
            </div>
        `;
        container.innerHTML += card;
    });
}

function goToDetail(id) {
    window.location.href = `product-detail.html?id=${id}`;
}


function filterLogic() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceSort = document.getElementById('priceSort');

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const sortValue = priceSort.value;

    let filtered = products.filter(product => {
        const nameMatch = product.name.toLowerCase().includes(searchText);
        const catMatch = (selectedCategory === 'all') || (product.category === selectedCategory);
        return nameMatch && catMatch;
    });

    if (sortValue === 'low') filtered.sort((a, b) => a.price - b.price);
    else if (sortValue === 'high') filtered.sort((a, b) => b.price - a.price);

    displayProducts(filtered);
}


document.addEventListener("DOMContentLoaded", () => {
    displayProducts(products);
    

    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceSort = document.getElementById('priceSort');

    if(searchInput) searchInput.addEventListener('input', filterLogic);
    if(categoryFilter) categoryFilter.addEventListener('change', filterLogic);
    if(priceSort) priceSort.addEventListener('change', filterLogic);

   
    updateCartCount();
});

function addToCart(id) {
    const product = products.find(p => p.id === id);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === id);
    if(existing) existing.quantity++;
    else cart.push({...product, quantity:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    
    updateCartCount();
    alert("Sepete eklendi!");
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countSpan = document.getElementById('cart-count');
    if(countSpan) countSpan.innerText = cart.reduce((a, b) => a + b.quantity, 0);
}