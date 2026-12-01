 export function create_cards(plant){
   
    const card = document.createElement("div");
    card.classList.add("bg-white");
     const imag = document.createElement("imag");
     const title = document.createElement("h2");
     title.textContent = `${plant.name}`;
     
     const category = document.createElement("p");
     category.textContent = `Category :${plant.category}`;
     const prix = document.createElement("p");
     prix.textContent = `Prix:${plant.price}`;
     const quantite = document.createElement("p");
     quantite.textContent = `Quantite:${plant.quantity}`;
     const modifier_button = document.createElement("button");
     modifier_button.textContent = "modifier";
     const supprime_button= document.createElement("button");
     supprime_button.textContent = "supprime";
     card.append(title,category,prix,quantite,modifier_button,supprime_button);
     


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