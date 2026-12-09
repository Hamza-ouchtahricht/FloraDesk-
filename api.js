
import { celvin, speed, precipit } from "./config.js";

export async function charger_plantes() {
    try {
        const response = await fetch("./data/plants.json")
        if (!response.ok) {
            throw new Error("Erreur HTTP: " + response.status)
        }
        const data = await response.json();
        console.log(data);
        console.log(response.status)
        return data.plants;
    }
    catch (error) {
        console.error("Failed to fetch data:", error.message);
    }
}

export async function metio(ville) {
    if(ville.value === ""){
         celvin.textContent = "";
        speed.textContent = "";
        precipit.textContent ="";
        return;
    } ; // hit fach anhyd select 3la mdina ayrd liya errore dakchi 3lach drt return bach yrj3 fhalo 
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${ville.value}&current=temperature_2m,wind_speed_10m,precipitation`);
        if (!response.ok) {
            console.log(response.status)
            throw new Error("Erreur sur cet api");
        }
        const data_metio = await response.json();
        console.log(data_metio)
        celvin.textContent = `${data_metio.current.temperature_2m}°C`;
        speed.textContent = `Vent :${data_metio.current.wind_speed_10m}  km/h`;
        precipit.textContent = `Précipitations : ${data_metio.current.precipitation} %`;
        return data_metio.current;
    }
    catch (error) {
          celvin.textContent = "";
          speed.textContent = "Erreur météo";
           precipit.textContent = "";
           console.error(error.message)
    }
}


