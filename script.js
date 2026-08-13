/* ==========================================================================
   VIKSIT BHARAT 2047 — MULTI-PAGE PORTAL JAVASCRIPT
   1. Static Vector Ashoka Chakra (GPU CSS Rotated)
   2. Real-time Countdown to 80th Independence Day (August 15, 2026)
   3. Dynamic Animated Tickers for UPI Transactions
   4. Interactive Priority Voting Handler
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. HIGH PERFORMANCE ASHOKA CHAKRA VECTOR CANVAS
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('chakraCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 170;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Outer Ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#000080';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Inner Hub
    ctx.beginPath();
    ctx.arc(centerX, centerY, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#000080';
    ctx.fill();

    // 24 Spokes of Ashoka Chakra
    const totalSpokes = 24;
    for (let i = 0; i < totalSpokes; i++) {
      const spokeAngle = (i * 2 * Math.PI) / totalSpokes;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(spokeAngle), centerY + radius * Math.sin(spokeAngle));
      ctx.strokeStyle = '#3B82F6';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Decorative dots
      ctx.beginPath();
      ctx.arc(centerX + radius * 0.92 * Math.cos(spokeAngle), centerY + radius * 0.92 * Math.sin(spokeAngle), 3, 0, Math.PI * 2);
      ctx.fillStyle = '#FF9933';
      ctx.fill();
    }
  }

  /* ------------------------------------------------------------------------
     2. LIVE 80TH INDEPENDENCE DAY COUNTDOWN
     Target: August 15, 2026 00:00:00 IST
     ------------------------------------------------------------------------ */
  const daysEl = document.getElementById('days');
  if (daysEl) {
    const targetDate = new Date('August 15, 2026 00:00:00').getTime();

    function updateTimer() {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('mins').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('secs').innerText = seconds.toString().padStart(2, '0');
      }
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  /* ------------------------------------------------------------------------
     3. LIVE INCREMENTING UPI TRANSACTION TICKER (Simulated Live Ops)
     ------------------------------------------------------------------------ */
  const upiTicker = document.getElementById('upiDailyCount');
  if (upiTicker) {
    let baseOps = 538421090;
    setInterval(() => {
      baseOps += Math.floor(Math.random() * 85) + 30; // Real-time transaction pulse
      upiTicker.innerText = baseOps.toLocaleString() + '+';
    }, 1200);
  }

});

/* ------------------------------------------------------------------------
   4. INTERACTIVE PRIORITY VOTING FUNCTION
   ------------------------------------------------------------------------ */
const voteCounts = {
  upi: 184,
  thorium: 162,
  chips: 145,
  space: 129
};

let hasVoted = false;

function castVote(optionKey) {
  const msgElement = document.getElementById('pledgeMsg');
  const countElement = document.getElementById(`count-${optionKey}`);

  if (hasVoted) {
    msgElement.innerText = "✨ Thank you! You have registered your vote for the 80th Independence Day Poll.";
    return;
  }

  if (voteCounts[optionKey] !== undefined) {
    voteCounts[optionKey]++;
    countElement.innerText = `${voteCounts[optionKey]} votes`;
    hasVoted = true;

    msgElement.innerHTML = `🎉 <strong>Vote Recorded!</strong> Your vote for <em>${optionKey.toUpperCase()} Priority</em> has been registered live.`;
    msgElement.style.color = '#22C55E';
  }
}

/* ------------------------------------------------------------------------
   5. MOBILE NAVIGATION TOGGLE (Hamburger Menu)
   ------------------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }
});
