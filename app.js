"use strict";
// ─── Réglage PayPal ───────────────────────────────────────────────
// Votre identifiant PayPal.me (la fin de https://paypal.me/VOTRE-ID).
// Ce n'est PAS une clé secrète : c'est un lien public de paiement.
// Laissez vide ("") pour masquer l'option PayPal.
const PAYPAL_ME = "BertrandAudrey";
// ──────────────────────────────────────────────────────────────────
const PAYPAL_OK = /^[A-Za-z0-9]{1,20}$/.test(PAYPAL_ME);

// ─── Réglage Google Sheets (suivi des ventes) ─────────────────────
// URL de l'application Web Apps Script (https://script.google.com/macros/s/…/exec).
// Laissez vide ("") pour ne rien envoyer.
const SHEET_URL = "https://script.google.com/macros/s/AKfycbwNyZaqmb0GdPdP9uq-dRwe-Mxo1Bi0bVNvQEg9UYf-4hR8EM13y8dzfsHY0i2I18Aohw/exec";
// ──────────────────────────────────────────────────────────────────
const SHEET_OK = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(SHEET_URL);

const PRODUCTS = [
  {id:1, cat:"sweet", img:"p01.jpg", price:3, brand:"Boehli",
   fr:{n:"Bretzel brûlé", s:"Croustillant et caramélisé · 100 g", d:"Des bretzels d'Alsace croustillants et caramélisés, une gourmandise sucrée-salée irrésistible.", o:"Gundershoffen (67)"},
   en:{n:"Caramelised Pretzels", s:"Crunchy & caramelised · 100 g", d:"Crunchy caramelised Alsatian pretzels — an irresistible sweet and salty treat.", o:"Gundershoffen (67)"}},
  {id:2, cat:"sweet", img:"p02.jpg", price:5, brand:"Boehli",
   fr:{n:"Bretzels au chocolat noir", s:"100 g", d:"De savoureux bretzels d'Alsace, croustillants, enrobés d'un délicieux chocolat noir.", o:"Gundershoffen (67)"},
   en:{n:"Dark Chocolate Pretzels", s:"100 g", d:"Crunchy Alsatian pretzels coated in delicious dark chocolate.", o:"Gundershoffen (67)"}},
  {id:3, cat:"sweet", img:"p03.jpg", price:12, brand:"Boulangerie JK",
   fr:{n:"Bredele de Noël", s:"200 g", d:"Un assortiment de délicieux bredele alsaciens, selon la recette artisanale de la Boulangerie JK.", o:"Val de Moder (67)"},
   en:{n:"Christmas Bredele", s:"200 g", d:"An assortment of traditional Alsatian Christmas cookies, handmade by Boulangerie JK.", o:"Val de Moder (67)"}},
  {id:4, cat:"sweet", img:"p04.jpg", price:8, brand:"Les Saveurs de Line",
   fr:{n:"Confiture de Noël", s:"Artisanale · 200 g", d:"Une délicieuse confiture de Noël aux pommes, raisins secs et épices de Noël, préparée artisanalement.", o:"Ingwiller (67)"},
   en:{n:"Christmas Jam", s:"Handmade · 200 g", d:"A delicious Christmas jam with apples, raisins and Christmas spices, handmade locally.", o:"Ingwiller (67)"}},
  {id:5, cat:"sweet", img:"p05.jpg", price:5, brand:"Nutella®",
   fr:{n:"Nutella", s:"Pâte à tartiner · 220 g", d:"La célèbre pâte à tartiner onctueuse, aux noisettes et au cacao.", o:""},
   en:{n:"Nutella", s:"Hazelnut spread · 220 g", d:"The famous creamy hazelnut and cocoa spread.", o:""}},
  {id:6, cat:"drinks", img:"p06.jpg", price:1, brand:"Carola",
   fr:{n:"Carola Verte", s:"Eau finement pétillante · 1 L", d:"Une eau de source alsacienne aux fines bulles et à la pétillance légère, idéale pour accompagner les repas.", o:"Ribeauvillé (68)"},
   en:{n:"Carola Verte", s:"Lightly sparkling water · 1 L", d:"Alsatian spring water with fine, light bubbles — ideal with meals.", o:"Ribeauvillé (68)"}},
  {id:7, cat:"drinks", img:"p07.jpg", price:3, brand:"Sautter",
   fr:{n:"Jus local Sautter", s:"Pomme, raisin ou pomme‑cerise · 1 L", d:"Jus de fruits alsacien, simplement pressé puis pasteurisé, pour préserver tout son goût authentique.", o:"Alsace"},
   en:{n:"Sautter Local Juice", s:"Apple, grape or apple‑cherry · 1 L", d:"Alsatian fruit juice, simply pressed and pasteurised to keep its authentic taste.", o:"Alsace"}},
  {id:8, cat:"drinks", img:"p08.jpg", price:3, brand:"Bio", bio:true,
   fr:{n:"Jus de fruits Bio", s:"Orange ou multifruit · 1 L", d:"Jus de fruits biologiques, sans conservateur ni colorant.", o:"Alsace"},
   en:{n:"Organic Fruit Juice", s:"Orange or multifruit · 1 L", d:"Organic fruit juices with no preservatives or colourings.", o:"Alsace"}},
  {id:15, cat:"drinks", img:"p15.jpg", price:5, brand:"Yogi Tea®", bio:true,
   fr:{n:"Christmas Tea Bio", s:"Infusion de Noël · 17 sachets", d:"Une infusion de Noël aux notes douces et épicées : rooibos, honeybush, cardamome et cannelle. Sans caféine.", o:""},
   en:{n:"Organic Christmas Tea", s:"Christmas herbal tea · 17 bags", d:"A sweet and spicy Christmas infusion: rooibos, honeybush, cardamom and cinnamon. Caffeine‑free.", o:""}},
  {id:9, cat:"drinks", img:"p09.jpg", price:5, brand:"Coca‑Cola",
   fr:{n:"Coca‑Cola Goût Original", s:"0,75 L", d:"La boisson iconique et rafraîchissante, à partager en toute convivialité.", o:""},
   en:{n:"Coca‑Cola Original", s:"0.75 L", d:"The iconic refreshing soft drink, made for sharing.", o:""}},
  {id:10, cat:"drinks", img:"p10.jpg", price:6, brand:"Licorne", alc:true,
   fr:{n:"Bière de Noël Licorne", s:"1 L · 5,8 % vol.", d:"Bière de saison ambrée, au caractère doux et généreux, aux notes caramélisées et légèrement épicées.", o:"Saverne (67)"},
   en:{n:"Licorne Christmas Beer", s:"1 L · 5.8% ABV", d:"Amber seasonal beer, smooth and generous, with caramel and gently spiced notes.", o:"Saverne (67)"}},
  {id:11, cat:"wine", img:"p11.jpg", price:18, brand:"Cave Becht", alc:true,
   fr:{n:"Crémant d'Alsace", s:"Vin pétillant · 37,5 cl", d:"Un Crémant d'Alsace raffiné, à la bulle fine et élégante, élaboré par la cave Becht.", o:"Dorlisheim (67)"},
   en:{n:"Crémant d'Alsace", s:"Sparkling wine · 37.5 cl", d:"A refined Crémant d'Alsace with fine, elegant bubbles, from the Becht winery.", o:"Dorlisheim (67)"}},
  {id:12, cat:"wine", img:"p12.jpg", price:25, brand:"Cave Becht", alc:true,
   fr:{n:"Crémant d'Alsace", s:"Vin pétillant · 75 cl", d:"Un Crémant d'Alsace raffiné, à la bulle fine et élégante, élaboré par la cave Becht.", o:"Dorlisheim (67)"},
   en:{n:"Crémant d'Alsace", s:"Sparkling wine · 75 cl", d:"A refined Crémant d'Alsace with fine, elegant bubbles, from the Becht winery.", o:"Dorlisheim (67)"}},
  {id:13, cat:"wine", img:"p13.jpg", price:20, brand:"Cave Becht", alc:true,
   fr:{n:"Gewurztraminer", s:"Vin blanc doux · 75 cl", d:"Vin blanc aromatique et gourmand, aux notes intenses de litchi, de rose et d'épices.", o:"Dorlisheim (67)"},
   en:{n:"Gewurztraminer", s:"Sweet white wine · 75 cl", d:"Aromatic, indulgent white wine with intense notes of lychee, rose and spice.", o:"Dorlisheim (67)"}},
  {id:14, cat:"wine", img:"p14.jpg", price:25, brand:"Cave Becht", alc:true,
   fr:{n:"Pinot Noir", s:"Vin rouge d'Alsace · 75 cl", d:"Un Pinot Noir élégant et fruité, aux arômes de cerise et de fruits rouges, avec une belle souplesse en bouche.", o:"Dorlisheim (67)"},
   en:{n:"Pinot Noir", s:"Alsace red wine · 75 cl", d:"An elegant, fruity Pinot Noir with cherry and red-berry aromas and a smooth finish.", o:"Dorlisheim (67)"}},
  {id:16, cat:"wine", img:"p16.jpg", price:10, brand:"Hepp", alc:true,
   fr:{n:"Vin Chaud Rouge", s:"Préparation à chauffer · 75 cl", d:"Une préparation artisanale pour un vin chaud maison : vin rouge aromatisé aux épices de Noël, à chauffer doucement.", o:"Alsace"},
   en:{n:"Red Mulled Wine", s:"Ready to heat · 75 cl", d:"An artisanal mulled wine: red wine flavoured with Christmas spices, just heat it gently.", o:"Alsace"}},
];

const T = {
  fr:{heroText:"Bienvenue ! Servez‑vous dans notre petite boutique de Noël : douceurs, jus et vins d'Alsace, sélectionnés chez des producteurs locaux.",
      s1t:"Choisissez", s1:"Ajoutez ce que vous prenez à votre panier.",
      s2t:"Calculez", s2:"Le total s'affiche automatiquement.",
      s3t:"Réglez", s3:"En espèces dans la tirelire ou par PayPal.", s3cash:"Déposez l'argent et les étiquettes dans la tirelire.",
      all:"Tout", sweet:"Gourmandises", drinks:"Boissons", wine:"Vins d'Alsace",
      add:"Ajouter", seeCart:"Voir mon panier", items:n=>n+(n>1?" articles":" article"),
      cartTitle:"Mon panier", total:"Total", empty:"Votre panier est vide.",
      instr:"💶 Déposez <b>{t}</b> en espèces ainsi que <b>les étiquettes</b> des produits dans la <b>tirelire</b>. Merci !",
      balance:"Solde à régler", cashBtn:"J'ai payé {t} en espèces", cashConfirm:"Confirmez‑vous avoir déposé {t} et les étiquettes dans la tirelire ?", yesPaid:"Oui, c'est payé ✓", cancel:"Annuler",
      ppConfirm:"Avez‑vous bien terminé votre paiement PayPal de {t} ?", ppYes:"Oui, paiement envoyé ✓", ppNo:"Non, pas encore",
      paidMsg:"Paiement de {t} enregistré ({m}).", mCash:"espèces", mPP:"PayPal", alreadyPaid:"Déjà réglé pendant votre séjour : {t}",
      cashT:"💶 En espèces", cash:"Déposez <b>{t}</b> et <b>les étiquettes</b> des produits dans la <b>tirelire</b>.",
      or:"— ou —", ppT:"💳 Par PayPal ou carte bancaire", pp:"Paiement sécurisé sur le site officiel de PayPal. Mettez ensuite <b>les étiquettes</b> dans la tirelire.", ppBtn:"Payer {t} avec PayPal", ppNote:"S'ouvre sur paypal.com",
      done:"C'est payé ✓", thanks:"Merci !", thanksText:"Merci pour votre visite et votre soutien à l'Elsass Shop. Joyeuses fêtes et bon séjour à Strasbourg !",
      close:"Fermer",
      payTitle:"Comment régler ?", pay1:"Ajoutez vos articles au panier pour connaître le total.", pay2:"Mettez l'argent et les étiquettes correspondantes dans la tirelire de pourboire.", pay2pp:"Payez au choix : en espèces dans la tirelire, ou par PayPal / carte bancaire depuis le panier. Dans les deux cas, déposez les étiquettes dans la tirelire.", pay3:"C'est tout ! Merci pour votre confiance 🎄",
      ageNote:"L'abus d'alcool est dangereux pour la santé, à consommer avec modération. Vente d'alcool interdite aux moins de 18 ans.",
      footer:"Produits sélectionnés chez des artisans et producteurs alsaciens.", origin:"Origine", bio:"BIO", age:"18+"},
  en:{heroText:"Welcome! Help yourself to our little Christmas shop: treats, juices and Alsace wines from local producers.",
      s1t:"Choose", s1:"Add what you take to your basket.",
      s2t:"Count", s2:"The total is calculated for you.",
      s3t:"Pay", s3:"Cash in the tip jar or with PayPal.", s3cash:"Put the money and the labels in the tip jar.",
      all:"All", sweet:"Treats", drinks:"Drinks", wine:"Alsace Wines",
      add:"Add", seeCart:"View basket", items:n=>n+(n>1?" items":" item"),
      cartTitle:"My basket", total:"Total", empty:"Your basket is empty.",
      instr:"💶 Please put <b>{t}</b> in cash and <b>the product labels</b> in the <b>tip jar</b>. Thank you!",
      balance:"Balance due", cashBtn:"I paid {t} in cash", cashConfirm:"Do you confirm you put {t} and the labels in the tip jar?", yesPaid:"Yes, paid ✓", cancel:"Cancel",
      ppConfirm:"Did you complete your PayPal payment of {t}?", ppYes:"Yes, payment sent ✓", ppNo:"Not yet",
      paidMsg:"Payment of {t} recorded ({m}).", mCash:"cash", mPP:"PayPal", alreadyPaid:"Already paid during your stay: {t}",
      cashT:"💶 Cash", cash:"Put <b>{t}</b> and <b>the product labels</b> in the <b>tip jar</b>.",
      or:"— or —", ppT:"💳 PayPal or bank card", pp:"Secure payment on the official PayPal website. Then put <b>the labels</b> in the tip jar.", ppBtn:"Pay {t} with PayPal", ppNote:"Opens paypal.com",
      done:"I've paid ✓", thanks:"Thank you!", thanksText:"Thank you for your visit and for supporting the Elsass Shop. Happy holidays and enjoy Strasbourg!",
      close:"Close",
      payTitle:"How to pay?", pay1:"Add your items to the basket to see the total.", pay2:"Put the money and the matching labels in the tip jar.", pay2pp:"Pay as you prefer: cash in the tip jar, or PayPal / bank card from the basket. Either way, put the labels in the tip jar.", pay3:"That's it! Thank you for your trust 🎄",
      ageNote:"Alcohol abuse is dangerous for your health — please drink responsibly. Alcohol is not sold to anyone under 18.",
      footer:"Products selected from Alsatian artisans and producers.", origin:"Origin", bio:"ORGANIC", age:"18+"}
};

const store = {
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
let lang = store.get("es_lang", (navigator.language||"fr").startsWith("fr") ? "fr" : "en");
let cart = store.get("es_cart", {});
let filter = "all";
const eur = v => new Intl.NumberFormat(lang==="fr"?"fr-FR":"en-GB",{style:"currency",currency:"EUR"}).format(v);
const t = k => T[lang][k];

function paypalUrl(total){
  return "https://www.paypal.com/paypalme/" + encodeURIComponent(PAYPAL_ME) + "/" + total.toFixed(2) + "EUR";
}

function renderStatic(){
  document.documentElement.lang = lang;
  const alt = {s3: PAYPAL_OK ? "s3" : "s3cash", pay2: PAYPAL_OK ? "pay2pp" : "pay2"};
  document.querySelectorAll("[data-i18n]").forEach(el => el.innerHTML = t(alt[el.dataset.i18n] || el.dataset.i18n));
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang===lang));
  document.getElementById("filters").innerHTML = ["all","sweet","drinks","wine"].map(c =>
    `<button class="chip" data-f="${c}" aria-pressed="${c===filter}">${t(c)}</button>`).join("");
}

function qtyHtml(p){
  const q = cart[p.id]||0;
  return q ? `<div class="qty"><button data-dec="${p.id}" aria-label="-">−</button><span>${q}</span><button data-inc="${p.id}" aria-label="+">+</button></div>`
           : `<button class="add" data-inc="${p.id}">${t("add")}</button>`;
}

function renderCatalog(){
  const cats = filter==="all" ? ["sweet","drinks","wine"] : [filter];
  document.getElementById("catalog").innerHTML = cats.map(c => `
    <h2>${t(c)}</h2>
    <div class="grid">${PRODUCTS.filter(p=>p.cat===c).map(p => { const L=p[lang]; return `
      <article class="p">
        <div class="ph">${p.bio?`<span class="badge">${t("bio")}</span>`:""}${p.alc?`<span class="badge age">${t("age")}</span>`:""}
          <img src="img/${p.img}" alt="${L.n}" loading="lazy"></div>
        <div class="bd">
          <div class="brand">${p.brand}</div>
          <h3>${L.n}</h3>
          <div class="size">${L.s}</div>
          <p class="desc">${L.d}</p>
          ${L.o?`<div class="origin">📍 ${L.o}</div>`:""}
          <div class="buy"><span class="price">${eur(p.price)}</span><span id="q${p.id}">${qtyHtml(p)}</span></div>
        </div>
      </article>`}).join("")}</div>`).join("");
}

function totals(){
  let n=0,s=0;
  for(const [id,q] of Object.entries(cart)){const p=PRODUCTS.find(x=>x.id==id); if(p){n+=q;s+=q*p.price}}
  return {n,s};
}

function renderBar(){
  const {n,s} = totals();
  document.getElementById("bar").classList.toggle("show", n>0);
  document.getElementById("barTotal").textContent = eur(s);
  document.getElementById("barCount").textContent = t("items")(n);
}

let pending = store.get("es_pending", null);   // paiement PayPal lancé mais pas encore confirmé
let history = store.get("es_paid", []);        // paiements déjà réglés pendant le séjour
if(!Array.isArray(history)) history = [];

function paidTotal(){ return history.reduce((x,h)=>x+(+h.a||0),0); }

function header(title){
  return `<div class="dh"><h3 id="cartTitle">${title}</h3><button class="x" data-close aria-label="${t("close")}">×</button></div>`;
}

function renderCart(){
  const {n,s} = totals();
  const lines = PRODUCTS.filter(p=>cart[p.id]).map(p => `
    <div class="line"><img src="img/${p.img}" alt="">
      <div class="n">${p[lang].n}<small>${p[lang].s} · ${eur(p.price)}</small></div>
      ${qtyHtml(p)}<div class="s">${eur(p.price*cart[p.id])}</div></div>`).join("");
  const already = history.length ? `<p class="paidinfo">✅ ${t("alreadyPaid").replace("{t}",eur(paidTotal()))}</p>` : "";
  document.getElementById("cartBody").innerHTML = `
    ${header(t("cartTitle"))}
    <div class="lines">${n?lines:`<p style="color:var(--muted)">${t("empty")}</p>${already}`}</div>
    ${n?`<div class="dsum">
      <div class="big"><span>${t("balance")}</span><span>${eur(s)}</span></div>
      ${already}
      <div class="opts">
        <div class="opt"><h4>${t("cashT")}</h4>${t("cash").replace("{t}",eur(s))}
          <button class="cashbtn" data-cash>${t("cashBtn").replace("{t}",eur(s))}</button></div>
        ${PAYPAL_OK ? `<div class="or">${t("or")}</div>
        <div class="opt"><h4>${t("ppT")}</h4>${t("pp")}
          <a class="pp" href="${paypalUrl(s)}" target="_blank" rel="noopener noreferrer">${t("ppBtn").replace("{t}",eur(s))}</a>
          <div style="text-align:center;font-size:12px;color:var(--muted);margin-top:4px">🔒 ${t("ppNote")}</div></div>` : ""}
      </div></div>`:""}`;
}

function openDrawer(){ const d=document.getElementById("cart"); if(!d.open) d.showModal(); }

function confirmScreen(kind, amount){
  const q = kind==="cash" ? t("cashConfirm") : t("ppConfirm");
  document.getElementById("cartBody").innerHTML = `
    ${header(kind==="cash" ? t("cashT") : t("ppT"))}
    <div class="thanks">
      <div class="big" style="justify-content:center;margin-bottom:10px"><span>${eur(amount)}</span></div>
      <p>${q.replace("{t}","<b>"+eur(amount)+"</b>")}</p>
      <button class="done" data-confirm="${kind}">${kind==="cash" ? t("yesPaid") : t("ppYes")}</button>
      <button class="ghost" data-cancel="${kind}">${kind==="cash" ? t("cancel") : t("ppNo")}</button>
    </div>`;
  openDrawer();
}

// Retire du panier les articles réglés ; ceux ajoutés après restent dus.
function settle(snapshot, amount, method){
  for(const [id,q] of Object.entries(snapshot)){
    cart[id] = (cart[id]||0) - q; if(cart[id] <= 0) delete cart[id];
  }
  history.push({a:amount, m:method, d:Date.now()});
  store.set("es_cart", cart); store.set("es_paid", history);
  queueSale(snapshot, method);
  pending = null; store.set("es_pending", null);
  renderCatalog(); renderBar();
  const {s} = totals();
  document.getElementById("cartBody").innerHTML = `<div class="thanks"><div class="logo">${t("thanks")}</div>
    <p>${t("paidMsg").replace("{t}",eur(amount)).replace("{m}",method==="cash"?t("mCash"):t("mPP"))}</p>
    <div class="big" style="margin:10px 0 16px"><span>${t("balance")}</span><span>${eur(s)}</span></div>
    <p>${t("thanksText")}</p><button class="done" data-close>${t("close")}</button></div>`;
}

// ─── Envoi des ventes vers Google Sheets ──────────────────────────
// Chaque vente reçoit un numéro unique ; elle reste en file d'attente sur le téléphone
// jusqu'à l'envoi (utile si le Wi‑Fi coupe). La feuille ignore les doublons.
function newId(){
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  const a = new Uint8Array(16); crypto.getRandomValues(a);
  return [...a].map(b=>b.toString(16).padStart(2,"0")).join("");
}
function queueSale(items, method){
  if(!SHEET_OK) return;
  const clean = {};
  for(const [id,q] of Object.entries(items)) if(q>0) clean[id]=q;
  const q = store.get("es_queue", []);
  q.push({id:newId(), m:method, items:clean, l:lang});
  store.set("es_queue", q);
  flushQueue();
}
let flushing = false;
async function flushQueue(){
  if(!SHEET_OK || flushing) return;
  flushing = true;
  try{
    let q = store.get("es_queue", []);
    while(q.length){
      const sale = q[0];
      await fetch(SHEET_URL, {method:"POST", mode:"no-cors", headers:{"Content-Type":"text/plain;charset=utf-8"}, body:JSON.stringify(sale)});
      q = store.get("es_queue", []).filter(x => x.id !== sale.id);
      store.set("es_queue", q);
    }
  }catch(e){ /* hors ligne : on réessaiera plus tard */ }
  flushing = false;
}
window.addEventListener("online", flushQueue);

function checkPending(){
  if(pending && pending.c && Object.keys(cart).length) confirmScreen("paypal", pending.a);
}

function update(id){
  store.set("es_cart", cart);
  const p = PRODUCTS.find(x=>x.id==id);
  const slot = document.getElementById("q"+id); if(slot && p) slot.innerHTML = qtyHtml(p);
  renderBar();
  if(document.getElementById("cart").open) renderCart();
}

document.addEventListener("click", e => {
  if(e.target.closest("a.pp")){
    const {s} = totals();
    pending = {a:s, c:{...cart}}; store.set("es_pending", pending);
    setTimeout(()=>confirmScreen("paypal", s), 400);
    return;
  }
  const el = e.target.closest("button"); if(!el) return;
  if(el.dataset.inc){cart[el.dataset.inc]=(cart[el.dataset.inc]||0)+1; update(el.dataset.inc)}
  else if(el.dataset.dec){const id=el.dataset.dec; cart[id]--; if(cart[id]<=0) delete cart[id]; update(id)}
  else if(el.dataset.lang){lang=el.dataset.lang; store.set("es_lang",lang); renderAll(); if(document.getElementById("cart").open) renderCart()}
  else if(el.dataset.f){filter=el.dataset.f; renderStatic(); renderCatalog()}
  else if(el.id==="openCart"){ if(pending && pending.c) checkPending(); else { renderCart(); openDrawer(); } }
  else if("close" in el.dataset){document.getElementById("cart").close()}
  else if("cash" in el.dataset){ confirmScreen("cash", totals().s) }
  else if(el.dataset.confirm==="cash"){ settle({...cart}, totals().s, "cash") }
  else if(el.dataset.confirm==="paypal" && pending){ settle(pending.c, pending.a, "paypal") }
  else if(el.dataset.cancel==="cash"){ renderCart() }
  else if(el.dataset.cancel==="paypal"){ pending=null; store.set("es_pending",null); renderCart() }
});
document.getElementById("cart").addEventListener("click", e => { if(e.target.id==="cart") e.target.close() });
document.addEventListener("visibilitychange", () => { if(document.visibilityState==="visible") checkPending() });

function renderAll(){renderStatic(); renderCatalog(); renderBar()}
renderAll();
checkPending();
flushQueue();
