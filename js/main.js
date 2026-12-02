import {charger_plantes} from "./api.js" // kanfitchiw data 

import {loop_cards} from "./render.js"
import {add_to_plants} from "./state.js" // knakhzno dik data f tablue plants li drna 
import {get_plants} from "./state.js" //kanjiboha kola mra bghina nkhdmo biha 
import {total} from "./render.js" 





async function plants_affiche() {
    const replay = await charger_plantes();
    loop_cards(replay);

    
}
plants_affiche();


async function try_ () {
    try{
        const data_ = await charger_plantes();
        add_to_plants(data_);
        console.log(get_plants().length); 
        // for(let dat of data_){
        //     let price = Number(dat.price);
        //     let quantite = Number(dat.quantity);
        //     let sali = price * quantite;
        //     console.log(sali);
        // } 
        
       let valur = data_.reduce((sum,product) => sum+ Number(product.price * product.quantity),0);
       total.textContent = `${valur}DH`;
     
        
    }
    catch(error){
        console.error(error);

    }
    
}




try_ ();

