let plants = [];

export function add_to_plants(data){
    plants = data;
}

export function get_plants(){
    return plants;
}
// function li khasni ndirha bach n9dr nzid planet
export function add_one_palnt(plant){
    plants.push(plant);
}
