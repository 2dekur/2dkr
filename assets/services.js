/* Packs, options et comparateur : mêmes données et même panier que la boutique. */
(function () {
  const c = DKR.catalogue;
  const money = DKR.euros;
  const esc = v => String(v).replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const commission = (c.commission || {}).pourcent || 0;
  const total = DKR.prixFinalArticle;
  const calcBase = (id, n) => id === 'argent-custom'
    ? (n <= 50 ? Math.max(2, Math.ceil(n * 0.22)) : n <= 200 ? Math.ceil(n * 0.17) : Math.ceil(n * 0.148))
    : Math.max(10, Math.ceil(n * 0.9));
  const calcNom = (id, n) => id === 'argent-custom' ? ('+' + n + 'M GTA$') : (n + ' V\xe9hicules modd\xe9s');
  const promoActif = DKR.promoActive();
  const add = item => '<button class="btn sv-add" type="button" data-service-add="' + esc(item.id) + '">Ajouter au panier <i class="fa-solid fa-plus" aria-hidden="true"></i></button>';
  const price = item => {
    const totalItem = total(item);
    const promoItem = promoActif && DKR.enPromo(item);
    const prixActuel = DKR.prixAvecCommission(DKR.prixDe(item) + DKR.fraisDe(item));
    const hwReduced = !promoItem && totalItem < prixActuel;
    const before = hwReduced ? '<div class="hw-price-before"><s>' + money(prixActuel) + '</s><span>−10 %</span></div>' : '';
    const smallText = promoItem ? 'Promo nov.' : hwReduced ? 'Offre Halloween \xb7 jusqu\'au 31 octobre inclus' : 'Prix tout compris';
    return '<div class="sv-price">' + before + '<strong>' + money(totalItem) + '</strong><span>prix final</span><small>' + smallText + '</small></div>';
  };
  const feature = (label, value) => '<li><span>' + label + '</span><b>' + esc(value) + '</b></li>';

  function rendre() {
  const expressActif = DKRPanier.liste().some(a => a.id === 'express');
  document.querySelector('#sv-packs').innerHTML = c.packs.map((p,i) => '<article class="sv-pack sv-' + esc(p.style) + '">' +
    '<div class="sv-pack-top"><span class="mono">FORMULE 0' + (i+1) + '</span><span class="sv-tier">' + (p.compteNeuf ? 'Compte + jeu inclus' : 'Ton compte') + '</span></div>' +
    '<h3>' + esc(p.nom.replace('Pack ','')) + '</h3><p class="sv-cash">' + esc(p.argent.replace(' 000 000$', 'M')) + '<span> GTA$</span></p>' +
    price(p) + '<ul class="sv-features">' + feature('Niveau RP',p.rp) + feature('Véhicules moddés',p.vehicules) + feature('Tenues moddées',p.tenues) + feature('Stats max',p.stats ? 'Incluses' : 'Non incluses') + feature('Délai estimé', expressActif && p.delaiExpress ? p.delaiExpress : p.delai) + '</ul>' +
    '<p class="sv-bonus">' + (p.bonus.length ? esc(p.bonus.join(' · ')) : 'Les essentiels, sans options supplémentaires.') + '</p>' + (promoActif && p.prixPromo != null ? '<div class="sv-promo-legend"><s>' + money(DKR.prixAvecCommission(DKR.prixNormal(p))) + '</s> avant promo</div>' : '') + add(p) + '</article>').join('');

  const rows = [ ['Total avec commission', p => money(total(p)) + (promoActif && p.prixPromo != null ? '<br><s class="sv-tbl-old">' + money(DKR.prixAvecCommission(DKR.prixNormal(p))) + '</s>' : ''), true],['Argent GTA$', p => p.argent], ['Niveau RP', p => p.rp], ['Véhicules', p => p.vehicules], ['Tenues', p => p.tenues], ['Délai estimé', p => expressActif && p.delaiExpress ? p.delaiExpress : p.delai], ['Compte avec jeu', p => p.compteNeuf ? 'Inclus' : 'Non inclus'], ['Bonus', p => p.bonus.join(', ') || '—'] ];
  document.querySelector('#sv-compare').innerHTML = '<table><caption class="sr-only">Comparaison des cinq packs GTA Online</caption><thead><tr><th scope="col">Dans ton pack</th>' + c.packs.map(p=>'<th scope="col">'+esc(p.nom)+'</th>').join('') + '</tr></thead><tbody>' + rows.map(([label,f,raw])=>'<tr><th scope="row">'+label+'</th>'+c.packs.map(p=>'<td>'+(raw?f(p):esc(f(p)))+'</td>').join('')+'</tr>').join('') + '</tbody></table>';

  document.querySelector('#sv-options').innerHTML = c.options.map(g => '<article class="sv-option-group"><div class="sv-group-title"><i class="fa-solid ' + esc(g.icone) + '" aria-hidden="true"></i><h3>' + esc(g.titre) + '</h3></div>' + g.items.map(o => o.custom
    ? '<div class="sv-option sv-calc"><div><h4>' + (o.id === 'argent-custom' ? 'Autre montant' : 'Autre nombre') + '</h4></div><div class="sv-option-buy sv-calc-buy"><input type="number" min="1" max="9999" class="sv-calc-input" data-id="' + esc(o.id) + '" placeholder="' + (o.id === 'argent-custom' ? 'Ex. 75' : 'Ex. 15') + '"><span class="sv-calc-unit">' + (o.id === 'argent-custom' ? 'M GTA$' : 'v\xe9h.') + '</span><b class="sv-calc-prix">—</b><button class="add" type="button" disabled data-service-add="' + esc(o.id) + '" aria-label="Ajouter au panier"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div></div>'
    : '<div class="sv-option"><div><h4>'+esc(o.nom)+'</h4>'+(o.delai?'<small>D\xe9lai estim\xe9 : '+esc(o.delai)+'</small>':'')+'</div><div class="sv-option-buy"><b>'+money(total(o))+'</b><button class="add" type="button" data-service-add="'+esc(o.id)+'" aria-label="Ajouter '+esc(o.nom)+' au panier"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div></div>'
  ).join('')+'</article>').join('');

  document.querySelector('#sv-accounts').innerHTML = c.comptes.map(a=>'<article class="sv-account"><div><span class="mono">Compte fourni</span><h3>'+esc(a.nom)+'</h3><p>'+esc(a.description)+'</p></div><div>'+price(a)+add(a)+'</div></article>').join('');
  document.querySelectorAll('.sv-commission').forEach(e=>e.textContent=commission+' %');
  document.querySelector('#sv-from').textContent=money(Math.min(...c.packs.map(total)));
  }
  DKRPanier.surChangement(rendre);
  document.addEventListener('dkr:seasonchange', rendre);

  document.querySelector('main').addEventListener('input', e => {
    const input = e.target.closest('.sv-calc-input');
    if (!input) return;
    const id = input.dataset.id;
    const n = Math.round(parseFloat(input.value) || 0);
    const opt = input.closest('.sv-option');
    const prixEl = opt.querySelector('.sv-calc-prix');
    const btn = opt.querySelector('[data-service-add]');
    if (!n || n < 1) { prixEl.textContent = '—'; btn.disabled = true; return; }
    const base = calcBase(id, n);
    prixEl.textContent = money(DKR.prixAvecCommission(base));
    btn.disabled = false;
    c.options.forEach(g => { const o = g.items.find(i => i.id === id); if (o) { o.prix = base; delete o.prixPromo; o.nom = calcNom(id, n); } });
  });

  document.querySelector('main').addEventListener('click', e => {
    const b=e.target.closest('[data-service-add]');
    if (!b) return;
    DKRPanier.ajouter(b.dataset.serviceAdd);
    document.querySelector('#sv-feedback').textContent=DKRPanier.trouver(b.dataset.serviceAdd).nom+' ajouté au panier.';
    document.querySelector('#cart-open').click();
  });
})();
