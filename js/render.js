 export const total = document.querySelector("#total");
 export const quantite = document.querySelector("#quantite");
 export const total_actif = document.querySelector("#total_actif");
 export const modal = document.querySelector("#modale");
 export const button_ajoute = document.querySelector("#ajoute_plan");
 export const button_close = document.querySelector("#fermer_modale");
 export const button_annule = document.querySelector("#annuler_modale");
 export const nom = document.querySelector("#nom");
 export const errore_nom= document.querySelector("#errore_nom");
 export const button_submit = document.querySelector("#button_submit");
 export const modal_form = document.querySelector("#plant_form");
 export const nom_scientifique = document.querySelector("#nom_scientifique");
 export const prix = document.querySelector("#prix");
 export const errore_price = document.querySelector("#errore_price");
 export const quantite_errore = document.querySelector("#quantite_errore");
 export const quantite_input = document.querySelector("#quantite_input");
 export const errore_nom_scientifique = document.querySelector("#errore_nom_scientifique");
 export const image=document.querySelector("#image");
 export const errore_pic = document.querySelector("#errore_pic");
 export const exposition = document.querySelector("#exposition");
 export const categorie = document.querySelector("#categorie");
 export const modal_container = document.querySelector("#plante_cont");
 export const category_select = document.querySelector("#category");
 export const search_input = document.querySelector("#search_input");
 export const ville = document.querySelector("#ville");
 export const celvin = document.querySelector("#celvin");
 export const speed = document.querySelector("#speed");
 export const precipit = document.querySelector("#precipit");





 
 
 
 

 export function create_cards(data_){
   
    const card = document.createElement("div");
     card.className=" p-3 rounded-xl shadow border border-gray-200 flex flex-col justify-between "
  
    card.dataset.id = data_.id;
   
     const imag = document.createElement("img");
     imag.src = data_.image || "assets/images/aucent.jpg";
     imag.className = "w-full h-40 object-cover rounded-lg mb-3"
     const title = document.createElement("h2");
     title.className = "font-bold  mb-1";
     title.textContent = `${data_.name}`; 
     const scientific_name = document.createElement("p");
     scientific_name.textContent = data_.scientificName;
     scientific_name.className = "text-sm text-gray-700"
     const category = document.createElement("p");
     category.className = "text-sm text-gray-700";
     category.textContent = `Category :${data_.category}`;
     const exposition_ = document.createElement("p");
     exposition_.textContent = data_.exposition;
     exposition_.className = "text-sm text-gray-700";


     const prix = document.createElement("p");
     prix.className = "text-sm text-gray-700";
     prix.textContent = `Prix: ${data_.price} DH`;
     const quantite = document.createElement("p");
     quantite.className = "text-sm text-gray-700";
     quantite.textContent = `Quantite:${data_.quantity}`;
     const buttons = document.createElement("div")
     buttons.className = "flex gap-2 mt-3";
     
     const modifier_button = document.createElement("button");
     modifier_button.className = "flex-1 py-1.5 rounded-lg text-sm font-medium cursor-pointer bg-green-50 border border-green-600 text-green-800 hover:bg-green-100 modify";
     modifier_button.textContent = "modifier";
     buttons.append(modifier_button);
     const supprime_button= document.createElement("button");
     supprime_button.textContent = "supprime";
     supprime_button.className = "flex-1 py-1.5 rounded-lg text-sm font-medium cursor-pointer bg-red-50 border border-red-400 text-red-700 hover:bg-red-100 supprime "
     buttons.append(supprime_button);
     card.append(imag,title,scientific_name,category,exposition_,prix,quantite,buttons);
     if(data_.quantity<=5){
        const red_point = document.createElement("div");
        red_point.textContent = "Stock critique";
        red_point.className = "bg-red-800   absolute  text-white  font-medium border border-red-400 rounded-lg"
        card.append(red_point);
        
     }

  
     return card;

    
 }

 
 const container = document.querySelector("#plante_cont");

export function loop_cards(data_){
    container.innerHTML = "";
    for(const plant of data_){
        const card_create =  create_cards(plant);
        container.append(card_create);
   
        

        
    
  
}

}
 

export function clacule (plants){
      let capital = plants.reduce((sum,product) => sum + Number(product.price * product.quantity),0);
       total.textContent = `${capital}DH`;
       let quantite_total = plants.reduce((sum,product) => sum + Number(product.quantity),0);
       console.log(quantite_total);
       quantite.textContent = `${quantite_total} unites`;
      const val = plants.filter((plan)=> plan.quantity>0);
       total_actif.textContent = `${val.length} especes`;

      console.log(val.length);
       // hna ba9i khasni hsb nbtat li 3ndi ila kant fquantity dyalha zero kahsni manhsbhach 

        
}

// had function lwla cadir create element l kola wahd ka objet hit array lkbria fiha bzf dyal les object 
// mn b3d ndir wahd for of li ghadi dir loop 3la dik data kamla w tb93liha had create_cards 


export function modal_open(){
    modal.classList.toggle("hidden");

}

 


 
      

