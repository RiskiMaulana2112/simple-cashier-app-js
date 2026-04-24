let keranjang = [];

// ambil data produk
let listProduk = JSON.parse(localStorage.getItem("produk")) || [];

let container = document.getElementById("list");

// ================== RENDER PRODUK ==================
function renderProduk() {
    container.innerHTML = "";

    listProduk.forEach((item, index) => {
        let div = document.createElement("div");

        div.className = "product-item";

       div.innerHTML = `
    <span onclick="tambahKeKeranjang(${index})">
        ${item.nama} - Rp ${item.harga}
    </span>
    <button onclick="hapusProduk(${index})">Hapus</button>
`;

        container.appendChild(div);
    });
}

// ================== TAMBAH KE KERANJANG ==================
function tambahKeKeranjang(index) {
    let item = listProduk[index];

    let existing = keranjang.find(i => i.nama === item.nama);

    if (existing) {
        existing.qty += 1;
    } else {
        keranjang.push({
            nama: item.nama,
            harga: item.harga,
            qty: 1
        });
    }

    renderCart();
    updateTotal();
    showNotif("Produk ditambahkan");
}

// ================== RENDER KERANJANG ==================
function renderCart() {
    let cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";

    keranjang.forEach((item, index) => {
        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            ${item.nama} (x${item.qty}) - Rp ${item.harga * item.qty}
            <button onclick="hapusItem(${index})">X</button>
        `;

        cartDiv.appendChild(div);
    });
}

// ================== HAPUS ITEM ==================
    function hapusItem(index) {
    if (keranjang[index].qty > 1) {
        keranjang[index].qty -= 1;
    } else {
        keranjang.splice(index, 1);
    }

    renderCart();
    updateTotal();
}


// ================== CLEAR CART ==================
function clearCart() {
    if (keranjang.length === 0) return;

    let yakin = confirm("Hapus semua item?");
    if (!yakin) return;

    keranjang = [];

    renderCart();
    updateTotal();
}

// ================== TOTAL ==================
function updateTotal() {
    let total = 0;

    keranjang.forEach(item => {
        total += item.harga * item.qty;
    });

    document.getElementById("total").innerText =
        "Rp " + total.toLocaleString("id-ID");
}

//Proses bayar
function prosesBayar() {
    let bayar = parseInt(document.getElementById("bayar").value);

    if (isNaN(bayar)) {
        alert("Masukkan uang dulu");
        return;
    }

    let total = 0;
    keranjang.forEach(item => {
        total += item.harga * item.qty;
    });

    if (bayar < total) {
        alert("Uang tidak cukup");
        return;
    }

    let kembalian = bayar - total;

    document.getElementById("kembalian").innerText =
        "Rp " + kembalian.toLocaleString("id-ID");

    showStruk(total, bayar, kembalian);

    keranjang = [];
    renderCart();
    updateTotal();
}

//Show struk
function showStruk(total, bayar, kembalian) {
    let struk = "=== STRUK ===\n";

    keranjang.forEach(item => {
        struk += `${item.nama} x${item.qty} = Rp ${item.harga * item.qty}\n`;
    });

    struk += "----------------\n";
    struk += `Total: Rp ${total}\n`;
    struk += `Bayar: Rp ${bayar}\n`;
    struk += `Kembalian: Rp ${kembalian}`;

    alert(struk);
}


// ================== NOTIF (SATU SISTEM) ==================
function showNotif(pesan) {
    let notif = document.getElementById("notif");

    notif.innerText = pesan;
    notif.style.display = "block";

    setTimeout(() => {
        notif.style.display = "none";
    }, 1500);
}

// ================== HAPUS PRODUK ==================
function hapusProduk(index) {
    let yakin = confirm("Hapus Produk Ini?");
    if (!yakin) return;

    listProduk.splice(index, 1);

    localStorage.setItem("produk", JSON.stringify(listProduk));

    renderProduk();
}

// ================== SELESAI TRANSAKSI ==================
function selesaiTransaksi() {
    if (keranjang.length === 0) {
        alert("Belum ada pesanan");
        return;
    }

    let yakin = confirm("Selesaikan transaksi?");
    if (!yakin) return;

    keranjang = [];

    renderCart();
    updateTotal();

    showNotif("Pesanan selesai");
}

// ================== INIT ==================
renderProduk();