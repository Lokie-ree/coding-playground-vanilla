// The Coding Playground — your sandbox.
// This file is yours to read, change, and break. That's the point.
document.addEventListener('DOMContentLoaded', () => {

    console.log("You're in the right place. Change this message in script.js, reload the page, and see what happens.");

    const magicBtn = document.getElementById('magic-btn');

    magicBtn.addEventListener('click', () => {
        magicBtn.classList.add('pop-anim');
        setTimeout(() => magicBtn.classList.remove('pop-anim'), 400);

        const randomHue = Math.floor(Math.random() * 360);
        document.body.style.backgroundColor = `hsl(${randomHue}, 80%, 95%)`;

        const originalText = magicBtn.textContent;
        magicBtn.textContent = "✨ You did it! ✨";
        setTimeout(() => { magicBtn.textContent = originalText; }, 1500);
    });

    const ratTheCat = document.getElementById('rat-the-cat');

    ratTheCat.addEventListener('click', () => {
        // Remove first so re-clicking restarts the animation
        ratTheCat.classList.remove('cat-magic-active');
        setTimeout(() => ratTheCat.classList.add('cat-magic-active'), 10);
        setTimeout(() => ratTheCat.classList.remove('cat-magic-active'), 1500);
    });

    // 3D tilt effect — the JS transform overrides the CSS hover, so we handle
    // both the tilt and the scale here to keep them in sync
    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });
});
