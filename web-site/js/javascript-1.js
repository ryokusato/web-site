    // 状態保存
let menuOpen = false;
// ハンバーガーアイコン
// jpueryを$に省略できるが、Wordプレスで書く場合は省略できない
$('#hamburger').click(function() {
//    menuOpenの中身が「true」なのかそれ以外か
//    !がつくことで逆になり「false」なのかそれ以外かということになる
    if(!menuOpen){
        $('#line1').addClass('line_1');
        $('#line2').addClass('line_2');
        $('#line3').addClass('line_3');
        $('nav').addClass('action');

        menuOpen = true;
    } else {
        // 閉じる処理　else　でそれ以外
        $('#line1').removeClass('line_1');
        $('#line2').removeClass('line_2');
        $('#line3').removeClass('line_3');
        $('nav').removeClass('action');

        menuOpen = false
    }
});
// nav内リンクをクリックで閉じる処理
$('nav a').click(function() {

        $('#line1').removeClass('line_1');
        $('#line2').removeClass('line_2');
        $('#line3').removeClass('line_3');
        $('nav').removeClass('action');

        menuOpen = false   
});

const correctPassword = "nokoru"; // 設定したいパスワード
const targetPage = "file:///C:/Users/R8_08web/Desktop/WEB%E3%82%B5%E3%82%A4%E3%83%88%E8%A3%BD%E4%BD%9C%E8%AA%B2%E9%A1%8C%EF%BC%93%E4%BD%9C%E7%9B%AE/web-site/under.html";     // 移行先のページURL

const passInput = document.getElementById('passInput');
const passBtn = document.getElementById('passBtn');

function handleLogin() {
  if (passInput.value === correctPassword) {
    window.location.href = targetPage;
  } else {
    // 誤っている場合：入力欄をクリア、プレースホルダーを変更、赤枠クラスを追加
    passInput.value = '';
    passInput.placeholder = "蜷榊燕を蜈･蜉してください。";
    passInput.classList.add('is-error');
  }
}

// ユーザーが再び入力し始めたらエラー表示を元に戻す
passInput.addEventListener('input', function() {
  passInput.classList.remove('is-error');
  passInput.placeholder = "蜷榊燕を蜈･蜉してください。";
});

// ボタンクリック＆Enterキーの処理
passBtn.addEventListener('click', handleLogin);
passInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    handleLogin();
  }
});


// 文書の最終更新日を取得
    const dateObj = new Date(document.lastModified);
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    
    // 「YYYY.MM.DD」の形式で表示する
    document.getElementById('update').textContent = `${y}.${m}.${d}`;

$(function() {
    // 3つの端末のデータ（物語に合わせて内容を編集してください）
    const terminalData = [
        {
            time: "02:47 AM",
            draftId: "DRAFT_ID: #094-A",
            to: "お母さん",
            date: "20XX.11.03 23:58",
            subject: "ごめんなさい",
            content: "さっきからずっと後ろに誰かいる気がする。\n駅前のコンビニを出てから、ずっと同じ足音がついてくるの。\n電話しようとしたけど電波が圏外になってて…\n今から旧校舎のほうに逃げるから、もしこのメッセージが届いたら警察に",
            errorText: "送信エラー: 圏外のため送信できませんでした"
        },
        {
            time: "04:12 AM",
            draftId: "DRAFT_ID: #094-B",
            to: "教頭先生",
            date: "20XX.11.04 01:15",
            subject: "本日の件について",
            content: "先ほど生徒から連絡があり、旧校舎へ向かいました。\nしかし、校舎内には誰もいませんでした。ただ、3階の廊下に彼女のスマートフォンだけが落ちていて…\n画面には見覚えのないアカウントからの通知が残っています。これは一体どういうことでしょうか。",
            errorText: "送信エラー: 宛先サーバーが応答しません"
        },
        {
            time: "00:00 AM",
            draftId: "DRAFT_ID: #094-C",
            to: "SYSTEM_ADMIN",
            date: "20XX.11.04 03:33",
            subject: "記録完了",
            content: "対象者の回収を確認。\n端末内の未送信データはすべて「展示領域」へ転送済み。\n\n次は、この画面を見ているあなたの番です。",
            errorText: "致命的エラー: 権限が拒否されました（監視中）"
        }
    ];

    let currentTab = 0;
    let typingTimer = null;

    // タイピングアニメーション付きでテキストを表示する関数
    function typeWriter(text) {
        clearInterval(typingTimer);
        const $content = $('#msgContent');
        $content.text('');
        let i = 0;

        typingTimer = setInterval(function() {
            if (i < text.length) {
                $content.text($content.text() + text.charAt(i));
                i++;
            } else {
                clearInterval(typingTimer);
            }
        }, 30); // 文字が表示される速度(ms)
    }

    // タブ切り替え処理
    function switchTab(index) {
        currentTab = index;
        const data = terminalData[index];

        // タブのアクティブ状態更新
        $('.tab-btn').removeClass('active');
        $('#tab-' + index).addClass('active');

        // エラーバナーを隠す
        $('#errorBanner').addClass('hidden');

        // 各情報を書き換え
        $('#phoneTime').text(data.time);
        $('#draftId').text(data.draftId);
        $('#msgTo').text(data.to);
        $('#msgDate').text(data.date);
        $('#msgSubject').text(data.subject);

        // 本文タイピング開始
        typeWriter(data.content);
    }

    // タブボタンのクリックイベント
    $('.tab-btn').on('click', function() {
        const index = $(this).data('tab');
        switchTab(index);
    });

    // 「送信を試みる」ボタンのクリックイベント
    $('#sendBtn').on('click', function() {
        const data = terminalData[currentTab];
        $('#errorMsg').text(data.errorText);
        $('#errorBanner').removeClass('hidden');

        // 既存のグリッチ演出(#glitchFlash)があれば連動させる
        const $glitch = $('#glitchFlash');
        if ($glitch.length) {
            $glitch.fadeIn(50).fadeOut(150);
        }
    });

    // 初期表示（端末Aを表示）
    switchTab(0);
});

