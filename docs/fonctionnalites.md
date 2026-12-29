# Tout_MZ (Mountyzilla) — Fonctionnalités

Userscript client pour MountyHall, v1.7.53. Liste extraite de `Tout_MZ.user.js`.

Légende : ✅ = déjà porté dans la v2 (`src/`) ; 🟨 = en cours de portage ; 🟥 = abandonné ; 🆕 = fonctionnalité nouvelle, absente de la v1.

## Vue
- 🟨 Colonnes ajoutées : colonne Niv. des monstres portée ; distance reste à porter.
- 🟥 Colonnes PV/PA des trolls injectées par Bricol'Troll : abandonnées ; remplacement ultérieur par une injection en ligne depuis `enrich`, sans ajout de colonne.
- Filtres : nom, X/Y/N min/max, niveau, famille, service des lieux, Gowaps apprivoisés/sauvages, flous, engagés, hors mission, regroupement Gowaps/Gnus.
- Couleurs de diplomatie (trolls, guildes, monstres, mythiques).
- ✅ CdM des monstres en popup (cache, colonne Niv., PX estimés, blessure et date, mode) et bloc repliable sur la fiche monstre (`MonsterView`) ; envoi des CdM depuis les résultats de compétence/talent (auto par défaut ou bouton) et les messages du bot (bouton manuel), avec invalidation du cache après envoi ; récupération par lots (500 maximum par requête) avec proposition de demander les monstres restants quand la vue n'est pas couverte par le cache.
- Surlignage des monstres à faible nombre de CdM.
- Surlignage des objets aux mêmes coordonnées (XYN).
- ✅ Analyse tactique dans la popup CdM : toucher, esquive parfaite, critique, dégâts, portée (à partir de l'instantané du profil).
- 🟥 Boutons PV/PA des trolls injectés par Bricol'Troll : abandonnés ; remplacement ultérieur par une injection en ligne depuis `enrich`, sans ajout de colonne.
- Copie d'un bloc de vue.
- Vues externes : Cube MZ, vue 2D Gorzak, CCM, Gloumfs 2D/3D, Grouky.
- ✅ Surcharge des événements SCIZ sur les listes d'événements (news, événement, fiche monstre), avec bascule MH/SCIZ et logo au même emplacement que la vue.
- ✅ Autres données SCIZ : bestiaire, trésors, champignons, trolls, pièges, portails (colonne SCIZ après Actions pour les monstres sur desktop, après Dist. sur mobile et pour les trolls, popup partagée avec les CdM, infos en ligne sur les trolls dans la cellule Nom : barre de vie MH native de 60 px ramenée à 5 px de haut avec PV/PV max, icône `clock-play` avec DLA au format `jj/mm hh:mm`, icône `circle-number-<PA>` (0 à 6), icône `eye-dotted` si invisible/camouflé, blocs inline-block séparés par une bordure gauche (style legacy SCIZ) qui passent à la ligne proprement, `lifebar.css` injecté à l'affichage, insertion en ligne pour le reste (dont remplacement du nom de base des trésors quand SCIZ connaît un nom différent), bascule globale, icône 20 px à droite du bouton Activer/Refresh sur mobile).

## Combat / CdM
- ✅ Récupération et envoi des CdM à la base MountyZilla (envoi auto par défaut ou bouton sur les résultats de compétence/talent, option CdM auto masquée pour l'instant ; bouton manuel sur les messages du bot ; cache invalidé après envoi ; récupération par lots de 500 avec proposition pour les monstres restants).
- ✅ Lecture des messages du bot (`ViewMessageBot`) : CdM analysée (PV restants compris) et envoyée à MZ ; l'ancienne analyse des messages Attaquant/Défenseur/Identification (niveau, RM/MM approximatifs) reste abandonnée au profit des CdM.
- 🟨 Tableau de caracs des monstres : PV restants, RM/MM, pouvoirs, blessures, dégâts (popup et fiche monstre) ; icônes v1 « Autres » (attaque à distance, attaques par tour, vitesse, génération…) et type de pouvoir restent à porter.
- ✅ Calcul des PX par niveau (troll et monstre).
- ✅ AM : calcul des PV à sacrifier pour rejouer tout de suite.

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
- ✅ Résumé des malus/bonus : décumul par nom et type, cumul par durée, tri des caracs, lignes détail/synthèse dans le pied du tableau (bascule au clic), liste des effets et aide masquables par le titre ; fatigue par tour stockée par troll (`bm.fatigue`) et recalculée au début de tour pour le profil, états d'affichage mémorisés par troll.
- ✅ Effets des mouches : nombre de mouches présentes par type et écarts d'effets totaux (dans la couleur des liens), lignes des mouches absentes colorées ; icônes parchemin présent/absent sur mobile ; détail masquable par une icône à côté du titre (maximiser/minimiser), état mémorisé par troll.

## Diplomatie
- Groupes de diplomatie : trolls, guildes, monstres, mots-clés.
- Couleurs appliquées à la vue, gestion de deux guildes.

## Interface / Divers
- Menu d'accès rapide configurable (icône + liens).
- Compte à rebours de DLA (volet, titre, favicon) et confirmation de décalage de DLA.
- Alerte du prochain Mundidey.
- ✅ Page Options : rendu générique des schémas déclarés (dont enregistrements répétables), un bloc repliable, bouton Sauvegarder et option d'avertissements (options SCIZ comprises ; option CdM auto masquée pour l'instant) ; menu, vue et interface tactique restent à porter.
- 🟨 Interface Tactique Bricol'Trolls : sources configurables par troll (enregistrements `system`, `login`, mot de passe MD5, affichage des Trõlls hors vue), récupération auprès des systèmes tactiques et enrichissement du modèle de vue (PV, PA, DLA, camouflage, Trõlls hors vue) ; injection v1 des colonnes/boutons PV/PA abandonnée (remplacement ultérieur par une injection en ligne depuis `enrich`, sans ajout de colonne) ; interface Tactique (PJView : PV, PA, DLA, fatigue, concentration du groupe) reste à porter.
- News MZ, changelog, jubilaires.
- Remplacement des liens MH par les miroirs MZ.
- Sauvegarde des paramètres dans MH en mode intégré.
- API pour scripts tiers (`MZ_Etat`, callbacks d'init).
- ✅ Avertissements d'erreur intégrés et logs de debug.

## Ajouts v2
- 🆕 Icônes Tabler inline (`app.ui.icon`, `TABLER_ICONS`) : SVG embarqués sans requête CDN, couleur héritée (`currentColor`) et titre accessible optionnel.
- 🆕 Mode développeur, réservé aux trolls mainteneurs : interrupteur des affichages expérimentaux (par exemple le mode accéléré Kastar pour une autre race).
- 🆕 Options de mot de passe : hachage `md5` (compatible v1), `sha-1`, `sha-256` ou `sha-512` à l'enregistrement, ou stockage tel quel sans `hash` pour un jeton relu par le script ; un champ vide conserve la valeur stockée.
- 🆕 Options de liste : le développeur déclare `oneOf` (choix unique) ou `anyOf` (choix multiple) ; la page rend une liste déroulante simple ou multiple.
- 🆕 Options d'enregistrements répétables : champs `bool`, `text`, `number` ou `password` (avec hachage et conservation d'un mot de passe vide), lignes ajoutées/supprimées par icônes dans la page Options et chaque enregistrement stocké dans sa propre clé (pas de tableau fusionné dans une seule clé).
- 🆕 Stockage isolé sous le préfixe `v2.`, clés en minuscules hiérarchisées par points (underscore autorisé dans le dernier segment), portée globale ou par troll ; permet à la v1 et à la v2 de tourner côte à côte.
- 🆕 Instantané de la vue extrait par troll sous `v2.<troll>.vue` : lignes en données brutes (sans HTML), horodatées par `extractionDate`, utilisables par les autres pages. En mémoire, ces lignes forment un modèle partagé (base MH, champs enrichis résolus par horodatage et détails bruts par source Bricol'Troll/SCIZ/CDM) sur lequel s'appuie le rendu de la vue.
