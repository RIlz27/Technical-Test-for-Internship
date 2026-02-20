async function panggilProduk(kategori, idElemen) {
    const container = document.getElementById(idElemen);
    if (!container) return;

    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();

        const products = data
            .filter(item => item.category === kategori)
            .slice(0, 5);

        renderKeHTML(products, container);
    } catch (error) {
        console.error(kategori + "Gagal", error);
    }
}

async function panggilSisaProduk(idElemen) {
    const container = document.getElementById(idElemen);
    if (!container) return;

    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        const products = data
            .filter(item => item.category !== 'electronics' && item.category !== "women's clothing")
            .slice(0, 5);

        renderKeHTML(products, container);
    } catch (error) {}
}

function renderKeHTML(products, container) {
    container.innerHTML = '';
    products.forEach(item => {
        const card = `
                <div class="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition cursor-pointer flex flex-col h-full">
                    <div class="relative p-2 h-40">
                        <img src="${item.image}" alt="${item.title}" class="w-full h-full object-contain">
                        <span class="bg-gradient-to-r from-green-800 to-green-500 absolute bottom-2 left-3 text-white text-[10px] font-bold px-2 rounded">Promo Guncang 11</span>
                        <span class="absolute top-2 left-2 bg-red-100 text-red-600 text-[10px] font-bold px-1 rounded">28%</span>
                    </div>

                    <div class="p-3 flex flex-col flex-grow">
                        <h3 class="text-xs text-gray-800 line-clamp-2 mb-1 leading-relaxed">${item.title}</h3>
                        <p class="text-sm font-bold text-gray-900">Rp${(item.price * 15000).toLocaleString('id-ID')}</p>
                        
                        <div class="flex items-center gap-1 mt-1">
                            <span class="text-[10px] text-gray-400 line-through">Rp${(item.price * 20000).toLocaleString('id-ID')}</span>
                        </div>

                        <div class="flex items-center text-[10px] text-gray-500 mt-auto pt-2">
                            <i class="fa-solid fa-star text-yellow-400"></i>
                            <span class="ml-1">${item.rating.rate} | ${item.rating.count}+ terjual</span>
                        </div>

                        <div class="flex items-center gap-1 mt-1 text-[10px] text-gray-500 font-medium">
                            <i class="fa-solid fa-circle-check text-purple-700"></i>
                            <span>Kota Administrasi Jakarta Utara</span>
                        </div>
                    </div>
                </div>`;
        container.innerHTML += card;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    panggilProduk('electronics', 'product-electronics');
    panggilProduk("women's clothing", 'product-list-women');
    panggilSisaProduk('product-list-rest');
});