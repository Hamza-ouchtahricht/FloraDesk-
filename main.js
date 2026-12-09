
import { charger_plantes } from "./api.js"
import { loop_cards } from "./render.js"
import { add_to_plants } from "./state.js"
import { get_plants } from "./state.js"
import { clacule } from "./state.js"
import { button_ajoute } from "./config.js"
import { modal_open } from "./render.js"
import { button_close } from "./config.js";
import { button_annule } from "./config.js"
import { isvalid_regex } from "./validation.js";
import { modal_form } from "./config.js";
import { nom } from "./config.js";
import { nom_scientifique } from "./config.js"
import { prix } from "./config.js";
import { quantite_input } from "./config.js";
import { image } from "./config.js";
import { exposition } from "./config.js"
import { categorie } from "./config.js"
import { add_one_palnt } from "./state.js"
import { modal_container } from "./config.js"
import { delet_data } from "./state.js"
import { category_select } from "./config.js"
import { filter_par_categotie } from "./state.js"
import { metio } from "./api.js"
import { ville } from "./config.js"
import { search_input } from "./config.js";
import { no_results } from "./config.js";



async function try_() {
    try {
        const data_ = await charger_plantes()
        add_to_plants(data_);
        console.log(get_plants().length);
        loop_cards(get_plants());
        clacule(get_plants());
    }
    catch (error) {
        console.error(error);
    }
}

try_();

// modal open and close

button_ajoute.addEventListener("click", modal_open);
button_close.addEventListener("click", modal_open);
button_annule.addEventListener("click", modal_open);
modal_form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isvalid_regex()) return;
    const plant = {
        category: categorie.value,
        exposition: exposition.value,
        id: String(Date.now()),
        image: image.value,
        name: nom.value,
        price: Number(prix.value),
        quantity: Number(quantite_input.value),
        scientificName: nom_scientifique.value,
    }
    add_one_palnt(plant);
    loop_cards(get_plants());
    modal_form.reset();
    clacule(get_plants());
    modal_open();
})

console.log(modal_container);
modal_container.addEventListener("click", (e) => {
    const target_card = e.target.closest("[data-id]")
    if (!target_card) return;
    if (e.target.closest(".supprime")) {
        const ask = confirm("Supprimer cette plante ?")
        if (ask === false) return;
        delet_data(target_card.dataset.id)
        loop_cards(get_plants())
        clacule(get_plants())
    }
    if (e.target.closest(".modify")) {
        const id = target_card.dataset.id
        modal_open()
        console.log(target_card);
    }
})

category_select.addEventListener("change", () => {
    const liste = filter_par_categotie(category_select.value)
    loop_cards(liste);
    console.log(liste)
});



search_input.addEventListener("input", e => {
    const value = search_input.value.trim().toLowerCase();
    if (value === "") {
       no_results.classList.add("hidden")
        loop_cards(get_plants());
        return;
    }
    let filter = get_plants().filter(item => {
        const name = item.name.toLowerCase().includes(value);
        const scname = item.scientificName.toLowerCase().includes(value)
        return name || scname;
    })
    no_results.classList.toggle("hidden", filter.length > 0);

    loop_cards(filter)
})

const sort_select = document.querySelector("#sort");

sort_select.addEventListener("change", () => {
    if (sort_select.value === "quantite_croissante") {
        get_plants().sort(function (a, b) { return b.quantity - a.quantity })
        loop_cards(get_plants());
    }
    if (sort_select.value === "quantite_decroissante") {
        get_plants().sort(function (a, b) { return a.quantity - b.quantity })
        loop_cards(get_plants());
    }
    if (sort_select.value === "prix_croissant") {
        get_plants().sort(function (a, b) { return b.price - a.price })
        loop_cards(get_plants());
    }
    if (sort_select.value === "Prix_décroissant") {
        get_plants().sort(function (a, b) { return a.price - b.price })
        loop_cards(get_plants());
    }
    if (sort_select.value === "nom_az") {
        get_plants().sort((a, b) => a.name.localeCompare(b.name));
        loop_cards(get_plants());
    }
    if (sort_select.value === "nom_za") {
        get_plants().sort((a, b) => b.name.localeCompare(a.name));
        loop_cards(get_plants());
    }
})

ville.addEventListener("change", () =>
    metio(ville)
)