// Load shops automatically when page loads
if (document.getElementById("shopList")) {
    displayShops(coffeeShops);
}

function displayShops(shops) {
    const shopList = document.getElementById("shopList");
    shopList.innerHTML = "";

    shops.forEach(shop => {
        shopList.innerHTML += `
            <div class="card">
                <h3>${shop.name}</h3>
                <p>District: ${shop.district}</p>
                <p>Type: ${shop.type}</p>
            </div>
        `;
    });
}

function searchShops() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();

    const filtered = coffeeShops.filter(shop =>
        shop.name.toLowerCase().includes(keyword)
    );

    displayShops(filtered);
}
