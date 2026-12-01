document.addEventListener('DOMContentLoaded', () => {
    const glitchTitle = document.getElementById('glitchTitle');
    const statusScreen = document.getElementById('statusScreen');
    const progressPercent = document.getElementById('progressPercent');
    const progressFill = document.getElementById('progressFill');

    // 1. タイトルにランダムなタイミングで一瞬だけグリッチノイズを走らせる
    function triggerRandomGlitch() {
        const nextDelay = Math.random() * 4000 + 2000; // 2〜6秒間隔
        setTimeout(() => {
            glitchTitle.classList.add('is-glitch');
            setTimeout(() => {
                glitchTitle.classList.remove('is-glitch');
                triggerRandomGlitch();
            }, 250); // 0.25秒だけノイズ表示
        }, nextDelay);
    }
    triggerRandomGlitch();

    // 2. データ復元プログレスバー（88%付近で止まってエラーになる不穏な演出）
    let currentPercent = 0;
    const targetPercent = 88;
    const progressTimer = setInterval(() => {
        if (currentPercent < targetPercent) {
            currentPercent += Math.floor(Math.random() * 5) + 1;
            if (currentPercent > targetPercent) currentPercent = targetPercent;
            
            progressPercent.textContent = currentPercent;
            progressFill.style.width = `${currentPercent}%`;
        } else {
            clearInterval(progressTimer);
            // 88%で停止したタイミングでステータス文言を切り替え
            setTimeout(() => {
                statusScreen.textContent = "ERROR: 端末回廊の認証キーが見つかりません（復元待機中）";
                statusScreen.style.borderColor = "rgba(220, 38, 38, 0.5)";
            }, 800);
        }
    }, 120);
});