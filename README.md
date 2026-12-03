Weather App

Project Description
- This is  a weather application made with React. Users can search for a city and check the current weather. The default city is Toronto.

Fratures
- Search weather by city name
- Display current temperature
- Display weather description and icon
- Display minimum and maximum temperature
- Display humidity and feels like temperature
- Display wind speed, pressure, visibility, and cloudiness
- Show an error message when a city is not found

Technologies Used
- React
- Vite
- JavaScript
- CSS
- Axios
- RxJS
- OpenWeatherMap API
- GitHib
- Vercel

Installation and Setup
- Clone the GitHub repository
- Run npm install to install the packages
- Create a .env file in the project folder
-  Add your OpenWeatherMap API key VITE_WEATHER_API_KEY=your_api_key
- Run npm run dev to start the application

Weather API
- I used the OpenWeatherMap API to get current weather data.

- API URL: https://api.openweathermap.org/data/2.5/weather

- I used Axios to get data from the API and RxJS to handle the API response. The temperature is displayed in Celcius

UI Design
- I used CSS Grid to place the weather information around the current temperature. I used a light blue background and white boxes to make the application simple and easy to read

Deployment
- The application is deployed on Vercel

- Live Website: https://101503234-comp3123-labtest2.vercel.app

- GitHib Repository: https://github.com/sanYsan0/101503234_comp3123_labtest2

Screenshots
- Toronto Weather(toronto.png)
![Toronto](screenshots/toronto.png)
- Seoul Weather(seoul.png)
![Seoul](screenshots/seoul.png)
- Error Message(error.png)
![Error](screenshots/error.png)

Notes
- The API key is not included in the GitHub repository. Users need their own API key to run the application locally