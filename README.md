# 🌿 FloraDesk

Application web de gestion d'inventaire de plantes. Elle permet de consulter, ajouter, modifier, supprimer, rechercher et trier des plantes, avec un tableau de bord dynamique et une intégration météo en temps réel.


## ✨ Fonctionnalités

- ✅ **CRUD complet** : ajout, modification, suppression et affichage des plantes
- 📊 **Tableau de bord dynamique** : total de l'inventaire, quantité globale, références actives
- 🔍 **Recherche** par nom ou nom scientifique
- 🗂️ **Filtrage** par catégorie
- ↕️ **Tri** par quantité, prix ou nom (croissant / décroissant)
- ⚠️ **Alerte stock critique** (quantité ≤ 5)
- 🌤️ **Intégration météo** via l'API Open-Meteo (température, vent, précipitations)
- 📱 **Interface responsive** (mobile, tablette, desktop)
- 🛡️ **Validation des formulaires** avec regex
- 🚫 **Message "Aucune plante trouvée"** quand la recherche ne donne aucun résultat

---

## 🛠️ Technologies utilisées

| Technologie | Rôle |
|-------------|------|
| **HTML5** | Structure des pages |
| **Tailwind CSS** | Design responsive et moderne |
| **JavaScript (ES Modules)** | Logique, DOM, fetch, async/await |
| **JSON** | Source de données des plantes |
| **API Open-Meteo** | Données météo |
| **Font Awesome** | Icônes |

---

## 📁 Structure du projet

FloraDesk/
│
├── index.html # Page principale
├── main.js # Point d'entrée (orchestrateur)
│
├── js/
│ ├── api.js # Appels réseau (fetch)
│ ├── config.js # Sélecteurs DOM centralisés
│ ├── state.js # Gestion de l'état (CRUD)
│ ├── render.js # Affichage (cartes, stats, modal)
│ └── validation.js # Validation des formulaires
│
├── data/
│ └── plants.json # Source de données
│
└── assets/
└── images/ # Images et logo

 Utilisation
Ajouter une plante : cliquer sur le bouton "Ajouter une plante", remplir le formulaire, puis valider.

Modifier une plante : cliquer sur "modifier" sur la carte, changer les informations, puis valider.

Supprimer une plante : cliquer sur "supprime", confirmer la suppression.

Rechercher : taper dans la barre de recherche (par nom ou nom scientifique).

Filtrer : choisir une catégorie dans le menu déroulant.

Trier : choisir un critère de tri (quantité, prix, nom).

Météo : sélectionner une ville pour afficher la météo actuelle.
Architecture
Le projet suit le principe de séparation des responsabilités (Separation of Concerns) :

config.js : centralise tous les sélecteurs DOM (évite la répétition de querySelector).

api.js : gère les appels réseau (fetch vers plants.json et l'API météo).

state.js : contient l'état de l'application (tableau plants) et les fonctions CRUD.

render.js : gère l'affichage (création de cartes, statistiques, ouverture/fermeture du modal).

validation.js : valide les champs du formulaire avec des regex.

main.js : orchestre le tout (imports, event listeners, coordination).


