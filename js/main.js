import {charger_plantes} from "./api.js" // kanfitchiw data 

import {loop_cards} from "./render.js"
import {add_to_plants} from "./state.js" // knakhzno dik data f tablue plants li drna 
import {get_plants} from "./state.js" //kanjiboha kola mra bghina nkhdmo biha 
import {total} from "./render.js" 
import {quantite} from "./render.js"
import {clacule} from "./render.js"
import{total_actif} from "./render.js"
import { modal } from "./render.js"
import { button_ajoute } from "./render.js"
import {modal_open} from "./render.js"

import{button_close} from "./render.js";
import{button_annule} from "./render.js"
import{isvalid_regex} from "./validation.js";
 import{validation_regex} from "./validation.js";
 import{button_submit} from "./render.js";
 import{modal_form} from "./render.js";

 //
 import{nom} from "./render.js";
 import{errore_nom} from "./render.js"
 import{nom_scientifique} from "./render.js"
 import{prix} from "./render.js";
 import{errore_price} from "./render.js";
 import{quantite_input} from "./render.js";
 import {quantite_errore} from "./render.js";
 import{errore_nom_scientifique} from "./render.js";
 import{image} from "./render.js";
 import{errore_pic} from "./render.js";
 import{exposition} from "./render.js"
 import{categorie} from "./render.js"
 import{add_one_palnt} from "./state.js"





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
        
       clacule(data_); // fnnction li drtha f render.js kathsb liya total w hta quantity 
        const test = { 
              category: "test",
              exposition: "test",
              id: 1,
              image : "test",
              name: "test",
              price: 34,
              quantity: "test",
              scientificName: "test",
       }
      add_one_palnt(test);
      console.log(data_.length);
      console.log(data_);
     
        
    }
    catch(error){
        console.error(error);

    }
    
}




try_ ();

// modal open and close 


button_ajoute.addEventListener("click",modal_open);
button_close.addEventListener("click",modal_open);
button_annule.addEventListener("click",modal_open);
      modal_form.addEventListener("submit",(e)=>{
                            e.preventDefault();
        if(!isvalid_regex()) return;
       const plant = { 
              category: categorie.value,
              exposition: exposition.value,
              id: Date.now(),
              image : image.value.trim(),
              name: nom.value.trim(),
              price: prix.value.trim(),
              quantity: quantite.value.trim(),
              scientificName: nom_scientifique.value.trim(),
       }
       
    }
)





