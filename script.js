
// 緯度・経度
const latitude = 33.59;
const longitude = 130.40;

// Open-MeteoのAPI URL
const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

// 要素の取得
const btn = document.getElementById('get-weather-btn');
const iconElem = document.getElementById('weather-icon');
const textElem = document.getElementById('weather-text');
const tempElem = document.getElementById('temperature');

// 天気情報を取得する関数
async function fetchWeather() {

    textElem.textContent = '取得中...';

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('APIエラー');
        }

        const data = await response.json();

        const current = data.current_weather;
        const temp = current.temperature;
        const code = current.weathercode;

        // 天気によってアイコンを変更
        if (code === 0) {
            iconElem.textContent = '☀️';
            textElem.textContent = '晴れ';

        } else if (code === 1 || code === 2) {
            iconElem.textContent = '🌤️';
            textElem.textContent = '晴れ時々曇り';

        } else if (code === 3) {
            iconElem.textContent = '☁️';
            textElem.textContent = '曇り';

        } else if (code === 45 || code === 48) {
            iconElem.textContent = '🌫️';
            textElem.textContent = '霧';

        } else if (code >= 51 && code <= 67) {
            iconElem.textContent = '🌧️';
            textElem.textContent = '雨';

        } else if (code >= 71 && code <= 77) {
            iconElem.textContent = '❄️';
            textElem.textContent = '雪';

        } else if (code >= 80 && code <= 82) {
            iconElem.textContent = '🌧️';
            textElem.textContent = 'にわか雨';

        } else if (code === 85 || code === 86) {
            iconElem.textContent = '🌨️';
            textElem.textContent = '雪';

        } else if (code >= 95) {
            iconElem.textContent = '⛈️';
            textElem.textContent = '雷雨';

        } else {
            iconElem.textContent = '？';
            textElem.textContent = '不明';
        }

        // 気温を表示
        tempElem.textContent = `${temp}℃`;

    } catch (error) {
        console.log(error);
        iconElem.textContent = '？';
        textElem.textContent = '取得できませんでした';
        tempElem.textContent = '--℃';
    }
}

// ボタンをクリックしたら実行
btn.addEventListener('click', fetchWeather);
