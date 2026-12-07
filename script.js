"use strict";

const moduleData = [
  ["Text Length", "Mengukur panjang teks lokal."],
  ["Unicode Check", "Memeriksa karakter Unicode."],
  ["Emoji Counter", "Menghitung emoji dalam teks."],
  ["RTL Inspector", "Memeriksa karakter arah teks."],
  ["Whitespace Check", "Menghitung spasi dan tab."],
  ["Text Repeater", "Menguji pengulangan teks lokal."],
  ["Symbol Counter", "Menghitung simbol."],
  ["Line Counter", "Menghitung jumlah baris."],
  ["Word Counter", "Menghitung jumlah kata."],
  ["Character Map", "Menampilkan kode karakter."],
  ["JSON Validator", "Memeriksa format JSON lokal."],
  ["URL Validator", "Memeriksa format URL."],
  ["Input Length", "Memeriksa panjang input."],
  ["Layout Check", "Memeriksa ukuran tampilan."],
  ["Scroll Check", "Memeriksa tinggi halaman."],
  ["Storage Check", "Memeriksa localStorage."],
  ["Memory Snapshot", "Mengambil info memori jika tersedia."],
  ["Timer Test", "Menguji timer lokal."],
  ["Render Test", "Mengukur waktu render lokal."],
  ["Network Status", "Memeriksa status koneksi."],
  ["Connection Info", "Membaca tipe koneksi jika tersedia."],
  ["Clipboard Check", "Memeriksa dukungan clipboard."],
  ["Theme Test", "Memeriksa tema perangkat."],
  ["Browser Info", "Membaca informasi browser."],
  ["Performance Check", "Membaca metrik performa lokal."]
];

const $ = id => document.getElementById(id);
let testCount = 0;

$("total").textContent = moduleData.length;
$("count").textContent = `${moduleData.length} MODULES`;

function log(message, success = false) {
  const entry = document.createElement("div");
  entry.className = success ? "log success" : "log";
  entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
  $("console").prepend(entry);
}

function runModule(index) {
  const name = moduleData[index][0];
  const text = $("message").value;

  let result;

  switch (index) {
    case 0:
      result = `${text.length} characters`;
      break;
    case 1:
      result = `${[...text].filter(c => c.codePointAt(0) > 127).length} non-ASCII characters`;
      break;
    case 2:
      result = `${[...text].filter(c => /\p{Extended_Pictographic}/u.test(c)).length} emoji`;
      break;
    case 3:
      result = `${[...text].filter(c => /[\u200e\u200f\u202a-\u202e]/u.test(c)).length} direction markers`;
      break;
    case 4:
      result = `${(text.match(/\s/g) || []).length} whitespace characters`;
      break;
    case 5:
      result = `Local repeat test: ${text.length * 2} characters`;
      break;
    case 6:
      result = `${[...text].filter(c => /[^\p{L}\p{N}\s]/u.test(c)).length} symbols`;
      break;
    case 7:
      result = `${text ? text.split(/\r\n|\r|\n/).length : 0} lines`;
      break;
    case 8:
      result = `${text.trim() ? text.trim().split(/\s+/).length : 0} words`;
      break;
    case 9:
      result = [...text].slice(0, 20).map(c =>
        "U+" + c.codePointAt(0).toString(16).toUpperCase()
      ).join(" ");
      break;
    case 10:
      try {
        JSON.parse(text);
        result = "Valid JSON";
      } catch {
        result = "Invalid JSON";
      }
      break;
    case 11:
      try {
        new URL(text);
        result = "Valid URL";
      } catch {
        result = "Invalid URL";
      }
      break;
    case 12:
      result = `${text.length} characters entered`;
      break;
    case 13:
      result = `${innerWidth} × ${innerHeight} viewport`;
      break;
    case 14:
      result = `${document.documentElement.scrollHeight}px document height`;
      break;
    case 15:
      try {
        localStorage.setItem("apex-test", "ok");
        localStorage.removeItem("apex-test");
        result = "Storage available";
      } catch {
        result = "Storage unavailable";
      }
      break;
    case 16:
      result = performance.memory
        ? `${Math.round(performance.memory.usedJSHeapSize / 1048576)} MB JS heap`
        : "Memory API unavailable";
      break;
    case 17:
      result = "Timer completed";
      setTimeout(() => log("Timer test completed.", true), 1000);
      break;
    case 18:
      result = `${performance.now().toFixed(2)} ms elapsed`;
      break;
    case 19:
      result = navigator.onLine ? "Browser reports online" : "Browser reports offline";
      break;
    case 20:
      result = navigator.connection?.effectiveType || "Connection API unavailable";
      break;
    case 21:
      result = navigator.clipboard ? "Clipboard API available" : "Clipboard API unavailable";
      break;
    case 22:
      result = matchMedia("(prefers-color-scheme: dark)").matches
        ? "Dark theme preferred"
        : "Light theme preferred";
      break;
    case 23:
      result = navigator.userAgent;
      break;
    case 24:
      result = `${performance.getEntriesByType("navigation")[0]?.duration.toFixed(2) || "N/A"} ms navigation`;
      break;
    default:
      result = "Unknown module";
  }

  testCount++;
  $("runs").textContent = testCount;
  log(`${name}: ${result}`, true);
}

function renderModules(filter = "") {
  $("modules").replaceChildren();

  moduleData.forEach(([name, description], index) => {
    if (!`${name} ${description}`.toLowerCase().includes(filter.toLowerCase())) {
      return;
    }

    const button = document.createElement("button");
    button.className = "module";
    button.innerHTML = `
      <span class="number">MODULE ${(index + 1).toString().padStart(2, "0")}</span>
      <h4></h4>
      <p></p>
    `;

    button.querySelector("h4").textContent = name;
    button.querySelector("p").textContent = description;
    button.addEventListener("click", () => runModule(index));

    $("modules").appendChild(button);
  });
}

$("search").addEventListener("input", event => {
  renderModules(event.target.value);
});

$("clear").addEventListener("click", () => {
  $("console").replaceChildren();
  log("Console cleared.");
});

$("openWA").addEventListener("click", () => {
  const phone = $("phone").value.replace(/\D/g, "");
  const message = $("message").value;

  if (!/^\d{8,15}$/.test(phone)) {
    log("Enter a valid phone number with country code.");
    return;
  }

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  log("Opening WhatsApp message composer.", true);
});

renderModules();
