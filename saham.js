/* =====================================================================
   SahamYES - saham.js
   Fungsi-fungsi KHUSUS HALAMAN SAHAM saja.
   Pastikan common.js sudah di-load duluan (butuh showToast()).
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initBeliButtons();
    initTrendingSection();
    initDividenSection();
    initBacaLaporanButton();
});


/* =====================================================================
   TOMBOL BELI
   ===================================================================== */
function initBeliButtons() {
    const buttons = document.querySelectorAll('.btn-beli');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.stock-card, .dividen-row');
            const kodeEl = card ? card.querySelector('h5, .fw-bold.text-sm') : null;
            const kode = kodeEl ? kodeEl.textContent.trim() : 'saham ini';
            showToast(`Order Beli ${kode} disiapkan! Fitur ini bakal nyambung ke backend API lu ntar.`);
        });
    });
}


/* =====================================================================
   SECTION "PALING BANYAK DIBELI"
   ===================================================================== */
function initTrendingSection() {
    const link = document.getElementById('lihatSemuaTrending');
    if (!link) return;

    link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Menampilkan semua saham trending (segera hadir).');
    });
}


/* =====================================================================
   SECTION "DIVIDEN GEDE"
   - Filter (semua / high yield aja)
   - Sort berdasarkan yield (toggle asc/desc)
   ===================================================================== */
function initDividenSection() {
    const list = document.getElementById('dividenList');
    if (!list) return;

    const getRows = () => Array.from(list.querySelectorAll('.dividen-row'));

    document.querySelectorAll('.filter-dividen').forEach((item) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = item.dataset.filter;
            getRows().forEach((row) => {
                const show = filter === 'all' || row.dataset.tier === 'high';
                row.style.display = show ? '' : 'none';
            });
            showToast(filter === 'all' ? 'Menampilkan semua saham dividen' : 'Menampilkan saham dividen yield HIGH aja');
        });
    });

    const sortBtn = document.getElementById('dividenSortBtn');
    if (sortBtn) {
        let dir = -1;
        sortBtn.addEventListener('click', () => {
            dir *= -1;
            const rows = getRows();
            rows.sort((a, b) => (parseFloat(a.dataset.yield) - parseFloat(b.dataset.yield)) * dir);
            rows.forEach((row) => list.appendChild(row));
            const icon = sortBtn.querySelector('i');
            if (icon) icon.className = dir === 1 ? 'bi bi-sort-up' : 'bi bi-sort-down';
            showToast(`Diurutkan berdasarkan dividend yield (${dir === 1 ? 'terendah' : 'tertinggi'} dulu)`);
        });
    }
}


/* =====================================================================
   TOMBOL "BACA LAPORAN LENGKAP"
   Arahin ke halaman Analisis.
   ===================================================================== */
function initBacaLaporanButton() {
    const btn = document.getElementById('btnBacaLaporan');
    if (!btn) return;

    btn.addEventListener('click', () => {
        window.location.href = 'analisis.html';
    });
}
