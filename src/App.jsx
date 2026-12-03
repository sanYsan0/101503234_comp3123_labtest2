import {useState,useEffect} from 'react'
import api from "./api.js"
import './App.css'
import WeatherCard from './components/WeatherCard.jsx'
import {from} from "rxjs"

function App() {
  const [weather, setWeather] = useState(null)
  const [city, setCity] = useState("Toronto")
  const [search, setSearch] = useState("Toronto")
  const [error, setError] = useState("")
  useEffect(() => {
    const weatherObservable = from (api.get("/weather", {
      params: {
        q: search,
        appid: import.meta.env.VITE_WEATHER_API_KEY,
        units: "metric"
      }
    }))
    const subscription = weatherObservable.subscribe({
      next: response => {
        setWeather(response.data)
        setError("")
      },
      error: error => {
        console.log(error)
        setError("Unable to find weather information.")
        setWeather(null)
      }
})

return () => subscription.unsubscribe()
}, [search])

  return (
    <div className='weather_app'>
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
       {error && <p>{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    </div>
  )
}

export default App