import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox.jsx";
import {useState} from "react";
export default function WeatherApp(){

    const [weatherInfo, setWeatherInfo] = useState({
        

    city:"Delhi",
    feelsLike: 30.14,
    humidity: 13,
    temp: 32.44,
    tempMax: 32.44,
    tempMin: 32.44,
    weather: "clear sky",

             

    });



let updateInfo = (result) => {

        setWeatherInfo(result);
}

    return (
        <div style={{textAlign:"center"}}>
            <h2>Weather App by delta</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
};