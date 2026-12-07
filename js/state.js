



let plants = []; 

export function add_to_plants(data){
    plants = data;
}

export function get_plants(){       //kadir return l plants 
    return plants;
}
// function li khasni ndirha bach n9dr nzid planet
export function add_one_palnt(plant){
    plants.push(plant);
}

export function delet_data (id){
    plants = plants.filter((plan)=>
    plan.id != id)
      
}
// function dyal filter kahsni ndir fiha liste ka tablue jdid ndir mno filter l data bla man9is data li khdam biha 
export function filter_par_categotie(categorie){
    if(categorie === "all"){
        return plants;
    }
    
        const liste = [];
        for(const plant of plants){
            if(plant.category === categorie){
                liste.push(plant)
            }
            
        
    }
     return liste ;
   
}


