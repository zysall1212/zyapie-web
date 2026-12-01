// Data Interaktif untuk Bab E-Book Preview
const chaptersData = [
    {
        badge: "Bab 01 • Dasar Styling",
        title: "Seni Mix & Match Ala Korean Style",
        desc: "Pelajari aturan proporsi 1:2 (atasan fit dipadukan dengan bawahan loose/high-waist) yang membuat siluet tubuh terlihat lebih jenjang dan rapi tanpa usaha berlebih.",
        formula: [
            { label: "Top", item: "Cropped Knit Cardigan", icon: "fa-shirt" },
            { label: "Bottom", item: "High-Waist Wide Trousers", icon: "fa-ruler-vertical" },
            { label: "Shoes", item: "Minimalist Loafers / Sneakers", icon: "fa-shoe-prints" }
        ],
        colors: [
            { name: "Soft Blush", hex: "#FADADD" },
            { name: "Warm Cream", hex: "#F7EFE5" },
            { name: "Cocoa Brown", hex: "#6E473B" }
        ],
        tip: "Gunakan maksimal 3 warna utama dalam satu outfit agar tampilan tetap terlihat clean dan estetik."
    },
    {
        badge: "Bab 02 • Teori Warna",
        title: "Panduan Kombinasi Warna Pastel & Earth Tone",
        desc: "Tidak perlu takut tabrak warna lagi! Bab ini berisi 20+ bagan kombinasi warna siap pakai mulai dari nuansa Seoul Soft Pastel hingga Autumn Cafe.",
        formula: [
            { label: "60% Utama", item: "Oatmeal / Ivory White", icon: "fa-fill-drip" },
            { label: "30% Sekunder", item: "Sage Green / Baby Pink", icon: "fa-palette" },
            { label: "10% Aksen", item: "Espresso / Gold Mini Bag", icon: "fa-bag-shopping" }
        ],
        colors: [
            { name: "Oatmilk", hex: "#EAE0D5" },
            { name: "Matcha Pastel", hex: "#CCD5AE" },
            { name: "Mocha", hex: "#8D6E63" }
        ],
        tip: "Padukan warna pastel lembut dengan warna netral hangat (cream/beige) agar wajah terlihat lebih cerah."
    },
    {
        badge: "Bab 03 • Inspirasi OOTD",
        title: "OOTD Ngampus, Kerja & Nongkrong di Cafe",
        desc: "Kumpulan 50+ ide outfit yang dikelompokkan berdasarkan acara. Tinggal buka halaman yang sesuai jadwalmu hari ini dan tiru padu-padannya.",
        formula: [
            { label: "Campus Look", item: "Striped Shirt + Vest + Kulot", icon: "fa-graduation-cap" },
            { label: "Cafe Hopping", item: "Blouse Puff Sleeve + Midi Skirt", icon: "fa-mug-hot" },
            { label: "Weekend", item: "Oversized Sweatshirt + Denim", icon: "fa-sun" }
        ],
        colors: [
            { name: "Sky Blue", hex: "#D8E2DC" },
            { name: "Milk White", hex: "#FFFDF9" },
            { name: "Denim Wash", hex: "#7F95D1" }
        ],
        tip: "Simpan 1 outer netral (blazer ringan atau cardigan) di tas untuk mengubah look santai menjadi semi-formal."
    },
    {
        badge: "Bab 04 • Lemari Efisien",
        title: "Capsule Wardrobe: 12 Item Jadi 30+ Outfit",
        desc: "Rahasia tampil stylish tanpa boros belanja. Cukup miliki 12 fashion item dasar yang saling terhubung untuk menciptakan puluhan gaya berbeda.",
        formula: [
            { label: "4 Atasan", item: "Kemeja Putih, Knit, Kaos Basic, Blouse", icon: "fa-layer-group" },
            { label: "4 Bawahan", item: "Jeans, Kulot Cream, Rok A-Line, Celana Bahan", icon: "fa-tags" },
            { label: "4 Pelengkap", item: "Cardigan, Blazer, Totebag, Flatshoes", icon: "fa-star" }
        ],
        colors: [
            { name: "Rose Dust", hex: "#E8AEB7" },
            { name: "Sand Beige", hex: "#E6CCB2" },
            { name: "Charcoal", hex: "#4A4E69" }
        ],
        tip: "Prioritaskan membeli pakaian berwarna netral terlebih dahulu sebelum menambah warna aksen."
    }
];

// Render Bab Preview
function selectChapter(index) {
    const data = chaptersData[index];
    const buttons = document.querySelectorAll('.chapter-btn');
    
    buttons.forEach((btn, idx) => {
        if (idx === index) {
            btn.className = "chapter-btn active-tab text-left p-4 rounded-2xl border transition bg-zyapie-brown text-zyapie-cream border-zyapie-brown shadow-sm";
            btn.querySelector('span:first-child').className = "text-[11px] uppercase tracking-wider opacity-80 block";
        } else {
            btn.className = "chapter-btn text-left p-4 rounded-2xl border transition bg-zyapie-cream text-zyapie-brown border-zyapie-border hover:bg-zyapie-pink/40";
            btn.querySelector('span:first-child').className = "text-[11px] uppercase tracking-wider text-zyapie-softBrown block";
        }
    });

    const formulaHtml = data.formula.map(f => `
        <div class="bg-zyapie-blush/70 rounded-2xl p-3.5 border border-zyapie-border flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-zyapie-pink flex items-center justify-center text-zyapie-brown shrink-0">
                <i class="fa-solid ${f.icon} text-xs"></i>
            </div>
            <div>
                <span class="text-[11px] font-bold uppercase tracking-wider text-zyapie-deepRose block">${f.label}</span>
                <span class="text-xs sm:text-sm font-semibold text-zyapie-brown">${f.item}</span>
            </div>
        </div>
    `).join('');

    const swatchesHtml = data.colors.map(c => `
        <div class="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-zyapie-border">
            <span class="w-4 h-4 rounded-full border border-black/10" style="background-color: ${c.hex};"></span>
            <span class="text-xs font-medium text-zyapie-brown">${c.name}</span>
        </div>
    `).join('');

    document.getElementById('chapterContent').innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div class="lg:col-span-7 space-y-4">
                <span class="inline-block px-3 py-1 rounded-full bg-zyapie-pink/70 text-zyapie-brown text-xs font-bold">
                    ${data.badge}
                </span>
                <h3 class="font-serif text-2xl sm:text-3xl font-bold text-zyapie-brown">${data.title}</h3>
                <p class="text-sm text-zyapie-softBrown leading-relaxed">${data.desc}</p>
                
                <div class="pt-1">
                    <span class="text-xs font-bold uppercase tracking-wider text-zyapie-brown block mb-2">Contoh Palet Warna:</span>
                    <div class="flex flex-wrap gap-2">
                        ${swatchesHtml}
                    </div>
                </div>

                <div class="p-3.5 rounded-2xl bg-zyapie-pink/30 border border-zyapie-border text-xs text-zyapie-brown flex items-start gap-2.5">
                    <i class="fa-solid fa-lightbulb text-zyapie-deepRose mt-0.5"></i>
                    <span><strong>Pro Tip Zyapie:</strong> ${data.tip}</span>
                </div>
            </div>

            <div class="lg:col-span-5 space-y-3">
                <span class="text-xs font-bold uppercase tracking-wider text-zyapie-softBrown block">Cuplikan Formula Outfit:</span>
                ${formulaHtml}
            </div>
        </div>
    `;
}

// Inisialisasi Bab pertama saat halaman dimuat
selectChapter(0);

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Tutup menu mobile saat link diklik
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// FAQ Accordion
function toggleFaq(button) {
    const answer = button.nextElementSibling;
    const icon = button.querySelector('i');
    answer.classList.toggle('hidden');
    icon.classList.toggle('rotate-180');
}

// State Modal Checkout
let currentPackage = 'Paket Premium';
let currentPrice = 60000;
let lastOrderSummary = '';

function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

function openCheckoutModal(pkgName, price) {
    const modal = document.getElementById('checkoutModal');
    document.getElementById('orderForm').classList.remove('hidden');
    document.getElementById('orderReceipt').classList.add('hidden');
    switchModalPackage(pkgName, price);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function switchModalPackage(pkgName, price) {
    currentPackage = pkgName;
    currentPrice = price;
    document.getElementById('modalTotalPrice').textContent = formatRupiah(price);

    const regBtn = document.getElementById('selectRegulerBtn');
    const premBtn = document.getElementById('selectPremiumBtn');

    if (pkgName === 'Paket Reguler') {
        regBtn.className = "p-3 rounded-2xl border text-left transition bg-zyapie-pink border-zyapie-deepRose text-zyapie-brown";
        premBtn.className = "p-3 rounded-2xl border text-left transition bg-white border-zyapie-border text-zyapie-softBrown";
    } else {
        premBtn.className = "p-3 rounded-2xl border text-left transition bg-zyapie-pink border-zyapie-deepRose text-zyapie-brown";
        regBtn.className = "p-3 rounded-2xl border text-left transition bg-white border-zyapie-border text-zyapie-softBrown";
    }
}

function handleOrderSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('buyerName').value.trim();
    const contact = document.getElementById('buyerContact').value.trim();
    const payment = document.getElementById('paymentMethod').value;
    const orderId = '#ZYP-' + Math.floor(100000 + Math.random() * 900000);

    document.getElementById('receiptName').textContent = name;
    document.getElementById('receiptContact').textContent = contact;
    document.getElementById('receiptOrderId').textContent = orderId;
    document.getElementById('receiptPackage').textContent = currentPackage;
    document.getElementById('receiptPayment').textContent = payment;
    document.getElementById('receiptTotal').textContent = formatRupiah(currentPrice);

    lastOrderSummary = `Halo Zyapie! ♡ Saya sudah melakukan pemesanan:\n• ID: ${orderId}\n• Nama: ${name}\n• Kontak: ${contact}\n• Produk: ${currentPackage} (${formatRupiah(currentPrice)})\n• Pembayaran: ${payment}`;

    document.getElementById('orderForm').classList.add('hidden');
    document.getElementById('orderReceipt').classList.remove('hidden');
    showToast('Pesanan berhasil dikonfirmasi!');
}

function simulateDownload() {
    showToast('Mengunduh Zyapie_Korean_Outfit_Guide_Sample.pdf...');
}

function copyOrderText() {
    const tempInput = document.createElement('textarea');
    tempInput.value = lastOrderSummary;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    document.getElementById('copyBtnText').textContent = 'Tersalin ke Clipboard!';
    showToast('Format bukti pemesanan berhasil disalin!');
    setTimeout(() => {
        document.getElementById('copyBtnText').textContent = 'Salin Bukti Pemesanan';
    }, 2500);
}

function showToast(message) {
    const toast = document.getElementById('toastNotification');
    document.getElementById('toastMessage').textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
    }, 3000);
}

// Tutup modal jika klik di luar area card
document.getElementById('checkoutModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeCheckoutModal();
    }
});