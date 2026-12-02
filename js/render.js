 export const total = document.querySelector("#total");
 
 
 
 
 
 
 export function create_cards(plant){
   
    const card = document.createElement("div");
     card.className=" p-3 rounded-xl shadow border border-gray-200 flex flex-col justify-between"
   
     const imag = document.createElement("img");
     imag.src = plant.image;
     imag.className = "w-full h-40 object-cover rounded-lg mb-3"
     const title = document.createElement("h2");
     title.className = "font-bold  mb-1";
     title.textContent = `${plant.name}`; 
     
     const category = document.createElement("p");
     category.className = "text-sm text-gray-700";
     category.textContent = `Category :${plant.category}`;
     const prix = document.createElement("p");
     prix.className = "text-sm text-gray-700";
     prix.textContent = `Prix: ${plant.price} DH`;
     const quantite = document.createElement("p");
     quantite.className = "text-sm text-gray-700";
     quantite.textContent = `Quantite:${plant.quantity}`;
     const buttons = document.createElement("div")
     buttons.className = "flex gap-2 mt-3";
     
     const modifier_button = document.createElement("button");
     modifier_button.className = "flex-1 py-1.5 rounded-lg text-sm font-medium cursor-pointer bg-green-50 border border-green-600 text-green-800 hover:bg-green-100";
     modifier_button.textContent = "modifier";
     buttons.append(modifier_button);
     const supprime_button= document.createElement("button");
     supprime_button.textContent = "supprime";
     supprime_button.className = "flex-1 py-1.5 rounded-lg text-sm font-medium cursor-pointer bg-red-50 border border-red-400 text-red-700 hover:bg-red-100"
     buttons.append(supprime_button);
     card.append(imag,title,category,prix,quantite,buttons);
     


     return card;

    
 }
 const container = document.querySelector("#plante_cont");

export function loop_cards(plants){
    container.innerHTML = "";
    for(const plant of plants){
        const card_create =  create_cards(plant);
        container.append(card_create);


    }
    
}


// had function lwla cadir create element l kola wahd ka objet hit array lkbria fiha bzf dyal les object 
// mn b3d ndir wahd for of li ghadi dir loop 3la dik data kamla w tb93liha had create_cards 