/* =====================================================================
   2DKR — CATALOGUE (fichier unique des prix)
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour changer un prix, un pack ou une
   promo. La page Services et le Calculateur se mettent à jour tout seuls.

   - prix       : prix normal (en €)
   - prixPromo  : prix pendant la promo (laisser vide / supprimer si pas de promo)
   - promo.fin  : date et heure de fin. Après cette date, la promo
                  disparaît toute seule et les prix normaux s'affichent.
   - nouveauxTarifs : nouveaux prix appliqués automatiquement à partir de
                  "date". Avant cette date, le site prévient les clients.
                  Une fois la date passée, tu peux recopier ces prix dans
                  "prix" et vider la liste.

   Astuce : ajoute ?apercu=2026-10-08 à l'adresse d'une page pour voir le
   site comme s'il était à cette date (rien n'est changé pour les autres).
   ===================================================================== */

window.DKR_CATALOGUE = {

  halloween: {
    debut: '2026-10-25T00:00:00+02:00',
    fin: '2026-11-01T00:00:00+01:00',
    reduction: 10
  },

  promo: {
    titre: 'Promo Novembre',
    reduction: "jusqu'à −40%",
    texte: 'sur les packs, options et comptes, commission offerte !',
    fin: '2026-11-30T23:59:59+01:00'
  },

  // Garantie anti-ban : montant minimum dépensé dans la boutique pour être couvert.
  garantie: {
    minimum: 40
  },

  // Codes promo et parrainage (un seul code par commande).
  //   bienvenue : code public, affiché sur le site.
  //   parrains  : codes cachés. On ne met JAMAIS le code en clair, seulement son
  //               empreinte SHA-256 de « 2DKR:CODE » (en majuscules). Pour la calculer
  //               dans PowerShell (remplace DKR-ALEX-7Q2 par le code du parrain) :
  //   [BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes('2DKR:DKR-ALEX-7Q2'))).Replace('-','').ToLower()
  //               nom : pseudo affiché · filleuls : nombre de filleuls validés (15 € dépensés chacun).
  codes: {
    bienvenue: { code: 'BIENVENUE10', reduction: 10, minimum: 10 },
    parrainage: { reduction: 5, filleulsRequis: 5, minimumFilleul: 15 },
    parrains: {
      // 'empreinte_sha256': { nom: 'Alex', filleuls: 0 },
    }
  },

  // Frais de service 2DKR, affichés dans une bulle "+ X€" à côté de chaque prix.
  //   pourcent     : % par pack (plus le pack prend de temps, plus le % est élevé)
  //   defaut       : % pour les options à la carte et les comptes
  //   fixeCommande : montant ajouté une seule fois par commande (couvre le fixe PayPal)
  //   Les frais commencent en même temps que les nouveaux tarifs (nouveauxTarifs.date).
  //   Mets 0 pour ne pas mettre de frais.
  frais: {
    pourcent: {},
    defaut: 0,
    fixeCommande: 0
  },

  // Packs : chaque info a sa propre ligne, pour les cartes ET le tableau comparatif.
  //   argent   : montant affiché       delai     : estimation
  //   vehicules / tenues : nombre (ou texte, ex. '20 (max)')
  //   rp       : niveau RP             stats     : true = stats max incluses
  //   bonus    : liste des extras      compteNeuf: true = compte fourni (jeu inclus)
  //   populaire: true = mis en avant
  packs: [
    {
      id: 'bronze', nom: 'Pack Bronze', badge: 'Bronze', style: 'bronze',
      prix: 8, prixPromo: 6,
      argent: '50 000 000$', delai: '2 jours', delaiExpress: '1 jour', vehicules: 5, tenues: 5, rp: '120', stats: true,
      bonus: [],
      info: 'Réalisé sur votre compte'
    },
    {
      id: 'argent', nom: 'Pack Argent', badge: 'Argent', style: 'silver',
      prix: 13, prixPromo: 10,
      argent: '100 000 000$', delai: '4 jours', delaiExpress: '2 jours', vehicules: 10, tenues: 10, rp: '200', stats: true,
      bonus: ['Déblocages RP', 'Toutes les armes'],
      info: 'Réalisé sur votre compte'
    },
    {
      id: 'or', nom: 'Pack Or', badge: 'Or', style: 'gold',
      prix: 19, prixPromo: 13,
      argent: '150 000 000$', delai: '5 jours', delaiExpress: '3 jours', vehicules: 15, tenues: 15, rp: 'Au choix', stats: true,
      bonus: ['Déblocages RP', 'Toutes les armes', 'Business'],
      info: 'Réalisé sur votre compte'
    },
    {
      id: 'platine', nom: 'Pack Platine', badge: 'Platine', style: 'plat',
      prix: 26, prixPromo: 17,
      argent: '200 000 000$', delai: '7 jours', delaiExpress: '4 jours', vehicules: 20, tenues: '20 (max)', rp: 'Au choix', stats: true,
      bonus: ['Tous déblocages', 'Déblocages RP', 'Toutes les armes', 'Manoirs', 'Business'],
      info: 'Réalisé sur votre compte'
    },
    {
      id: 'ultime', nom: 'Pack Ultime', badge: 'Ultime · Populaire', style: 'ultimate', populaire: true,
      prix: 70, prixPromo: 42,
      argent: '300 000 000$', delai: '10 jours', delaiExpress: '6 jours', vehicules: 30, tenues: 20, rp: 'Au choix', stats: true,
      bonus: ['Tous déblocages', 'Déblocages RP', 'Toutes les armes', 'Manoirs', 'Business'],
      compteNeuf: true,
      info: 'Prêt à jouer'
    }
  ],

  // unique: true = une seule option de ce groupe à la fois dans le calculateur
  options: [
    {
      id: 'express', titre: 'Livraison express', titreCalc: 'Livraison express', icone: 'fa-bolt', unique: true,
      items: [
        { id: 'express', nom: 'Livraison express', detail: 'Prioritaire — délai réduit de 3 jours', prix: 5, prixPromo: 5 }
      ]
    },
    {
      id: 'argent', titre: 'Argent supplémentaire', titreCalc: 'Argent GTA Online', icone: 'fa-coins', unique: true,
      items: [
        { id: 'm5',   nom: '+5M GTA$',   detail: '+5 000 000$',   delai: '24h',     prix: 2,  prixPromo: 2,  nouveau: true },
        { id: 'm10',  nom: '+10M GTA$',  detail: '+10 000 000$',  delai: '24h',     prix: 3,  prixPromo: 3 },
        { id: 'm20',  nom: '+20M GTA$',  detail: '+20 000 000$',  delai: '24h',     prix: 5,  prixPromo: 4 },
        { id: 'm30',  nom: '+30M GTA$',  detail: '+30 000 000$',  delai: '24h',     prix: 7,  prixPromo: 6 },
        { id: 'm50',  nom: '+50M GTA$',  detail: '+50 000 000$',  delai: '48h',     prix: 10, prixPromo: 8 },
        { id: 'm100', nom: '+100M GTA$', detail: '+100 000 000$', delai: '4 jours', prix: 18, prixPromo: 14 },
        { id: 'm200', nom: '+200M GTA$', detail: '+200 000 000$', delai: '7 jours', prix: 30, prixPromo: 23 },
        { id: 'm250', nom: '+250M GTA$', detail: '+250 000 000$', delai: '8 jours', prix: 36, prixPromo: 28 },
        { id: 'argent-custom', nom: 'Montant personnalis\xe9', prix: 0, custom: true }
      ]
    },
    {
      id: 'niveau', titre: 'Niveau & Stats', titreCalc: 'Niveau & Statistiques', icone: 'fa-chart-line', unique: false,
      items: [
        { id: 'niveau', nom: 'Niveau au choix', detail: 'Niveau au choix', prix: 5, prixPromo: 4 },
        { id: 'stats',  nom: 'Stats max',       detail: 'Stats max (Course, Tir, Apnée...)', prix: 2, prixPromo: 2 }
      ]
    },
    {
      id: 'vehicules', titre: 'Véhicules & Tenues', titreCalc: 'Véhicules & Tenues', icone: 'fa-car', unique: false,
      items: [
        { id: 'v10', nom: '10 Véhicules moddés', prix: 10, prixPromo: 8 },
        { id: 'v20', nom: '20 Véhicules moddés', prix: 18, prixPromo: 14 },
        { id: 't5',  nom: '5 Tenues moddées',    prix: 5,  prixPromo: 4, groupe: 'tenues' },
        { id: 't20', nom: '20 Tenues (Max)',      prix: 20, prixPromo: 15, groupe: 'tenues' },
        { id: 'vehicules-custom', nom: 'Véhicules (nombre libre)', prix: 0, custom: true }
      ]
    }
  ],

  // Mod menus (page Mod menus) : s'ajoutent au panier, mais les codes promo /
  // parrain ne s'y appliquent pas (sansCode: true).
  //   formule : précision affichée sous le nom · be : badge « BE » · vie : licence à vie
  //   bientot : menu annoncé, pas encore en vente · exclusif : vendu seulement chez DekurMods
  menus: [
    // bientot : true = affiché « Bientôt disponible », pas encore au panier (mettre un prix et retirer bientot pour l'ouvrir)
    // exclusif : true = badge « Exclusif DekurMods »
    { id: 'cherax-standard', nom: 'Cherax Standard', menu: 'Cherax', vie: true, formule: 'Standard', prix: 21, sansCode: true },
    { id: 'cherax-premium',  nom: 'Cherax Premium',  menu: 'Cherax', vie: true, formule: 'Premium',  prix: 42, sansCode: true },
    { id: 'yari',  nom: 'Yari (BE, à vie)',  menu: 'Yari',  be: true, vie: true, prix: 92, sansCode: true },
    { id: 'lexis', nom: 'Lexis (BE, à vie)', menu: 'Lexis', be: true, vie: true, prix: 109, sansCode: true }
  ],

  // Commission DekurMods, ajoutée au total du panier (même taux pour tout le monde).
  //   Elle inclut l'aide à l'installation du menu.
  // Commission offerte pendant la promo novembre — remettre à 20 le 1er décembre
  commission: { libelle: 'Commission', pourcent: 20 },

  comptes: [
    {
      id: 'compte-complet', nom: 'Compte Complet',
      description: 'Compte fourni avec jeu inclus + 30M GTA$ + RP 120 + stats max.',
      prix: 22, prixPromo: 18
    },
    {
      id: 'compte-simple', nom: 'Option Compte Simple',
      description: 'Compte fourni avec le jeu inclus.',
      prix: 16, prixPromo: 15
    }
  ]
};

/* ---------- Outils (ne pas modifier) ---------- */
window.DKR = {
  catalogue: window.DKR_CATALOGUE,

  // Heure actuelle (ou date d'aperçu avec ?apercu=AAAA-MM-JJ dans l'adresse)
  maintenant: function () {
    try {
      var a = new URLSearchParams(location.search).get('apercu');
      if (a && !isNaN(new Date(a + 'T12:00:00+02:00'))) return new Date(a + 'T12:00:00+02:00').getTime();
    } catch (e) {}
    return Date.now();
  },

  promoActive: function () {
    var p = window.DKR_CATALOGUE.promo;
    return !!(p && p.fin && DKR.maintenant() < new Date(p.fin).getTime());
  },

  nouveauxTarifsActifs: function () {
    var n = window.DKR_CATALOGUE.nouveauxTarifs;
    return !!(n && n.date && DKR.maintenant() >= new Date(n.date).getTime());
  },

  // Les nouveaux tarifs sont annoncés mais pas encore en place
  nouveauxTarifsAVenir: function () {
    var n = window.DKR_CATALOGUE.nouveauxTarifs;
    return !!(n && n.date && Object.keys(n.prix || {}).length && !DKR.nouveauxTarifsActifs());
  },

  // Prix normal (hors promo), en tenant compte des nouveaux tarifs
  prixNormal: function (item) {
    var n = window.DKR_CATALOGUE.nouveauxTarifs;
    if (DKR.nouveauxTarifsActifs() && n.prix[item.id] != null) return n.prix[item.id];
    return item.prix;
  },

  // Prix réellement payé : prix promo si la promo est en cours, sinon prix normal
  prixDe: function (item) {
    return DKR.enPromo(item) ? item.prixPromo : DKR.prixNormal(item);
  },

  enPromo: function (item) {
    return item.prixPromo != null && DKR.promoActive();
  },

  // % de frais d'un article
  // Les frais démarrent avec les nouveaux tarifs (annoncés à l'avance)
  fraisActifs: function () {
    var n = window.DKR_CATALOGUE.nouveauxTarifs;
    return !n || !n.date || DKR.nouveauxTarifsActifs();
  },

  pourcentFrais: function (item) {
    if (!DKR.fraisActifs()) return 0;
    var f = window.DKR_CATALOGUE.frais || {};
    var p = (f.pourcent || {})[item.id];
    return p != null ? p : (f.defaut || 0);
  },

  // Frais fixes ajoutés une fois par commande
  fraisFixe: function () {
    if (!DKR.fraisActifs()) return 0;
    return (window.DKR_CATALOGUE.frais || {}).fixeCommande || 0;
  },

  // Montant des frais en % (arrondi au centime), calculé sur le prix payé
  fraisDe: function (item) {
    return Math.round(DKR.prixDe(item) * DKR.pourcentFrais(item)) / 100;
  },

  // Texte "Frais transparents" (section Paiements & frais), selon le catalogue
  texteFrais: function () {
    var c = window.DKR_CATALOGUE, cf = c.frais || {}, pc = cf.pourcent || {};
    var pcts = c.packs.map(function (p) { return pc[p.id] != null ? pc[p.id] : (cf.defaut || 0); });
    var min = Math.min.apply(null, pcts), max = Math.max.apply(null, pcts);
    var regle = 'des frais de <strong>' + (min === max ? min : min + ' à ' + max) + ' %</strong> selon le pack : plus un pack demande de temps, plus le % est élevé (' + (cf.defaut || 0) + ' % sur les options et les comptes)' +
      (cf.fixeCommande ? ', plus <strong>' + DKR.euros(cf.fixeCommande) + ' une seule fois par commande</strong>' : '');
    if (!max && !cf.fixeCommande) return 'Le prix affiché est celui que tu paies : <strong>aucun frais</strong> n\'est ajouté.';
    if (DKR.fraisActifs()) return 'Il y a ' + regle + '. Ils sont affichés dans une bulle à côté de chaque prix, et le total est toujours indiqué.';
    return '<strong>Aucun frais</strong> pour le moment. ' + c.nouveauxTarifs.annonce.replace(/^Nouveaux tarifs à partir/, 'À partir') + ', il y aura ' + regle + ', affichés à côté de chaque prix.';
  },

  gta6Actif: function (instant) {
    var g = window.DKR_CATALOGUE.gta6;
    if (!g || !g.debut) return false;
    var t = instant == null ? DKR.maintenant() : instant;
    var debut = Date.parse(g.debut);
    return t >= debut && t < debut + (g.duree || 24) * 3600000;
  },

  halloweenActif: function (instant) {
    var h = window.DKR_CATALOGUE.halloween;
    var t = instant == null ? Date.now() : instant;
    return !!h && t >= Date.parse(h.debut) && t < Date.parse(h.fin);
  },

  halloweenEligible: function (item) {
    var c = window.DKR_CATALOGUE;
    return c.packs.concat(c.comptes).some(function (a) { return a.id === item.id; }) ||
      c.options.some(function (g) { return g.items.some(function (a) { return a.id === item.id; }); });
  },

  prixFinalArticle: function (item) {
    var normal = DKR.prixAvecCommission(DKR.prixDe(item) + DKR.fraisDe(item));
    if (!DKR.halloweenActif() || !DKR.halloweenEligible(item)) return normal;
    // Arrondi en faveur du client : au moins 10 %, sans réintroduire de centimes.
    return Math.floor(normal * (1 - window.DKR_CATALOGUE.halloween.reduction / 100) + 0.00000001);
  },

  // Prix final arrondi par article : identique sur les cartes et pour plusieurs unités au panier.
  prixAvecCommission: function (prix) {
    var taux = DKR.promoActive() ? 0 : ((window.DKR_CATALOGUE.commission || {}).pourcent || 0);
    return Math.ceil(prix * (1 + taux / 100) - 0.00000001);
  },

  // Affichage d'un montant : "9€" ou "9,27€"
  euros: function (n) {
    n = Math.round(n * 100) / 100;
    return (n % 1 === 0 ? String(n) : n.toFixed(2).replace('.', ',')) + '€';
  }
};

/* Garantie : met le bon minimum partout (.guar-min) et retire la mention
   « à partir du 7 octobre » (.guar-min-note) une fois les nouveaux tarifs en place */
document.addEventListener('DOMContentLoaded', function () {
  var g = window.DKR_CATALOGUE.garantie;
  if (!g) return;
  var nouveau = g.minimumNouveauxTarifs != null && DKR.nouveauxTarifsActifs();
  var min = (nouveau ? g.minimumNouveauxTarifs : g.minimum) + ' €';
  document.querySelectorAll('.guar-min').forEach(function (el) { el.textContent = min; });
  document.querySelectorAll('.guar-min-note').forEach(function (el) { if (nouveau || g.minimumNouveauxTarifs == null) el.remove(); });
});
