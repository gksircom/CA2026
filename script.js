// V4 Script - Detailed & Robust Timer
function startV4Timer() {
    let timerEnd = localStorage.getItem('cgpsc_v4_timer');

    if (!timerEnd) {
        // Offer duration: 5 hours, 42 minutes, 15 seconds
        timerEnd = new Date().getTime() + (5 * 60 * 60 * 1000) + (42 * 60 * 1000) + (15 * 1000);
        localStorage.setItem('cgpsc_v4_timer', timerEnd);
    }

    const interval = setInterval(() => {
        const now = new Date().getTime();
        const dist = timerEnd - now;

        if (dist < 0) {
            clearInterval(interval);
            document.getElementById("countdown").innerHTML = "<div style='color:var(--danger-red); font-weight:800; font-family:Baloo 2;'>OFFER EXTENDED! 🔥</div>";
            return;
        }

        const h = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((dist % (1000 * 60)) / 1000);

        // Update with leading zeros
        if (document.getElementById("h")) document.getElementById("h").innerText = h.toString().padStart(2, '0');
        if (document.getElementById("m")) document.getElementById("m").innerText = m.toString().padStart(2, '0');
        if (document.getElementById("s")) document.getElementById("s").innerText = s.toString().padStart(2, '0');

    }, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
    startV4Timer();
});
