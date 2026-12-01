// 緯度・経度
const latitude = xxxxxxxxxxxx;
const longitude = xxxxxxxxxxxx;

// Open-MeteoのAPI URL
const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

// 要素の取得
const btn = document.getElementById('get-weather-btn');
const iconElem = document.getElementById('weather-icon');
const textElem = document.getElementById('weather-text');
const tempElem = document.getElementById('temperature');


// 天気情報を取得する関数
async function fetchWeather() {
    console.log('天気情報を取得中...');
    
    // APIからデータを取得
    const response = await fetch(apiUrl);
    const data = await response.json();
    
    // コンソールでデータを確認
    console.log('取得したデータ:', data);
    console.log('現在の天気情報:', data.current_weather);
    console.log('気温:', data.current_weather.temperature);
    console.log('天気コード:', data.current_weather.weathercode);
}

    const current = data.current_weather;
    const temp = current.temperature; // 気温
    const code = current.weathercode; // 天気コード
    

    iconElem.textContent = 'アイコン';
    textElem.textContent = `天気コード: ${code}`;
    tempElem.textContent = `${temp}℃`;


// ボタンをクリックしたら実行
btn.addEventListener('click', fetchWeather);