document.addEventListener("DOMContentLoaded", () => {
    const productList = document.getElementById("productList");
    const searchInput = document.getElementById("searchInput");
    const categorySelect = document.getElementById("categorySelect");
    const inStockCheckbox = document.getElementById("inStockCheckbox");
    const resetBtn = document.getElementById("resetBtn");

    let allProducts = []; // Backend'den çekilen ham veriyi burada saklıyoruz

    // 1. Asenkron Olarak Backend API'den Veri Çekme (Fetch)
    async function fetchProducts() {
        try {
            const response = await fetch('http://localhost:5000/api/products');
            allProducts = await response.json();
            displayProducts(allProducts); // Gelen veriyi arayüze bas
        } catch (error) {
            console.error("Veri çekilirken hata oluştu:", error);
            productList.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-danger text-center" role="alert">
                        Backend sunucusuna bağlanılamadı! Lütfen Node.js sunucunuzun (Port 5000) çalıştığından emin olun.
                    </div>
                </div>`;
        }
    }

    // 2. Ürünleri DOM'a Enjekte Etme Fonksiyonu
    function displayProducts(productsToDisplay) {
        productList.innerHTML = ""; // Listeyi sıfırla

        if (productsToDisplay.length === 0) {
            productList.innerHTML = `
                <div class="col-12 text-center mt-5">
                    <p class="text-muted fs-5">Aradığınız kriterlere uygun ürün bulunamadı.</p>
                </div>`;
            return;
        }

        productsToDisplay.forEach(product => {
            const productCard = `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card h-100 shadow-sm">
                        <div class="card-body text-center">
                            <h5 class="card-title product-name">${product.name}</h5>
                            <p class="card-text text-muted small">${product.description}</p>
                            <span class="badge ${product.inStock ? 'bg-success' : 'bg-danger'} mb-2">
                                ${product.inStock ? 'Stokta' : 'Tükendi'}
                            </span>
                            <h6 class="text-primary fw-bold">${product.price}</h6>
                            <button class="btn btn-outline-dark btn-sm mt-2" ${product.inStock ? '' : 'disabled'}>
                                İncele
                            </button>
                        </div>
                    </div>
                </div>
            `;
            productList.insertAdjacentHTML("beforeend", productCard);
        });
    }

    // 3. Çoklu Kombinasyon Filtreleme Fonksiyonu
    function filterProducts() {
        const searchText = searchInput.value.toLowerCase();
        const selectedCategory = categorySelect.value;
        const mustBeInStock = inStockCheckbox.checked;

        const filtered = allProducts.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchText);
            const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
            const matchesStock = !mustBeInStock || product.inStock;
            
            return matchesSearch && matchesCategory && matchesStock;
        });

        displayProducts(filtered);
    }

    // Event Listeners (Anlık filtreleme tetikleyicileri)
    searchInput.addEventListener("input", filterProducts);
    categorySelect.addEventListener("change", filterProducts);
    inStockCheckbox.addEventListener("change", filterProducts);

    // Filtre Temizleme Buton Aksiyonu
    resetBtn.addEventListener("click", () => {
        searchInput.value = "";
        categorySelect.value = "all";
        inStockCheckbox.checked = false;
        displayProducts(allProducts); // Orijinal listeyi geri yükle
    });

    // Uygulama Başlangıcı
    fetchProducts();
});