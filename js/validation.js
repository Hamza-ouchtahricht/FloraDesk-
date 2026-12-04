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

 export function validation_regex (name) {
     let valid_nom = /^[A-Za-zÀ-ÿ0-9\s'’-]{2,50}$/;

    
     return (valid_nom.test(name));

 }
 export function validation_reg_price (name) {
     let valid_price =/^\d+(\.\d{1,2})?$/;

    
     return (valid_price.test(name));

 }
 export function validation_reg_quantity (name) {
     let valid_quantity =/^\d+$/;

    
     return (valid_quantity.test(name));

 }
 export function validation_regex_picture(name){
    let valid_picture =/^(https?:\/\/.+)?$/;
    return (valid_picture.test(name));
 }

 
 export function isvalid_regex(){
     let valid = true;
     if(!validation_regex(nom.value)){
         errore_nom.textContent = "Le nom doit contenir entre 2 et 50 caractères";
         valid = false;
 
     } 
     if(validation_regex(nom.value)){
         errore_nom.textContent = "";
         
     }
     if(!validation_regex(nom_scientifique.value)){
        errore_nom_scientifique.textContent ="Le nom scientifique doit contenir entre 2 et 50 caractères"
        valid = false;


     }
     if(validation_regex(nom_scientifique.value)){
        errore_nom_scientifique.textContent = "";
        
     }
     if(!validation_reg_price(prix.value)){
        errore_price.textContent= "prix incorrect";
        valid = false;
        
     }
     if(validation_reg_price(prix.value)){
        errore_price.textContent= "";
        

     }
      if(!validation_reg_quantity(quantite_input.value)){
        quantite_errore.textContent = "quantite invalid"
        valid = false;

     }
     if(validation_reg_quantity(quantite_input.value)){
        quantite_errore.textContent = "";
        
     }
     if(!validation_regex_picture(image.value)){
        errore_pic.textContent ="errore picture"
        valid = false;
        
     }
     if(validation_regex_picture(image.value)){
        errore_pic.textContent = "";
        
     }
    return valid;
 }
 



//lkhasni njib dok element dyal dom mn reder.js w ndir lihom regex hna 
