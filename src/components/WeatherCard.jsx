function WeatherCard({weather}) {
    return (
        <div className="weather_card">
            <h2>{weather.name}</h2>
            <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
            alt={weather.weather[0].description}
            />
            <p>{weather.weather[0].description}</p>

            <p>Temperature: {(weather.main.temp).toFixed(1)}°C</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Feels Like: {weather.main.feels_like}°C</p>
            <p>Min temperature: {weather.main.temp_min}°C</p>
            <p>Max temperature: {weather.main.temp_max}°C</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>
            <p>Pressure: {weather.main.pressure} hPa</p>
            <p>Visibility: {weather.visibility/ 1000} km</p>
            <p>Cloudiness: {weather.clouds.all}%</p>
            <p>Country: {weather.sys.country}</p>
        </div>
    )
}

export default WeatherCard