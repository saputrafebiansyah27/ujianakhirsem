function tampilWaktu() {
    const waktu = new Date();
    document.getElementById("waktu").innerHTML =
        "Waktu Sekarang: " + waktu.toLocaleString();
}
setInterval(tampilWaktu, 1000);