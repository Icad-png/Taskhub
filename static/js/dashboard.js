document.addEventListener('DOMContentLoaded', () => {
    const filterEl = document.getElementById('filterStatus');
    if (filterEl) {
        // Biar select option tetap sesuai dengan filter yang aktif
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.has('status')) filterEl.value = urlParams.get('status');

        filterEl.addEventListener('change', (e) => {
            window.location.href = `/?status=${e.target.value}`;
        });
    }
});

function deleteAction(id) {
    if (confirm("Hapus tugas ini?")) {
        // Sesuaikan dengan path di urls.py kamu
        window.location.href = `/delete/${id}`;
    }
}