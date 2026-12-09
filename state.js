
let plants = [];

export function add_to_plants(data) {
    plants = data;
}

export function get_plants() {
    return plants;
}

export function add_one_palnt(plant) {
    plants.push(plant);
}
export function clacule(plants) {
    let capital = plants.reduce((sum, product) => sum + Number(product.price * product.quantity), 0);
    total.textContent = `${capital}DH`;
    let quantite_total = plants.reduce((sum, product) => sum + Number(product.quantity), 0);
    console.log(quantite_total);
    quantite.textContent = `${quantite_total} unites`;
    const val = plants.filter((plan) => plan.quantity > 0);
    total_actif.textContent = `${val.length} especes`;

    console.log(val.length);
}

export function delet_data(id) {
    plants = plants.filter((plan) =>
        plan.id != id)
}

export function filter_par_categotie(categorie) {
    if (categorie === "all") {
        return plants;
    }

    const liste = [];
    for (const plant of plants) {
        if (plant.category === categorie) {
            liste.push(plant)
        }
    }
    return liste;
}