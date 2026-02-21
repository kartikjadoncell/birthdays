function openGift() {
    const giftContainer = document.getElementById('gift-container');
    const card = document.getElementById('birthday-card');

    // Hide the gift
    giftContainer.style.display = 'none';

    // Show the birthday card
    card.classList.remove('hidden');

    // Trigger Confetti!
    var duration = 5 * 1000;
    var end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4081', '#ffd700', '#00e5ff']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4081', '#ffd700', '#00e5ff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
}