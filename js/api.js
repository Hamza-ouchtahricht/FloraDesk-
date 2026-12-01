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

