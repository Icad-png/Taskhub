document.addEventListener('DOMContentLoaded', () => {
    // 1. Inisialisasi Elemen UI
    const darkModeToggle = document.getElementById('darkModeToggle');
    const showDescToggle = document.getElementById('showDescToggle');
    const deadlineReminderToggle = document.getElementById('deadlineReminderToggle');
    const defaultSort = document.getElementById('defaultSort');
    const viewModeRadios = document.getElementsByName('viewMode');
    const confirmResetBtn = document.getElementById('confirmResetBtn');

    // 2. Load Preferensi dari LocalStorage
    const loadPreferences = () => {
        // Tema
        const isDark = localStorage.getItem('theme') === 'dark';
        darkModeToggle.checked = isDark;
        if(isDark) document.body.classList.add('dark-mode');

        // Tampilkan Deskripsi
        showDescToggle.checked = JSON.parse(localStorage.getItem('showDescription') ?? 'true');

        // Deadline Reminder
        deadlineReminderToggle.checked = JSON.parse(localStorage.getItem('visualReminder') ?? 'true');

        // Urutan Default
        defaultSort.value = localStorage.getItem('defaultSort') || 'deadline-asc';

        // View Mode
        const currentView = localStorage.getItem('viewMode') || 'card';
        document.querySelector(`input[name="viewMode"][value="${currentView}"]`).checked = true;
    };

    // 3. Event Listeners untuk Simpan Otomatis
    darkModeToggle.addEventListener('change', (e) => {
        const theme = e.target.checked ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
        // Terapkan langsung ke body (untuk simulasi preview)
        document.body.classList.toggle('dark-mode', e.target.checked);
    });

    showDescToggle.addEventListener('change', (e) => {
        localStorage.setItem('showDescription', e.target.checked);
    });

    deadlineReminderToggle.addEventListener('change', (e) => {
        localStorage.setItem('visualReminder', e.target.checked);
    });

    defaultSort.addEventListener('change', (e) => {
        localStorage.setItem('defaultSort', e.target.value);
    });

    viewModeRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            localStorage.setItem('viewMode', e.target.value);
        });
    });

    // 4. Reset Data Function
    confirmResetBtn.addEventListener('click', () => {
        // Hapus data tugas, tapi biarkan pengaturan tetap ada
        localStorage.removeItem('tasks');
        alert('Semua data tugas telah dihapus. Data dummy akan dimuat ulang saat kembali ke Dashboard.');
        window.location.href = 'index.html';
    });

    loadPreferences();
});