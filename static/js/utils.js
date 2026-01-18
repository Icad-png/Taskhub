// Data awal jika localStorage kosong


// utils.js
const getTasks = () => {
    try {
        return JSON.parse(localStorage.getItem('tasks')) || [];
    } catch (e) {
        return [];
    }
};
const saveTasks = (tasks) => localStorage.setItem('tasks', JSON.stringify(tasks));
function applyPreferences() {
    const theme = localStorage.getItem('theme') || 'light';
    document.body.classList.toggle('dark-mode', theme === 'dark');
    const darkToggle = document.getElementById('darkModeToggle');
    if (darkToggle) darkToggle.checked = (theme === 'dark');
}

// Fitur Suara Alarm
function playAlarmSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, audioContext.currentTime); // Nada Tinggi
    gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5); // Bunyi selama 0.5 detik
}

function showAlarmNotification(taskTitle) {
    playAlarmSound(); // Bunyi Bip
    alert(`⏰ ALARM TUGAS: ${taskTitle} sudah waktunya dikerjakan!`);
}

function startAlarmClock() {
    setInterval(() => {
        const tasks = getTasks();
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        const currentDate = now.toISOString().split('T')[0];

        tasks.forEach(task => {
            if (task.status !== "Selesai" && task.deadline === currentDate && task.alarmTime === currentTime) {
                showAlarmNotification(task.title);
            }
        });
    }, 60000); // Cek tiap menit
}

document.addEventListener('DOMContentLoaded', () => {
    applyPreferences();
    startAlarmClock();
});

// Fungsi untuk menghasilkan bunyi bip (Audio Alarm)
function playAlarmSound() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); 
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.5); 
}

// Fungsi menampilkan notifikasi
function showAlarmNotification(taskTitle) {
    playAlarmSound(); 
    alert(`⏰ WAKTUNYA: ${taskTitle}`);
}