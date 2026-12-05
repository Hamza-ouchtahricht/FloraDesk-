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
 import{modal_container} from "./render.js"
 import  {delet_data} from "./state.js"
 import {category_select} from "./render.js"
 import { filter_par_categotie } from "./state.js"






// loop_cards(data_);
                  // hadi knt hatha wst try db khrjtha hit khasni ndir edit 3la had daata ldakhl 
async function try_ () {
    try{
        const data_ = await charger_plantes()
        add_to_plants(data_);
        console.log(get_plants().length); 
        loop_cards(get_plants());
        
       clacule(get_plants()); // fnnction li drtha f render.js kathsb liya total w hta quantity 
      
      ;
     
      
     
        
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
              id:String(Date.now()),
              image : image.value,
              name: nom.value,
              price: Number(prix.value),
              quantity: Number(quantite_input.value),
              scientificName: nom_scientifique.value,
             
         
       }
       add_one_palnt(plant); /// add one plant hiya li kadir push 
       loop_cards( get_plants());
        // kan3iyto 3la loop card bach tzad card jdida li zdna 
       
       
       
      modal_form.reset();
      clacule( get_plants());
      modal_open();  

       
    }
    
)

//db khasni ndir modfier w supprime l data ila drt click 3la supprime tsuprima 
//andir wahd add event lstner 3la card kamla li katzad 
//wghadi ndir wahd target dyal closest suprimer button 
//ila drt 3lih click dik card kolha thyd 
console.log(modal_container);
modal_container.addEventListener("click",(e)=>{
  const target_card = e.target.closest("[data-id]") // closest katakhd selector dyal css 
   if(!target_card)return;
  if(e.target.closest(".supprime")){
   const ask = confirm("Supprimer cette plante ?")
   if(ask === false) return;
    //  target_card.remove(modal_container) //had remove kadir Gha remove mn html ama data ba9ya 
     delet_data(target_card.dataset.id)
     console.log(target_card.dataset.id);
     loop_cards(get_plants())
      clacule(get_plants())
  
  }
  //hna khasni ndir modifier hta hiya walakin khasni nsawb liha modal dyalha li ghadi thl fach ncliki 3liha 
 }

 )

category_select.addEventListener("change",()=>{


  const liste =  filter_par_categotie(category_select.value)
  loop_cards(liste);
  console.log(liste)
}
);





