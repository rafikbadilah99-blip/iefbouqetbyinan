// Array penampung item di keranjang
let cart = [];

// Fungsi menambahkan item ke keranjang
function addToCart(productName, price) {
    // Cek apakah item sudah ada di keranjang
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartUI();
}

// Fungsi menghapus item dari keranjang
function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCartUI();
}

// Fungsi memperbarui tampilan Antarmuka (UI) Keranjang
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartCount = document.getElementById('cart-count');
    const totalItems = document.getElementById('total-items');
    const totalPrice = document.getElementById('total-price');
    
    // Reset container item
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang Anda masih kosong.</p>';
        cartCount.innerText = '0';
        totalItems.innerText = '0';
        totalPrice.innerText = 'Rp 0';
        return;
    }
    
    let totalQty = 0;
    let totalCost = 0;
    
    cart.forEach(item => {
        totalQty += item.quantity;
        totalCost += (item.price * item.quantity);
        
        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <small>${item.quantity} x Rp ${item.price.toLocaleString('id-ID')}</small>
            </div>
            <button class="btn-remove" onclick="removeFromCart('${item.name}')">Hapus</button>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
    
    cartCount.innerText = totalQty;
    totalItems.innerText = totalQty;
    totalPrice.innerText = 'Rp ' + totalCost.toLocaleString('id-ID');
}

// Fungsi checkout dan kirim data ke WhatsApp
function checkoutToWhatsapp(event) {
    event.preventDefault(); // Mencegah reload halaman
    
    if (cart.length === 0) {
        alert('Keranjang belanja Anda kosong. Silakan pilih produk terlebih dahulu!');
        return;
    }
    
    const buyerName = document.getElementById('buyer-name').value;
    const buyerPhone = document.getElementById('buyer-phone').value;
    const orderNotes = document.getElementById('order-notes').value;
    
    // Nomor WhatsApp Owner (Inan Febri Nisrina). Ganti dengan nomor asli berawalan kode negara (62...)
    const adminWhatsAppNumber = "6283170624382"; 
    
    // Menyusun teks detail pesanan
    let itemDetailsText = '';
    let totalCost = 0;
    
    cart.forEach((item, index) => {
        itemDetailsText += `${index + 1}. ${item.name} (${item.quantity}x)\n`;
        totalCost += (item.price * item.quantity);
    });
    
    // Format teks pesan WhatsApp
    const message = `Halo *Ief Bouqet*,\nSaya ingin melakukan pemesanan detail berikut:\n\n` +
                    `*Nama Pemesan:* ${buyerName}\n` +
                    `*No. WhatsApp:* ${buyerPhone}\n\n` +
                    `*Daftar Pesanan:*\n${itemDetailsText}\n` +
                    `*Total Harga:* Rp ${totalCost.toLocaleString('id-ID')}\n` +
                    `*Catatan Tambahan:* ${orderNotes ? orderNotes : '-'}\n\n` +
                    `Mohon diproses ya Kak, Terima Kasih!`;
                    
    // Encode teks agar aman untuk URL WhatsApp
    const encodedMessage = encodeURIComponent(message);
    
    // Redirect ke WhatsApp API
    const whatsappURL = `https://api.whatsapp.com/send?phone=${adminWhatsAppNumber}&text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}