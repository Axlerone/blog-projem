var aramaKutusu = document.getElementById("aramaKutusu");
var kategoriSecimi = document.getElementById("kategoriSecimi");
var yaziSayisi = document.getElementById("yaziSayisi");
var blogKartlari = document.querySelectorAll(".blog-karti");
var temaButonu = document.getElementById("temaButonu");
var devamButonlari = document.querySelectorAll(".devamButonu");
var iletisimFormu = document.getElementById("iletisimFormu");
var adInput = document.getElementById("adInput");
var emailInput = document.getElementById("emailInput");
var mesajInput = document.getElementById("mesajInput");
var formMesaji = document.getElementById("formMesaji");

iletisimFormu.addEventListener("submit", function(event) {
    event.preventDefault();

    if (adInput.value === "" || emailInput.value === "" || mesajInput.value === "") {
        formMesaji.textContent = "Lütfen tüm alanları doldurunuz.";
    } else {
        formMesaji.textContent = "Mesajınız alındı, teşekkürler.";
        adInput.value = "";
        emailInput.value = "";
        mesajInput.value = "";
    }
});

function yazilariFiltrele() {
    var arananKelime = aramaKutusu.value.toLowerCase();
    var secilenKategori = kategoriSecimi.value;
    var gorunenSayi = 0;

    blogKartlari.forEach(function(kart) {
        var baslik = kart.querySelector("h3").textContent.toLowerCase();
        var kategori = kart.getAttribute("data-kategori");

        var aramaUygun = baslik.includes(arananKelime);
        var kategoriUygun = secilenKategori === "hepsi" || secilenKategori === kategori;

        if (aramaUygun && kategoriUygun) {
            kart.style.display = "block";
            gorunenSayi++;
        } else {
            kart.style.display = "none";
        }
    });

    yaziSayisi.textContent = gorunenSayi;
}

aramaKutusu.addEventListener("keyup", yazilariFiltrele);
kategoriSecimi.addEventListener("change", yazilariFiltrele);

temaButonu.addEventListener("click", function() {
    document.body.classList.toggle("koyu");

    if (document.body.classList.contains("koyu")) {
        temaButonu.textContent = "Açık Tema";
    } else {
        temaButonu.textContent = "Koyu Tema";
    }
});

devamButonlari.forEach(function(buton) {
    buton.addEventListener("click", function() {
        var devamYazisi = buton.parentElement.querySelector(".devami");
        devamYazisi.classList.toggle("gizli");

        if (devamYazisi.classList.contains("gizli")) {
            buton.textContent = "Devamını Oku";
        } else {
            buton.textContent = "Gizle";
        }
    });
});