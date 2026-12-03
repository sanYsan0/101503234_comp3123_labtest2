import {useState,useEffect} from 'react'
import api from "./api.js"
import './App.css'
import WeatherCard from './components/WeatherCard.jsx'

function App() {
  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState("Toronto")
  const [search, setSearch] = useState("Toronto")
  useEffect(() => {
    api.get("/weather", {
      params: {
        q: search,
        appid: import.meta.env.VITE_WEATHER_API_KEY,
        units: "metric"
      }
    })
    .then(response => {
      setWeather(response.data)
    })
    .catch(error => {
      console.log(error)
    })
  }, [search])

  return (
    <div>
      <h1>Weather App</h1>
      <input 
      type="text"
      placeholder='Enter city name'
      value={city}
      onChange={e => setCity(e.target.value)}
       />

       <button onClick={() => setSearch(city)}>
          Search
       </button>
      {weather && <WeatherCard weather={weather} />}
    </div>
  )
}

export default App