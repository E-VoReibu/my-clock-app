function updateClock() {
    // 現在時刻を取得する
    const now = new Date();

    // 時間、分、秒を取り出して、２桁にする
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    // 画面の時計（id="clock"）の文字を書き換える
    const clockElement = document.getElementById('clock');
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}

// １秒ごとにupdateClockを実行する
setInterval(updateClock, 1000);

// 最初の１秒を待たずに、すぐに一回実行する
updateClock();