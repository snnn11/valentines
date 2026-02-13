let yesScale = 1;
let noClickCount = 0;

function handleYes() {
    document.body.innerHTML = `
        <div class="success-screen">
            <h1 class="big-text">I love you Papa ❤️</h1>
            <div class="floating-hearts">
                <span>❤️</span>
                <span>💕</span>
                <span>💖</span>
                <span>💗</span>
                <span>💓</span>
                <span>💝</span>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        window.location.href = 'gifts.html';
    }, 5000);
}

function handleNo() {
    noClickCount++;
    
    if (noClickCount >= 3) {
        const noBtn = document.querySelector('.no-btn');
        noBtn.disabled = true;
        noBtn.style.opacity = '0.3';
        noBtn.style.cursor = 'not-allowed';
        document.querySelector('.subtitle').textContent = 'Fine, only YES is allowed now! 😤';
        return;
    }
    
    document.querySelector('h1').textContent = 'Think again 😭';
    
    const yesBtn = document.querySelector('.yes-btn');
    yesScale *= 1.3;
    yesBtn.style.transform = `scale(${yesScale})`;
    
    moveNoButton();
}

function moveNoButton() {
    const noBtn = document.querySelector('.no-btn');
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 60);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.querySelector('.no-btn');
    
    noBtn.addEventListener('mouseenter', () => {
        if (noClickCount < 3) {
            moveNoButton();
        }
    });
});
