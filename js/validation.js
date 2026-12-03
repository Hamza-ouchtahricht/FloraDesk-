 import{nom} from "./render.js";
 import{errore_nom} from "./render.js"
 import{nom_scientifique} from "./render.js"
 import{prix} from "./render.js";
 import{errore_price} from "./render.js";
 
 export function validation_regex (name) {
     let valid_nom = /^[A-Za-zÀ-ÿ0-9\s'’-]{2,50}$/;

    
     return (valid_nom.test(name));

 }
 export function validation_reg_price (name) {
     let valid_price =/^\d+(\.\d{1,2})?$/;;

    
     return (valid_price.test(name));

 }


 export function isvalid_regex(){
     if(!validation_regex(nom.value)){
         errore_nom.textContent = "Le nom doit contenir entre 2 et 50 caractères";
 
     } 
     if(validation_regex(nom.value)){
         errore_nom.textContent = "";
     }
     if(!validation_reg_price(prix.value)){
        errore_price.textContent= "password incorrect";
        
     }

 }
 



//lkhasni njib dok element dyal dom mn reder.js w ndir lihom regex hna 
