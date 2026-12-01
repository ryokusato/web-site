$(document).ready(function() {
    // 1. リアルタイムの時刻を取得してステータスバーに反映
    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        $('.phone-status-bar .time').text(`${hours}:${minutes}`);
    }
    updateClock();
    setInterval(updateClock, 60000);

    // 2. チャット形式お問い合わせの制御
    const chatBox = $('#chatBox');
    const chatForm = $('#chatForm');
    const userInput = $('#userInput');
    const sendBtn = $('#sendBtn');

    let step = 0;
    const formData = {
        name: '',
        email: '',
        message: ''
    };

    function appendMessage(text, sender) {
        const msgDiv = $('<div>').addClass('message ' + sender).text(text);
        chatBox.append(msgDiv);
        chatBox.scrollTop(chatBox[0].scrollHeight);
    }

    chatForm.on('submit', function(e) {
        e.preventDefault();
        const val = userInput.val().trim();
        if (!val) return;

        appendMessage(val, 'user');
        userInput.val('');

        if (step === 0) {
            formData.name = val;
            step++;
            setTimeout(() => {
                appendMessage(`${formData.name}さん、ありがとうございます。ご連絡先のメールアドレスを教えてください。`, 'bot');
            }, 500);
        } else if (step === 1) {
            formData.email = val;
            step++;
            setTimeout(() => {
                appendMessage('誰にも送れなかった「未送信の言葉（お問い合わせ内容）」をご入力ください。', 'bot');
            }, 500);
        } else if (step === 2) {
            formData.message = val;
            step++;
            setTimeout(() => {
                appendMessage('言葉を受け付けました。\n\n[送信データ記録]\n差出人: ' + formData.name + '\nメール: ' + formData.email + '\n内容: ' + formData.message, 'bot');
                userInput.prop('disabled', true);
                sendBtn.prop('disabled', true);
            }, 500);
        }
    });
});