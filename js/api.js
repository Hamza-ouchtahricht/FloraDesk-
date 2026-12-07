 export async function charger_plantes() {
    try{
        const response = await fetch("./data/plants.json")
        if(!response.ok){
            throw new Error("Erreur HTTP: "+ response.status)
        }
        const data = await response.json();
    // hna khasni ndir l data return 
        console.log(data);
        console.log(response.status)
        return data.plants;  //.plants howa l key li kayn f json khasna ndiro had .plants bach y3tina dik data 
    }
    catch(error){
          console.error("Failed to fetch data:", error.message);

     }

}


 export const celvin = document.querySelector("#celvin");
 export const speed = document.querySelector("#speed");
 export const precipit = document.querySelector("#precipit");


export async function metio(ville) {

    try {
          const response = await fetch(`https://api.open-meteo.com/v1/forecast?${ville.value}&current=temperature_2m,wind_speed_10m,precipitation`);
         if(!response.ok){
            console.log(response.status)
             throw new Error("Erreur sur cet api");
             
          }
          const data_metio = await response.json() ;
                 console.log(data_metio)
                 celvin.textContent = `${data_metio.current.temperature_2m}°C`;
                  speed.textContent =  `Vent :${data_metio.current.wind_speed_10m}  km/h`;
                  precipit.textContent = `Précipitations : ${data_metio.current.precipitation} %`;
                return data_metio.current;
      }
      catch(error){ console.error(error)


      }
    
  }



