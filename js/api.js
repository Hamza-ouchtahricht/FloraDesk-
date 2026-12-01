 export async function charger_plantes() {
    try{
        const response = await fetch("./data/plants.json")
        if(!response.ok){
            throw new Error("Erreur HTTP: "+ response.status)
        }
        const data = await response.json()
        console.log(data);
        console.log(response.status)
    }
    catch{
         console.error("Failed to fetch data:", error.message);

    }

}

