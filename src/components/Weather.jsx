import React, { useEffect, useRef, useState } from "react";
import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import humidity_icon from "../assets/humidity.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";

const Weather = () => {
  const inputRef = useRef();

  const [weatherData, setWeatherData] = useState(false);

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "11d": rain_icon,
    "11n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };

  const search = async (city) => {
    if (city === "") {
      alert("Enter city name");
      return;
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;

      const response = await fetch(url);
      const data = await response.json();

      if(!response.ok){
        alert(data.message);
        return;
      }
      console.log(data);

      const icon = allIcons[data.weather[0].icon] || clear_icon;

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      setWeatherData(false);
      console.error("error in fetching data");
      
    }
  };

  useEffect(() => {
    search("mumbai");
  }, []);

  return (
    <div className="flex items-center justify-center h-screen bg-[#e2d4ff]">
      <div className="w-fit flex flex-col items-center p-8 rounded-2xl bg-gradient-to-r from-blue-800 to-purple-800">
        <div className="search-bar flex items-center gap-4 mb-4">
          <input
            className="outline-none text-lg bg-white rounded-full shadow-lg p-2"
            type="text"
            placeholder="Search"
            ref={inputRef}
          />
          <div
            onClick={() => search(inputRef.current.value)}
            className="p-4 bg-blue-200 rounded-full"
          >
            <img className="h-4 w-4 cursor-pointer" src={search_icon} alt="" />
          </div>
        </div>

        {weatherData ? (
          <>
            <img
              className="weather-icon"
              src={weatherData.icon}
              alt="Clear Icon"
            />
            <p className="text-7xl text-white font-poppins">
              {weatherData.temperature} °c
            </p>
            <p className="text-4xl text-white font-poppins">
              {weatherData.location}
            </p>

            <div className="Weather-data w-full flex justify-between gap-16 mt-10 text-white">
              <div className="weather-data-col">
                <img className="h-8 w-8" src={humidity_icon} alt="" />
                <div>
                  <p>{weatherData.humidity} %</p>
                  <span>Humidity</span>
                </div>
              </div>

              <div className="weather-data-col">
                <img className="h-8 w-8" src={wind_icon} alt="" />
                <div>
                  <p>{weatherData.windSpeed} Km/h</p>
                  <span>Wind Speed</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default Weather;
