/** *****************************************************************************
 *  Compétences / sortilèges: the total mastery percentage in each table title,
 *  and v1's tooltip content shown inline as detail rows (no mouseover).
 *  Everything is read from the page at render time, so it follows this turn.
 *******************************************************************************/

/* -[ v1 formulas the effect texts use ]-------------------------------------- */

/** v1 `aff`: sign every delta. */
function talentAff(nb) {
    return nb >= 0 ? `+${nb}` : `${nb}`;
}

/** v1 `getPortee`: horizontal range from a view/PV budget. */
function talentPortee(param) {
    return Math.ceil(Math.sqrt(2 * Math.max(0, Number(param)) + 10.75) - 3.5);
}

/** v1 `resiste`: damage after resistance, with the optional magic malus. */
function talentResiste(des, bm) {
    return 2 * Math.floor(des / 2) + (bm ? Math.round(bm / 2) : 0);
}

/** v1 `coefDecumul`: share of a buff left after the nth casting. */
function talentDecumul(i) {
    return [0, 1, 0.67, 0.4, 0.25, 0.15][i] ?? 0.1;
}

/** v1 `minParPVsac`: minutes of metaphor per PV sacrificed at this fatigue. */
function talentMinParPV(fatigue) {
    const minutes = fatigue > 4 ? Math.floor(120 / (fatigue * (1 + Math.floor(fatigue / 10)))) : 30;
    return minutes || 1;
}

/** v1 `nbrAdX`: number of AdX casts the current percentage implies. */
function talentNbrAd(pc) {
    switch (Number(pc)) {
        case 0: return 0;
        case 20: return 1;
        case 33: return 2;
        case 41: return 3;
        case 46: return 4;
        default: return Math.floor((Number(pc) - 39) / 2);
    }
}

/** v1 `decumulPc` / `decumulFixe`: percentage and fixed die the nth AdX cast adds. */
function talentDecumulPc(n) {
    return [0, 20, 13, 8, 5, 3][n] ?? 2;
}

function talentDecumulFixe(bm, n) {
    switch (Number(n)) {
        case 1: return Math.max(1, bm);
        case 2: return Math.max(1, Math.round(bm * 6.7) / 10);
        case 3: return Math.max(1, Math.round(bm * 4) / 10);
        default: return 1;
    }
}

/** v1 `decumul_buff`: one row per cumulative casting, then the floor. */
function talentDecumulRows(nom, libelle, buff) {
    const rows = [{ label: `1re ${nom}`, text: `${libelle} +${buff}` }];
    let dec = buff;
    let total = buff;
    let i = 1;
    while (i < 6) {
        i++;
        dec = Math.floor(talentDecumul(i) * buff);
        if (dec <= 1 || i === 6) break;
        total += dec;
        rows.push({ label: `${i}e ${nom}`, text: `${libelle} +${dec} (+${total})` });
    }
    rows.push({ label: `${i}e et +`, text: `${libelle} +${dec}` });
    return rows;
}

/** "3 D6 +1D6 +2 => 27": one die roll, its current-turn part, bonus and average. */
function talentJet(des, bm, mod, moyenne, die = 6) {
    const tour = mod ? ` ${talentAff(mod)}D${die}` : '';
    return `${des} D${die}${tour} ${talentAff(bm)} => ${moyenne}`;
}

/** v1 AdA/AdD: talent groups a cast boosts, keyed by the base percentage they follow. */
const TALENT_AD_CATEGORIES = Object.freeze({
    attaque: {
        attx1: { AN: true, AP: 'AP1', Balayage: 'Balayage', Charge: 'Charger', CdB: 'CdB1', 'Frénésie': 'Frenesie', RB: 'RB1', GdS: 'GdS', Siphon: 'Siphon' },
        'attx2/3': { 'Botte Secrète': 'BS' },
        'attx1/2': { CA: 'CA', Parer: 'Parer1' },
        'degx2/3': { Vampirisme: 'Vampi' },
        vuex1: { 'Projectile Magique': 'Projo' },
    },
    degats: {
        'attx1/2': { 'Botte Secrète': 'BS' },
        degx1: { AN: true, AP: 'AP1', Charge: 'Charger', CA: 'CA', CdB: 'CdB1', 'Frénésie': 'Frenesie', RB: 'RB1', Rafale: 'Rafale', Vampi: 'Vampi' },
        'degx1/2': { 'Griffe du Sorcier': 'GdS' },
        'vuex1/2': { 'Projectile Magique': 'Projo' },
        regx1: { 'Siphon des Âmes': 'Siphon' },
    },
});

/** v1 AdA (attaque) and AdD (dégâts): the next three casts, listing the talents each boosts. */
function talentAdRows(c, kind, base) {
    const attaque = kind === 'attaque';
    const pcInit = attaque ? c.atttour : c.degtour;
    const nbr = talentNbrAd(pcInit);
    const rows = [];
    let pc = pcInit;
    let fixe = 0;
    for (let i = nbr + 1; i <= nbr + 3; i++) {
        pc += talentDecumulPc(i);
        fixe += talentDecumulFixe(attaque ? 3.5 : 2, i);
        const parts = [`${talentAff(pc)}% de Dés ${attaque ? "d'attaque" : 'de dégâts'}`];
        for (const [categorie, talents] of Object.entries(TALENT_AD_CATEGORIES[kind])) {
            const dsup = Math.floor(base[categorie] * pc / 100) - Math.floor(base[categorie] * pcInit / 100);
            const noms = Object.entries(talents)
                .filter(([, aptitude]) => c.getTalent(aptitude))
                .map(([nom]) => nom);
            if (noms.length === 0) continue;
            const die = attaque ? 6 : 3;
            const moyenne = Math.floor((attaque ? 3.5 : 2) * dsup + fixe);
            parts.push(`${noms.join(', ')} : ${talentAff(dsup)}D${die} ${talentAff(Math.floor(fixe))} (${talentAff(moyenne)})`);
        }
        rows.push({ label: `${i}e ${attaque ? 'AdA' : 'AdD'}`, text: parts.join(' - ') });
    }
    return rows;
}

/** v1 `MZ_BMfat` without the Bonus/Malus history: assume the worst fatigue malus. */
function talentBmFatigue(c) {
    if (!(c.bmfatigue > 0)) return { frais: true, liste: [] };
    return { frais: false, liste: c.bmfatigue === 15 ? [15, 15, 15] : [30, 30, 15] };
}

/** "1 case", "3 cases": v1 wrote the plural by hand after each range. */
function talentCases(n) {
    return `${n} case${n > 1 ? 's' : ''}`;
}

// v1 `Baroufle` tooltip: the ten coquillages, each with its effect.
const TALENT_BAROUFLE = Object.freeze([
    ['Badaboum', 'att +1'], ['Praaaouuut', 'reg -1'],
    ['Booong', 'deg +1 / esq -1'], ['Sssrileur', 'seuil 6, rend visible'],
    ['Gaaaw', 'Fatigue +1'], ['Tagadagada', 'augmente le nombre de tours (1 tour par tranche de 2)'],
    ['Ghimighimighimi', 'Impacte le baroufle'], ['Tuutuuuut', 'att -1'],
    ['Huutsch', 'deg -1'], ['Whaaag', 'augmente la portée horizontale (1 case par tranche de 4)'],
    ['Kliketiiik', 'esq -1 / concentration -1'], ['Whoooom', 'concentration +2'],
    ['Krouiiik', 'concentration -2'], ['Ytseukayndof', 'seuil 2, rend les bonus magiques'],
    ['Kssksss', 'esq +1'], ['Zbouing', 'reg +1'],
]);

/* -[ Page values ]----------------------------------------------------------- */

/** `data-json` of a talent row, or undefined when absent or unreadable. */
function talentJson(row) {
    const raw = row.getAttribute('data-json');
    if (!raw) return undefined;
    try { return JSON.parse(raw); } catch { return undefined; }
}

/**
 * v1 `getTalent`'s keys: the last-level percentage per talent, and every level
 * for the codes named level by level. The row bonus is part of the percentage.
 */
function talentStore(doc) {
    const store = {};
    for (const row of doc.querySelectorAll('#comp table#competences>tbody>tr, #sort table#sortileges>tbody>tr')) {
        const info = talentJson(row);
        const levels = info?.maitrise;
        // A single entry means the talent has no learnt level (e.g. an inactive Ogham).
        if (!Array.isArray(levels) || levels.length < 2) continue;
        const code = PROFIL_TALENT_CODES[profilEpure(info.nom ?? '')];
        if (!code) continue;
        const bonus = Number(info.bonus) || 0;
        const max = levels.length - 1;
        if (PROFIL_TALENT_LEVEL_CODES.has(code)) {
            for (let level = 1; level <= max; level++) store[code + level] = Number(levels[level]) + bonus;
        } else {
            // v1 rewrote the unsuffixed key at every level, so it held the last one.
            store[code] = Number(levels[max]) + bonus;
        }
    }
    return store;
}

/** The v1 globals the effect texts read, scraped from the profile page. */
function talentContext(doc) {
    const carac = (id) => profilInt(doc, `#carac #${id}`) ?? 0;
    const pos = (id) => profilInt(doc, `#pos #${id}`) ?? 0;
    const store = talentStore(doc);

    const c = {
        att: carac('att'), attbp: carac('att_p'), attbm: carac('att_m'),
        atttour: carac('att_tour'), atttourD: carac('att_tour_d'),
        esq: carac('esq'), esqbp: carac('esq_p'), esqbm: carac('esq_m'),
        deg: carac('deg'), degbp: carac('deg_p'), degbm: carac('deg_m'), degtour: carac('deg_tour'),
        reg: carac('reg'), vue: carac('vue_unit'), vuetotale: carac('vue_tot'),
        pvbase: carac('pv'), pvtotal: carac('pv_tot'), pvcourant: pos('pv_courant'),
        rm: carac('rm'), mm: carac('mm'),
        pitotal: profilInt(doc, '#exp #pitot') ?? 0,
        fatigue: pos('fatigue'), bmfatigue: pos('fatiguebm'),
        dtbm: profilMinutes(doc, '#dla #bm'),
        dtreserve: profilMinutes(doc, '#dla #reserve'),
        pdm: profilMinutes(doc, '#dla #poids'),
        bmt: profilMinutes(doc, '#dla #bmequipement'),
        bmmouche: profilMinutes(doc, '#dla #mouche'),
        posX: pos('x'), posY: pos('y'), posN: pos('n'),
    };

    c.attmoy = 3.5 * c.att + c.attbp + c.attbm;
    c.attmoytour = 3.5 * (c.att + Math.floor((c.att + c.atttourD) * c.atttour / 100)) + c.attbp + c.attbm;
    c.degmoy = 2 * c.deg + c.degbp + c.degbm;
    c.degmoycrit = 2 * (c.deg + Math.floor(c.deg / 2)) + c.degbp + c.degbm;
    c.degmoytour = 2 * (c.deg + Math.floor(c.deg * c.degtour / 100)) + c.degbp + c.degbm;
    c.degmoycrittour = c.degmoytour + 2 * Math.floor(c.deg / 2);
    c.minParPV = talentMinParPV(c.fatigue + Math.max(c.bmfatigue, 0));

    // v1 `getTalent`: `true` marks an always-known talent (AN); the rest read the store.
    c.getTalent = (name, level = 1) => {
        if (name === true) return true;
        const base = PROFIL_TALENT_CODES[profilEpure(String(name))] ?? String(name);
        return store[base + level] ?? store[base] ?? 0;
    };
    return c;
}

/* -[ Effect texts ]---------------------------------------------------------- */

/** All effect rows of one talent, in display order; `[]` when v1 showed nothing. */
function profilTalentRows(code, info, c) {
    const rows = [];
    const add = (label, text) => rows.push({ label, text: String(text) });
    const modA = c.atttour ? Math.floor((c.att + c.atttourD) * c.atttour / 100) : 0;
    const modD = c.degtour ? Math.floor(c.deg * c.degtour / 100) : 0;
    const niveau = info.maitrise.length - 1;

    switch (code) {
        case 'AM':
            // shortcut: the "(DLA dépassée)" warning needs the DLA deadline, not ported yet.
            add('Effet', `1 PV = ${c.minParPV} minute${c.minParPV > 1 ? 's' : ''}`);
            break;
        case 'AP': {
            let lastmax = 0;
            let espatt = 0;
            let notMaxedOut = false;
            for (let i = niveau; i > 0; i--) {
                const pc = c.getTalent(info.nom, i);
                if (lastmax !== 0 && pc <= lastmax) continue;
                const des = Math.min(Math.floor(c.att * 1.5), c.att + 3 * i);
                const jetatt = Math.round(3.5 * (des + modA)) + c.attbp + c.attbm;
                espatt += (pc - lastmax) * jetatt;
                add(`Attaque niv. ${i} (${pc - lastmax}%)`, talentJet(des, c.attbp + c.attbm, modA, jetatt));
                lastmax = pc;
                if (i < niveau) notMaxedOut = true;
            }
            if (notMaxedOut && lastmax) add('Attaque moyenne (si réussite)', Math.floor(10 * espatt / lastmax) / 10);
            add('Dégâts', talentJet(c.deg, c.degbp + c.degbm, modD, `${c.degmoytour}/${c.degmoycrittour}`, 3));
            break;
        }
        case 'Balayage':
            add('Déstabilisation', talentJet(c.att, c.attbp + c.attbm, modA, c.attmoytour));
            add('Effet', "Met à terre l'adversaire.");
            break;
        case 'Baroufle':
            add('Effet', 'Ramassez quelques Coquillages, et en avant la musique !');
            for (const [nom, effet] of TALENT_BAROUFLE) add(nom, effet);
            break;
        case 'Bidouille':
            add('Effet', "Bidouiller un trésor permet de compléter le nom d'un objet de votre inventaire "
                + 'avec le texte de votre choix.');
            break;
        case 'BS': {
            const base = Math.floor(2 * c.att / 3);
            const bsModA = c.atttour ? Math.floor(base * c.atttour / 100) : 0;
            const bsModD = c.degtour ? Math.floor(Math.floor(c.att / 2) * c.degtour / 100) : 0;
            const bm = Math.floor((c.attbp + c.attbm) / 2);
            add('Attaque', talentJet(base, bm, bsModA, Math.round(3.5 * (base + bsModA) + bm)));
            const degBase = Math.floor(c.att / 2);
            const jet = 2 * (degBase + bsModD) + Math.floor((c.degbp + c.degbm) / 2);
            add('Dégâts', talentJet(degBase, Math.floor((c.degbp + c.degbm) / 2), bsModD,
                `${jet}/${jet + 2 * Math.floor(degBase / 2)}`, 3));
            break;
        }
        case 'Camou': {
            const camou = c.getTalent('Camouflage');
            add('Effet', 'Pour conserver son camouflage, il faut réussir un jet sous :');
            add('Déplacement', `${Math.floor(0.75 * camou)}%`);
            add('Attaque', 'perte automatique');
            add('Projectile Magique', `${Math.floor(0.25 * camou)}%`);
            break;
        }
        case 'Charger': {
            if (c.pvcourant <= 0) { add('Effet', 'On ne peut charger personne quand on est mort !'); break; }
            const bm = talentBmFatigue(c);
            const porteeMax = talentPortee(c.reg + Math.floor(c.pvcourant / 10));
            const portee = [];
            let fatigue = c.fatigue;
            for (let tour = 0; tour < 20; tour++) {
                const fbm = bm.liste[tour] ?? 0;
                portee.push({
                    f: fatigue,
                    fbm,
                    p: Math.min(Math.max(porteeMax - Math.floor((fatigue + fbm) / 5), 1), c.vuetotale),
                });
                if (fatigue === 0 && fbm === 0) break;
                fatigue = Math.floor(fatigue / 1.25);
            }
            if (portee[0].p < 1) { add('Effet', 'Impossible de charger'); break; }
            add('Attaque', talentJet(c.att, c.attbp + c.attbm, modA, c.attmoytour));
            add('Dégâts', talentJet(c.deg, c.degbp + c.degbm, modD, `${c.degmoytour}/${c.degmoycrittour}`, 3));
            if (!bm.frais) {
                add('Attention', 'Ce tableau est probablement faux. Visitez la page des Bonus/Malus pour mettre '
                    + 'à jour votre fatigue.');
            }
            add('Tour', portee.map((p, i) => (i === 0 ? 'En cours' : `+${i}`)).join(' | '));
            add('Fatigue', portee.map((p) => `${p.f}${p.fbm ? `+${p.fbm}` : ''}`).join(' | '));
            add('Portée (cases)', portee.map((p) => p.p).join(' | '));
            break;
        }
        case 'CdM':
            add('Portée horizontale', talentCases(c.vuetotale));
            add('Portée verticale', talentCases(Math.ceil(c.vuetotale / 2)));
            break;
        case 'Piege':
        case 'PiegeFeu':
        case 'PiegeGlue':
            add('Piège à Glue', 'Et si vous colliez vos adversaires au sol ?');
            add('Piège à Feu', "À moins que vous ne préfériez les envoyer en l'air !");
            add('Dégâts du piège à feu', `${Math.floor((c.esq + c.vue) / 2)} D3 => `
                + `${2 * Math.floor((c.esq + c.vue) / 2)} (${talentResiste((c.esq + c.vue) / 2)})`);
            break;
        case 'CA': {
            const base = Math.floor(c.att / 2);
            const caModA = c.atttour ? Math.floor(base * c.atttour / 100) : 0;
            const bm = Math.floor((c.attbp + c.attbm) / 2);
            add('Attaque', talentJet(base, bm, caModA, Math.round(3.5 * (base + caModA) + bm)));
            add('Dégâts', talentJet(c.deg, c.degbp + c.degbm, modD, `${c.degmoytour}/${c.degmoycrittour}`, 3));
            break;
        }
        case 'CdB': {
            add('Attaque', talentJet(c.att, c.attbp + c.attbm, modA, c.attmoytour));
            let lastmax = 0;
            let espdeg = 0;
            let notMaxedOut = false;
            for (let i = niveau; i > 0; i--) {
                const pc = c.getTalent(info.nom, i);
                if (lastmax !== 0 && pc <= lastmax) continue;
                const des = Math.min(Math.floor(c.deg * 1.5), c.deg + 3 * i);
                const jet = 2 * (des + modD) + c.degbp + c.degbm;
                espdeg += (pc - lastmax) * jet;
                add(`Dégâts niv. ${i} (${pc - lastmax}%)`,
                    talentJet(des, c.degbp + c.degbm, modD, `${jet}/${jet + 2 * Math.floor(c.deg / 2)}`, 3));
                lastmax = pc;
                if (i < niveau) notMaxedOut = true;
            }
            if (notMaxedOut && lastmax) {
                const moy = Math.floor(10 * espdeg / lastmax) / 10;
                add('Dégâts moyens (si réussite)', `${moy}/${moy + 2 * Math.floor(c.deg / 2)}`);
            }
            break;
        }
        case 'Course':
            add('Déplacement gratuit', `${Math.floor(c.getTalent('Course') / 2)} % de chance`);
            break;
        case 'DE':
            add('Effet', "Permet d'économiser 1 PA par rapport au déplacement classique.");
            break;
        case 'Dressage':
            add('Effet', "Le dressage permet d'apprivoiser un Gowap redevenu sauvage, un Mouch'oo Sauvage "
                + 'ou un Gnu Sauvage. La portée est de une case.');
            break;
        case 'EM':
            add('Effet', "Réaliser la copie d'un sortilège après en avoir découvert la formule nécessite de réunir "
                + "les composants de cette formule, d'obtenir un parchemin vierge sur lequel écrire, et de récupérer "
                + "un champignon adéquat pour confectionner l'encre.");
            break;
        case 'Frenesie':
            add('Attaque', talentJet(c.att, c.attbp + c.attbm, 0, c.attmoy));
            add('Dégâts', talentJet(c.deg, c.degbp + c.degbm, 0, `${c.degmoy}/${c.degmoycrit}`, 3));
            break;
        case 'Golemo':
        case 'GolemCuir':
        case 'GolemMetal':
        case 'GolemMithril':
        case 'GolemPapier':
            add('Effet', "Animez votre golem en assemblant divers matériaux autour d'un cerveau minéral.");
            break;
        case 'Grattage':
            add('Effet', "Permet de confectionner un Parchemin Vierge à partir de composants et de Gigots de Gob'.");
            break;
        case 'HE':
            add('Effet', 'Fait fuir un monstre si tout se passe bien. Lui donne de gros bonus sinon...');
            break;
        case 'IdC':
            add('Portée horizontale', talentCases(Math.floor(c.vuetotale / 2)));
            add('Portée verticale', talentCases(Math.floor(c.vuetotale / 4)));
            break;
        case 'Insultes':
            add('Portée horizontale', talentCases(Math.min(c.vuetotale, 1)));
            break;
        case 'SInterposer': {
            const base = Math.floor(2 * (c.esq + c.reg) / 3);
            add('Jet de réflexe', talentJet(base, c.esqbp + c.esqbm, 0,
                Math.round(3.5 * base + (c.esqbp + c.esqbm))));
            break;
        }
        case 'LdP':
            add('Portée', `${2 + Math.floor(c.vuetotale / 5)} cases`);
            break;
        case 'Marquage':
            add('Effet', 'Marquage permet de rajouter un sobriquet à un monstre. Il faut bien choisir le nom à '
                + 'ajouter car celui-ci sera définitif. Il faut se trouver dans la même caverne que le monstre '
                + 'pour le marquer.');
            break;
        case 'Melange':
            add('Effet', "Permet de combiner deux potions pour en réaliser une nouvelle dont l'effet est la "
                + 'somme des effets des potions initiales.');
            break;
        case 'Pierre':
            add('Miner (portée horizontale, officieuse)', `${2 * c.vuetotale} cases`);
            add('Miner (portée verticale, officieuse)', `${2 * Math.ceil(c.vuetotale / 2)} cases`);
            add('Tailler', "Permet d'augmenter sensiblement la valeur marchande de certains minerais. "
                + "Mais cette opération délicate n'est pas sans risques...");
            break;
        case 'Necro':
            add('Effet', "La Nécromancie permet à partir des composants d'un monstre de faire « revivre » ce monstre.");
            break;
        case 'PG':
            add('Effet', "Grimez vos potrõlls et réveillez l'esprit guerrier qui sommeille en eux ! Un peu d'encre, "
                + "une Tête Réduite pour s'inspirer, et laissez parler votre créativité.");
            break;
        case 'Parer': {
            const base = Math.floor(c.att / 2);
            const parModA = c.atttour ? Math.floor(base * c.atttour / 100) : 0;
            const bm = Math.floor((c.attbp + c.attbm) / 2);
            add('Jet de parade', talentJet(base, bm, parModA, Math.round(3.5 * (base + parModA) + bm)));
            add('Equivalent esquive', talentJet(base + c.esq, bm + c.esqbp + c.esqbm, parModA,
                Math.round(3.5 * (base + parModA + c.esq) + bm) + c.esqbp + c.esqbm));
            break;
        }
        case 'Pistage':
            add('Portée horizontale', `${2 * c.vuetotale} cases`);
            add('Portée verticale', `${2 * Math.ceil(c.vuetotale / 2)} cases`);
            break;
        case 'PuC':
            add('Effet', 'Planter un Champignon est une compétence qui vous permet de créer des colonies d\'une '
                + 'variété donnée de champignon à partir de quelques exemplaires préalablement enterrés.');
            break;
        case 'RA':
            add('Régénération', `${Math.floor(c.pvtotal / 15)} D3 => +${2 * Math.floor(c.pvtotal / 15)} PV`);
            break;
        case 'Reparation':
            add('Effet', 'Marre de ces arnaqueurs de forgerons ? Prenez quelques outils, et réparez vous-même '
                + 'votre matériel !');
            break;
        case 'Retraite':
            add('Effet', "Vous jugez la situation avec sagesse et estimez qu'il serait préférable de préparer un "
                + "repli stratégique pour déconcerter l'ennemi et lui foutre une bonne branlée ... plus tard. "
                + 'MOUAHAHA ! Quelle intelligence démoniaque.');
            break;
        case 'RB': {
            let dAtt = c.att;
            let vAttBm = c.attbp + c.attbm;
            let dDeg = c.deg;
            let vDegBm = c.degbp + c.degbm;
            let rbModA = modA;
            let rbModD = modD;
            let attaque = 1;
            for (let iNiveau = 0; iNiveau <= niveau; iNiveau++) {
                for (let i = 0; i < (iNiveau === 0 ? 1 : iNiveau); i++, attaque++) {
                    const jetAtt = Math.round(3.5 * (dAtt + rbModA)) + vAttBm;
                    const jetDeg = 2 * (dDeg + rbModD) + vDegBm;
                    add(`Attaque n°${attaque}`,
                        `Attaque : ${talentJet(dAtt, vAttBm, rbModA, jetAtt)} - Dégâts : `
                        + `${dDeg} D3${rbModD ? ` ${talentAff(rbModD)}D3` : ''} ${talentAff(vDegBm)} => `
                        + `${jetDeg}/${jetDeg + 2 * Math.floor(dDeg / 2)}`);
                }
                rbModA = c.atttour ? Math.floor((dAtt + c.atttourD) * c.atttour / 100) : 0;
                dDeg = Math.floor(0.75 * dDeg);
                rbModD = c.degtour ? Math.floor(dDeg * c.degtour / 100) : 0;
                vDegBm = Math.floor(0.75 * vDegBm);
            }
            break;
        }
        case 'Shamaner':
            add('Effet', 'Permet de contrecarrer certains effets des pouvoirs spéciaux des monstres en utilisant '
                + 'des champignons (de 1 à 3).');
            break;
        case 'AA':
            add('Portée horizontale', talentCases(Math.floor(c.vuetotale / 2)));
            add('Portée verticale', talentCases(Math.floor((c.vuetotale + 1) / 4)));
            break;
        case 'AE':
            rows.push(...talentDecumulRows('AE', 'Armure magique', c.reg));
            break;
        case 'AdA':
            rows.push(...talentAdRows(c, 'attaque', {
                attx1: c.att,
                'attx2/3': Math.floor(2 * c.att / 3),
                'attx1/2': Math.floor(c.att / 2),
                'degx2/3': Math.floor(2 * c.deg / 3),
                vuex1: c.vue,
            }));
            break;
        case 'AdE': {
            let buff = 0;
            for (let i = 1; i <= 6; i++) {
                buff += Math.floor(talentDecumul(i) * 20);
                const nbD = Math.floor(c.esq * buff / 100 + i);
                add(`${i === 1 ? '1re' : `${i}e`} AdE`,
                    `Esquive +${i} D6 +${buff}% (+${nbD} D6, soit +${Math.floor(nbD * 3.5)}`
                    + `${i === 1 ? ', hors fragilisation' : ''})`);
            }
            break;
        }
        case 'AdD':
            rows.push(...talentAdRows(c, 'degats', {
                'attx1/2': Math.floor(c.att / 2),
                degx1: c.deg,
                'degx1/2': Math.floor(c.deg / 2),
                'vuex1/2': Math.floor(c.vue / 2),
                regx1: c.reg,
            }));
            break;
        case 'BAM':
            add('RM', `+${c.rm}`);
            add('MM', `-${c.mm}`);
            break;
        case 'BuM':
            add('RM', `-${c.rm}`);
            add('MM', `+${c.mm}`);
            break;
        case 'Explo': {
            const des = Math.floor(1 + (c.deg + Math.floor(c.pvbase / 10)) / 2);
            add('Dégâts', `${des} D3 => ${2 * des} (${talentResiste(des)})`);
            break;
        }
        case 'FP':
            if (c.pvcourant <= 0) { add('Effet', "Dans votre état, vous n'affaiblirez personne..."); break; }
            add('Portée horizontale', talentCases(Math.min(1, c.vuetotale)));
            add('Dégâts physiques', `-${Math.ceil((Math.floor(c.pvcourant / 10) + c.deg - 5) / 4)}`
                + ` (-${Math.ceil((Math.floor(c.pvcourant / 10) + c.deg - 5) / 8)})`);
            add('Dégâts magiques', `-${Math.floor((Math.floor(c.pvcourant / 10) + c.deg - 4) / 4)}`
                + ` (-${Math.floor((Math.floor(c.pvcourant / 10) + c.deg - 2) / 8)})`);
            break;
        case 'FA':
            add('Vue, Attaque, Esquive', `-${1 + Math.floor(c.vue / 5)}`);
            break;
        case 'Glue':
            add('Portée', talentCases(1 + Math.floor(c.vuetotale / 3)));
            break;
        case 'GdS': {
            let gModA = 0;
            let attaque = `${c.att} D6`;
            if (c.atttour) {
                gModA = Math.floor(c.att * c.atttour / 100);
                attaque += ` ${talentAff(gModA)}D6`;
            }
            attaque += ` ${talentAff(c.attbm)} => ${Math.round(3.5 * (c.att + gModA)) + c.attbm}`;
            let gModD = 0;
            let degats = `${Math.floor(c.deg / 2)} D3`;
            if (c.degtour) {
                gModD = Math.floor(Math.floor(c.deg / 2) * c.degtour / 100);
                degats += ` ${talentAff(gModD)}D3`;
            }
            const d1 = Math.floor(c.deg / 2) + gModD;
            const d2 = Math.floor(c.deg / 2) + Math.floor(c.deg / 4) + gModD;
            degats += ` ${talentAff(c.degbm)} => ${2 * d1 + c.degbm}/${2 * d2 + c.degbm}`
                + ` (${talentResiste(d1, c.degbm)}/${talentResiste(d2, c.degbm)})`;
            add('Attaque', attaque);
            add('Dégâts', degats);
            const venin = (type, effet, duree) => {
                const reduite = Math.max(Math.floor(duree / 2), 1);
                add(`Venin ${type}`, `${effet} D3 pendant ${duree} tour${duree > 1 ? 's' : ''} => `
                    + `${2 * effet} x ${duree} = ${2 * effet * duree} (${2 * effet} x ${reduite} = ${2 * effet * reduite})`);
            };
            let effet = 1 + Math.floor((Math.floor(c.pvbase / 10) + c.reg) / 3);
            venin('insidieux', effet, 2 + Math.floor(c.vue / 5));
            effet = Math.floor(1.5 * effet);
            venin('virulent', effet, 1 + Math.floor(c.vue / 10));
            break;
        }
        case 'Hypno':
            add('Esquive', `-${Math.floor(1.5 * c.esq)} Dés (-${Math.floor(c.esq / 3)} Dés)`);
            break;
        case 'IdT':
            add('Effet', "Permet de connaître les caractéristiques et effets précis d'un trésor.");
            break;
        case 'Invi':
            add('Effet', 'Un troll invisible est indétectable même quand on se trouve sur sa zone. '
                + "Toute action physique ou sortilège d'attaque fait disparaître l'invisibilité.");
            break;
        case 'Levitation':
            add('Effet', "Prendre un peu de hauteur permet parfois d'éviter les ennuis. "
                + 'Comme les pièges ou les trous par exemple...');
            break;
        case 'Projo': {
            let pModA = 0;
            let attaque = `${c.vue} D6`;
            if (c.atttour) {
                pModA = Math.floor(c.vue * c.atttour / 100);
                attaque += ` ${talentAff(pModA)}D6`;
            }
            attaque += ` ${talentAff(c.attbm)} => ${Math.round(3.5 * (c.vue + pModA)) + c.attbm}`;
            let pModD = 0;
            let degats = `${Math.floor(c.vue / 2)} D3`;
            if (c.degtour) {
                pModD = Math.floor(Math.floor(c.vue / 2) * c.degtour / 100);
                degats += ` ${talentAff(pModD)}D3`;
            }
            const d1 = Math.floor(c.vue / 2) + pModD;
            const d2 = Math.floor(1.5 * Math.floor(c.vue / 2)) + pModD;
            degats += ` ${talentAff(c.degbm)} => ${2 * d1 + c.degbm}/${2 * d2 + c.degbm}`
                + ` (${talentResiste(d1, c.degbm)}/${talentResiste(d2, c.degbm)}) (+ 1D3 par bonus de portée)`;
            add('Attaque', attaque);
            add('Dégâts', degats);
            add('Portée', talentCases(talentPortee(c.vuetotale)));
            break;
        }
        case 'Proj':
            add('Si le jet de résistance est raté', 'La victime est déplacée et perd 1D6 d\'Esquive.');
            add('Si le jet de résistance est réussi', 'La victime ne bouge pas mais perd 1D6 d\'Esquive.');
            break;
        case 'Rafale': {
            let rModD = 0;
            let degats = `${c.deg} D3`;
            if (c.degtour) {
                rModD = Math.floor(c.deg * c.degtour / 100);
                degats += ` ${talentAff(rModD)}D3`;
            }
            degats += ` ${talentAff(c.degbm)} => ${2 * (c.deg + rModD) + c.degbm}`
                + ` (${talentResiste(c.deg + rModD, c.degbm)})`;
            add('Dégâts', degats);
            add('Malus', `régénération -${c.deg + rModD}`);
            break;
        }
        case 'Sacro': {
            if (c.pvcourant <= 0) { add('Effet', 'Qui voulez-vous donc soigner ? Vous êtes mort !'); break; }
            const perte = (sac) => ` (-${sac + 2 * (1 + Math.floor(sac / 5))} PV)`;
            let sac = Math.floor((c.pvcourant - 1) / 2);
            add('Portée horizontale', talentCases(Math.min(1, c.vuetotale)));
            add('Soin max', `${sac} PV${perte(sac)}`);
            const horsBlessure = c.dtbm + c.dtreserve + c.pdm + c.bmt + c.bmmouche;
            const dispo = c.pvcourant - c.pvtotal - Math.ceil(horsBlessure * c.pvtotal / 250);
            sac = Math.floor((dispo - 2) * 5 / 7);
            add('Soin max (min malus DLA)', sac > 0
                ? `${sac} PV${perte(sac)}`
                : 'Vous ne pouvez pas compenser de blessures dues à un sacrifice');
            break;
        }
        case 'Siphon': {
            let sModA = 0;
            let attaque = `${c.att} D6`;
            if (c.atttour) {
                sModA = Math.floor(c.att * c.atttour / 100);
                attaque += ` ${talentAff(sModA)}D6`;
            }
            attaque += ` ${talentAff(c.attbm)} => ${Math.round(3.5 * (c.att + sModA)) + c.attbm}`;
            let sModD = 0;
            let degats = `${c.reg} D3`;
            if (c.degtour) {
                sModD = Math.floor(c.reg * c.degtour / 100);
                degats += ` ${talentAff(sModD)}D3`;
            }
            degats += ` ${talentAff(c.degbm)} => ${2 * (c.reg + sModD) + c.degbm}`
                + `/${2 * (Math.floor(1.5 * c.reg) + sModD) + c.degbm}`
                + ` (${talentResiste(c.reg + sModD, c.degbm)}/${talentResiste(1.5 * c.reg + sModD, c.degbm)})`;
            add('Attaque', attaque);
            add('Dégâts', degats);
            add('Nécrose', `attaque magique -${c.reg + sModD}`);
            break;
        }
        case 'Telek': {
            let vt = Math.floor(c.vuetotale / 2) + 2;
            const types = ["d'une Plum' ou Très Léger", 'Léger', 'Moyen', 'Lourd', "Très Lourd ou d'une Ton'"];
            for (const type of types) {
                add(`Trésor ${type}`, talentCases(vt));
                vt = Math.max(0, vt - 1);
            }
            break;
        }
        case 'TP': {
            const portee = talentPortee(c.pitotal / 5);
            const pmh = 20 + c.vue + portee;
            const pmv = 3 + Math.floor(portee / 3);
            add('Portée horizontale', `${pmh} cases`);
            add('Portée verticale', `${pmv} cases`);
            add('X compris entre', `${c.posX - pmh} et ${c.posX + pmh}`);
            add('Y compris entre', `${c.posY - pmh} et ${c.posY + pmh}`);
            add('N compris entre', `${c.posN - pmv} et ${Math.min(-1, c.posN + pmv)}`);
            break;
        }
        case 'Vampi': {
            const base = Math.floor(2 * c.deg / 3);
            let vModA = 0;
            let attaque = `${base} D6`;
            if (c.atttour) {
                vModA = Math.floor(base * c.atttour / 100);
                attaque += ` ${talentAff(vModA)}D6`;
            }
            attaque += ` ${talentAff(c.attbm)} => ${Math.round(3.5 * (base + vModA)) + c.attbm}`;
            let vModD = 0;
            let degats = `${c.deg} D3`;
            if (c.degtour) {
                vModD = Math.floor(c.deg * c.degtour / 100);
                degats += ` ${talentAff(vModD)}D3`;
            }
            degats += ` ${talentAff(c.degbm)} => ${2 * (c.deg + vModD) + c.degbm}`
                + `/${2 * (Math.floor(1.5 * c.deg) + vModD) + c.degbm}`
                + ` (${talentResiste(c.deg + vModD, c.degbm)}/${talentResiste(1.5 * c.deg + vModD, c.degbm)})`;
            add('Attaque', attaque);
            add('Dégâts', degats);
            break;
        }
        case 'VA':
            rows.push(...talentDecumulRows('VA', 'Vue', Math.floor(c.vue / 2)));
            break;
        case 'VL':
            add('Effet', "En ciblant une zone située n'importe où dans le Monde Souterrain, votre Trõll peut voir "
                + "comme s'il s'y trouvait.");
            break;
        case 'VlC':
            add('Sur soi', `Portée horizontale : ${Math.min(5, talentPortee(c.vue))} cases`);
            add('À distance', `Portée horizontale : ${talentPortee(c.vuetotale)} cases`);
            break;
        case 'VT':
            add('Portée horizontale', talentCases(Math.min(1, c.vuetotale)));
            add('Vue', `-${Math.floor(c.vue / 3)}`);
            break;
        default:
            break;
    }
    return rows;
}

/** Two tables: total percentage in the title, effect rows under each talent. */
function profilRenderTalents(doc) {
    if (!doc.querySelector('#comp table#competences, #sort table#sortileges')) return;
    const c = talentContext(doc);
    for (const [container, table, titre] of [
        ['#comp', 'table#competences', 'Compétences'],
        ['#sort', 'table#sortileges', 'Sortilèges'],
    ]) {
        const node = doc.querySelector(`${container} ${table}`);
        if (!node) continue;
        let total = 0;
        for (const row of node.querySelectorAll('tbody>tr')) {
            const info = talentJson(row);
            const levels = info?.maitrise;
            // A single entry means the talent has no learnt level (e.g. an inactive Ogham).
            if (!Array.isArray(levels) || levels.length < 2) continue;
            total += Number(levels[levels.length - 1]) || 0;
            const code = PROFIL_TALENT_CODES[profilEpure(info.nom ?? '')];
            if (!code) continue;
            let cursor = row;
            for (const { label, text } of profilTalentRows(code, info, c)) {
                cursor = profilDetailRow(cursor, label, text);
            }
        }
        const heading = doc.querySelector(`${container} .mh_tdtitre`);
        if (heading) heading.textContent = heading.textContent.replace(titre, `${titre} (Total : ${total}%)`);

        // FooTable creates a row's detail row on demand. When it appears after our
        // siblings, move them inside so mobile breakpoints keep them visible.
        const tbody = node.querySelector('tbody');
        if (tbody) new MutationObserver((records) => {
            for (const { addedNodes } of records) {
                for (const added of addedNodes) {
                    if (added.nodeType !== 1 || !added.matches('tr.footable-detail-row')) continue;
                    const details = added.querySelector('table.footable-details > tbody');
                    if (!details) continue;
                    while (added.nextElementSibling?.matches('tr.detail')) details.append(added.nextElementSibling);
                }
            }
        }).observe(tbody, { childList: true });
    }
}
