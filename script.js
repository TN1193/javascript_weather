
// 緯度・経度（福岡市）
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
        // APIからデータを取得
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('APIエラー');
        }

        const data = await response.json();

        console.log('取得したデータ:', data);

        // 現在の天気情報
        const current = data.current_weather;
        const temp = current.temperature;
        const code = current.weathercode;

        // 天気情報を表示
        iconElem.textContent = 'アイコン';
        textElem.textContent = `天気コード: ${code}`;
        tempElem.textContent = `${temp}℃`;

    } catch (error) {
        console.log(error);
        textElem.textContent = '天気情報を取得できませんでした';
    }
}

// ボタンをクリックしたら実行
btn.addEventListener('click', fetchWeather);
