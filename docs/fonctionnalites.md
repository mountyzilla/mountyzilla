# Tout_MZ (Mountyzilla) — Fonctionnalités

Userscript client pour MountyHall, v1.7.53. Liste extraite de `Tout_MZ.user.js`.

Légende : ✅ = déjà porté dans la v2 (`src/`) ; 🆕 = fonctionnalité nouvelle, absente de la v1.

## Vue
- Colonnes ajoutées : niveau des monstres, PV/PA des trolls, distance.
- Filtres : nom, X/Y/N min/max, niveau, famille, service des lieux, Gowaps apprivoisés/sauvages, flous, engagés, hors mission, regroupement Gowaps/Gnus.
- Couleurs de diplomatie (trolls, guildes, monstres, mythiques).
- CdM des monstres en popup (cache, envoi serveur, attente de réponse).
- Surlignage des monstres à faible nombre de CdM.
- Surlignage des objets aux mêmes coordonnées (XYN).
- Analyse tactique au survol : toucher, esquive parfaite, critique, dégâts, portée.
- Boutons PV/PA des trolls et copie d'un bloc de vue.
- Vues externes : Cube MZ, vue 2D Gorzak, CCM, Gloumfs 2D/3D, Grouky.
- Données SCIZ : événements, bestiaire, trésors, champignons, trolls, pièges, portails.

## Combat / CdM
- Récupération et envoi des CdM à la base MountyZilla (auto ou bouton).
- Lecture des messages du bot (Attaquant, Défenseur, Identification…) pour enregistrer les caracs des monstres.
- Tableau de caracs des monstres : PV restants, RM/MM, pouvoirs, blessures, dégâts.
- Calcul des PX par niveau (troll et monstre).
- AM : calcul des PV à sacrifier pour rejouer tout de suite.

## Équipement / Compos
- Tanière : infos EM des composants et champignons (mois), carats/UM des minerais et totaux.
- Infobulles EM et enchantement sur les composants.
- Suivi des enchantements : composants requis, enchanteur, équipement en cours.
- Équipement des Gowaps : composants, EM, mois des champignons, enchantements.
- Caractéristiques estimées des objets (base, renfort, mithril).

## Déplacements
- Validation des DE et TP : contrôle de la destination, alerte trous.
- Ordres des Gowaps : carte des trajets avec points intermédiaires.
- Page des suivants : ordres, vue compressée, trésors uniques.
- Carte des destinations de téléporteurs.

## Missions
- Suivi des missions et de leurs étapes/cibles.
- Nettoyage des missions terminées, marquage des cibles dans la vue.

## Profil
- ✅ Caractéristiques : moyenne dans la colonne Total, fatigue optimale, durée de blessure, compensation et marge de tour.
- ✅ Description : nombre de jours dans le hall ; liens « Lieux à proximité » et « MappyTroll ».
- ✅ Expérience : niveau de cible minimal et PX restants (petite ligne), PI par jour, jours par meurtre et par mort.
- ✅ Totaux des compétences/sortilèges et effets des talents en lignes de détail (sans survol, mobile compris).
- ✅ Lien vers l'Anatrolliseur, compétences et sortilèges compris.
- ✅ Mode accéléré Kastar (DLA, PV), forcé par le mode développeur.

## Malus / Mouches
- Résumé des malus/bonus, décumul, tri des caracs.
- Effets des mouches, détail masquable.

## Diplomatie
- Groupes de diplomatie : trolls, guildes, monstres, mots-clés.
- Couleurs appliquées à la vue, gestion de deux guildes.

## Interface / Divers
- Menu d'accès rapide configurable (icône + liens).
- Compte à rebours de DLA (volet, titre, favicon) et confirmation de décalage de DLA.
- Alerte du prochain Mundidey.
- ✅ Page Options : rendu générique des schémas déclarés, un bloc repliable, bouton Sauvegarder et option d'avertissements ; menu, vue, interface tactique, SCIZ et CdM auto restent à porter.
- Interface Tactique Bricol'Trolls (PJView) : PV, PA, DLA, fatigue, concentration du groupe.
- News MZ, changelog, jubilaires.
- Remplacement des liens MH par les miroirs MZ.
- Sauvegarde des paramètres dans MH en mode intégré.
- API pour scripts tiers (`MZ_Etat`, callbacks d'init).
- ✅ Avertissements d'erreur intégrés et logs de debug.

## Ajouts v2
- 🆕 Mode développeur, réservé aux trolls mainteneurs : interrupteur des affichages expérimentaux (par exemple une table réservée à une autre race).
- 🆕 Options de mot de passe : hachage `md5` (compatible v1), `sha-1`, `sha-256` ou `sha-512` à l'enregistrement ; un champ vide conserve la valeur stockée.
- 🆕 Options de liste : le développeur déclare `oneOf` (choix unique) ou `anyOf` (choix multiple) ; la page rend une liste déroulante simple ou multiple.
- 🆕 Stockage isolé sous le préfixe `v2.`, permettant à la v1 et à la v2 de tourner côte à côte.
- 🆕 Instantané de la vue extrait par troll sous `v2.<troll>.vue` : lignes en données brutes (sans HTML), horodatées par `extractionDate`, utilisables par les autres pages.
