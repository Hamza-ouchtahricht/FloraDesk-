import {charger_plantes} from "./api.js"

import {loop_cards} from "./render.js"




async function plants_affiche() {
    const replay = await charger_plantes();
    loop_cards(replay);

    
}
plants_affiche();
