# Tout_MZ (Mountyzilla) — Fonctionnalités

Userscript client pour MountyHall, v1.7.53. Liste extraite de `Tout_MZ.user.js`.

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
- Caractéristiques recalculées (moyennes, BP/BM), fatigue optimale, PV/PA, expérience.
- Totaux des compétences/sortilèges et infobulles des talents.
- Lien vers l'Anatrolliseur.
- Mode accéléré Kastar (DLA, PV).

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
- Page Options : menu, vue, interface tactique, SCIZ (JWT et affichages), CdM auto, avertissements.
- Interface Tactique Bricol'Trolls (PJView) : PV, PA, DLA, fatigue, concentration du groupe.
- News MZ, changelog, jubilaires.
- Remplacement des liens MH par les miroirs MZ.
- Sauvegarde des paramètres dans MH en mode intégré.
- API pour scripts tiers (`MZ_Etat`, callbacks d'init).
- Avertissements d'erreur intégrés et logs de debug.
