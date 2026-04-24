function simpanProduk(){
    let nama = document.getElementById("nama").value;
    let harga = document.getElementById("harga").value;

    //validasi
    if(nama === "" || harga === "") {
        alert("Isi semua field dulu");
        return
    }

    let produk = {
        nama: nama,
        harga: parseInt(harga)
    };

    let data = JSON.parse(localStorage.getItem("produk")) || [];
    
    data.push(produk);

    localStorage.setItem("produk", JSON.stringify(data));

    alert("Produk Berhasil Disimpan");

    //reset input
    document.getElementById("nama").value = "";
    document.getElementById("harga").value = "";

}