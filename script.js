
function openPage(page) {
  const content = document.getElementById("content");

  const pages = {
    slot: "SLOT ALIM",
    paylas: "HASSASİYET PAYLAŞ",
    al: "HASSASİYET AL",
    adam: "EKSTRA ADAM ÇEKME",
    hesap: "HESAP KİRALAMA",
    pazarlik: "PAZARLIK İŞLEMLERİ"
  };

  content.innerHTML = `
    <h2>${pages[page]}</h2>
    <p>Bu bölüm yakında açılacak.</p>
  `;
}

function adminLogin() {
  const content = document.getElementById("content");

  content.innerHTML = `
    <h2>ORG İŞLEM</h2>
    <p>YÖNETİCİ GİRİŞİ</p>

    <input id="adminUser"
    placeholder="Yönetici kullanıcı adı">

    <input id="adminPass"
    type="password"
    placeholder="Yönetici şifresi">

    <button onclick="checkAdmin()">GİRİŞ YAP</button>

    <p id="adminMessage"></p>
  `;
}

function checkAdmin() {
  document.getElementById("adminMessage").textContent =
    "Yönetici sunucusu henüz bağlanmadı.";
}
