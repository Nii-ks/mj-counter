// DOM要素を取得
const transferButton = document.getElementById('transfer-button');
const resetButton = document.getElementById('reset-button');
const fromPlayerSelect = document.getElementById('from-player');
const toPlayerSelect = document.getElementById('to-player');
const pointsInput = document.getElementById('points');

// 各プレイヤーの点数表示要素をオブジェクトにまとめておく
const scoreDisplays = {
    p1: document.getElementById('score-p1'),
    p2: document.getElementById('score-p2'),
    p3: document.getElementById('score-p3'),
    p4: document.getElementById('score-p4')
};

// 点数を管理するデータ（初期値）
let scores = {
    p1: 25000,
    p2: 25000,
    p3: 25000,
    p4: 25000
};

// 画面の点数を更新する関数
function updateScores() {
    for (const playerId in scores) {
        scoreDisplays[playerId].textContent = scores[playerId];
    }
}

// 点数移動ボタンがクリックされたときの処理
transferButton.addEventListener('click', () => {
    // 入力値を取得
    const fromPlayerId = fromPlayerSelect.value;
    const toPlayerId = toPlayerSelect.value;
    const points = parseInt(pointsInput.value, 10);

    // 入力値のチェック
    if (fromPlayerId === toPlayerId) {
        alert('移動元と移動先が同じです。');
        return;
    }
    if (isNaN(points) || points <= 0) {
        alert('正しい点数を入力してください。');
        return;
    }
    if (scores[fromPlayerId] < points) {
        alert('持ち点が足りません。');
        return;
    }

    // 点数を計算
    scores[fromPlayerId] -= points;
    scores[toPlayerId] += points;

    // 画面を更新
    updateScores();

    // 入力欄をクリア
    pointsInput.value = '';
});

// リセットボタンがクリックされたときの処理
resetButton.addEventListener('click', () => {
    if (confirm('本当に点数をリセットしますか？')) {
        // 点数を初期値に戻す
        scores = {
            p1: 25000,
            p2: 25000,
            p3: 25000,
            p4: 25000
        };
        // 画面を更新
        updateScores();
    }
});

// 初期表示
updateScores();