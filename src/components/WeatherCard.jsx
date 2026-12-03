function WeatherCard({weather}) {
    return (
        <div className="weather_card">
            
            <div className="weather_box">
                <p>Humidity</p>
                <h3>{weather.main.humidity}%</h3>
            </div>
            <div className="weather_box">
                <p>Feels like</p>
                <h3>{weather.main.feels_like}°C</h3>
            </div>
            <div className="weather_box">
                <p>Min temperature</p>
                <h3>{weather.main.temp_min}°C</h3>
            </div>
            <div className="weather_box">
                <p>Max temperature</p>
                <h3>{weather.main.temp_max}°C</h3>
            </div>
            <div className="main_weather">
                <h2>{weather.name}, {weather.sys.country}</h2>
                <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
                alt={weather.weather[0].description}
                />
                <h1>{(weather.main.temp).toFixed(1)}°C</h1>
                <p>{weather.weather[0].description}</p>
            </div>
            <div className="weather_box">
                <p>Wind Speed</p>
                <h3>{weather.wind.speed} m/s</h3>
            </div>
            <div className="weather_box">
                <p>Pressure</p>
                <h3>{weather.main.pressure} hPa</h3>
            </div>
            <div className="weather_box">
                <p>Visibility</p>
                <h3>{weather.visibility/ 1000} km</h3>
            </div>
            <div className="weather_box">
                <p>Cloudiness</p>
                <h3>{weather.clouds.all}%</h3>
            </div>
            
        </div>
    )
}

export default WeatherCard