// ===== CastHer Lures · datos y pedido =====
// Aquí se cambia todo lo importante: contacto, colecciones y pajaritos.

const WHATSAPP = "34643648177"; // número con prefijo, sin + ni espacios
const INSTAGRAM = "castherlures"; // usuario sin @ (instagram.com/castherlures)
const ENVIO_GRATIS_DESDE = 50;  // en euros: a partir de este total el envío a España es gratis
const ENVIO = {                 // gastos de envío por Correos según destino, en euros
  es: {nombre: "España", precio: 4.90, gratis: true},
  eu: {nombre: "Resto de Europa", precio: 12.90, gratis: false}
};

// Colecciones de la portada. "pronto: true" muestra "Próximamente".
const COLECCIONES = [
  {id: "clasicos", nombre: "Clásicos", txt: "Los imprescindibles", tono: "c1"},
  {id: "uv-glow", nombre: "UV / Glow", txt: "Máxima visibilidad", tono: "c2", pronto: true},
  {id: "edicion-limitada", nombre: "Edición limitada", txt: "Series exclusivas", tono: "c3", pronto: true},
  {id: "accesorios", nombre: "Accesorios", txt: "Para lucir tus pajaritos", tono: "c1", portada: false} // portada: false = solo sale en el catálogo
];

// Pajaritos del catálogo. Para añadir uno nuevo, copia un bloque y cambia los datos.
//  color: Rosa, Naranja, Verde, Azul, Morado, Natural...
//  efectos: ["UV", "Glow", "Bicolor"] (vacío si no tiene)
//  tallas: ["2.5", "3.0", "3.5"] (vacío si aún no está definido)
//  stock: true = en stock, false = próximamente
//  etiqueta: "Novedad", "Glow"... (opcional, sale sobre la foto)
//  ventas: número para ordenar por "Más vendidos"
//  tipo: "Soporte"... (opcional, para lo que no es un pajarito; por defecto "Pajarito")
const PAJARITOS = [
  {id: "v2-atardecer", nombre: "V2 Atardecer", precio: 9.90, color: "Naranja", coleccion: "clasicos",
   efectos: ["Bicolor"], tallas: [], stock: true, etiqueta: "", ventas: 2,
   txt: "Pajarito para calamar y sepia, pintado y montado a mano. Plumas, ojos y plomada montados, listo para lanzar.",
   fotos: ["img/naranja-1.jpg", "img/naranja-2.jpg"]},
  {id: "v2-escama-azul", nombre: "V2 Escama azul", precio: 9.90, color: "Azul", coleccion: "clasicos",
   efectos: [], tallas: [], stock: true, etiqueta: "", ventas: 1,
   txt: "Pajarito para calamar y sepia con escamas pintadas a mano y plumas amarillas. Listo para lanzar.",
   fotos: ["img/azul-4.jpg", "img/azul-5.jpg", "img/azul-1.jpg", "img/azul-2.jpg", "img/azul-3.jpg"]},
  {id: "soporte-tentaculo-rojo", nombre: "Soporte Tentáculo Rojo", tipo: "Soporte", precio: 9.90, color: "Rojo", coleccion: "accesorios",
   efectos: [], tallas: [], stock: true, etiqueta: "Novedad", ventas: 0,
   txt: "Soporte impreso en 3D con forma de tentáculo para exhibir tu pajarito en la estantería, el escaparate o la mesa. El pajarito se apoya sobre el tentáculo y la base redonda lleva agujeros para fijarlo.",
   fotos: ["img/tentaculo-1.jpg", "img/tentaculo-2.jpg", "img/tentaculo-3.jpg", "img/tentaculo-4.jpg", "img/tentaculo-5.jpg"]}
];

// ===================================================================
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const euro = n => n.toFixed(2).replace(".", ",") + " €";
const waURL = t => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
const ICO = {
  carro: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.5-1.1L21 7H6"/></svg>',
  flecha: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.5Z"/></svg>',
  x: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};

// ----- pedido guardado en el navegador -----
let pedido = [];
try { pedido = JSON.parse(localStorage.getItem("casther-pedido")) || []; } catch (e) { pedido = []; }
pedido = pedido.filter(l => PAJARITOS.some(p => p.id === l.id));
const guarda = () => { try { localStorage.setItem("casther-pedido", JSON.stringify(pedido)); } catch (e) {} pintaPedido(); };
const prod = id => PAJARITOS.find(p => p.id === id);

function anade(id, talla = "") {
  const l = pedido.find(x => x.id === id && x.talla === talla);
  l ? l.n++ : pedido.push({id, talla, n: 1});
  guarda();
  aviso(prod(id).nombre + " añadido al pedido");
}

let tAviso;
function aviso(t) {
  let el = $(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.append(el); }
  el.textContent = t; el.classList.add("on");
  clearTimeout(tAviso); tAviso = setTimeout(() => el.classList.remove("on"), 2200);
}

let destino = "es";
try { const g = localStorage.getItem("casther-destino"); if (ENVIO[g]) destino = g; } catch (e) {}
const gratisTxt = () => "Envío gratis en España a partir de " + euro(ENVIO_GRATIS_DESDE).replace(",00", "");
function cuentas() {
  const sub = pedido.reduce((s, l) => s + prod(l.id).precio * l.n, 0), z = ENVIO[destino];
  const gratis = z.gratis && sub >= ENVIO_GRATIS_DESDE, env = gratis ? 0 : z.precio;
  return {sub, z, gratis, env, tot: sub + env};
}
function textoPedido() {
  const lin = pedido.map(l => { const p = prod(l.id); return `• ${l.n} x ${p.nombre}${l.talla ? " (" + l.talla + ")" : ""} – ${euro(p.precio * l.n)}`; });
  const c = cuentas();
  return "Hola, quiero hacer este pedido de CastHer Lures:\n" + lin.join("\n") + "\nSubtotal: " + euro(c.sub) +
    "\nEnvío (" + c.z.nombre + "): " + (c.gratis ? "gratis" : euro(c.env)) + "\nTotal: " + euro(c.tot);
}

function pintaPedido() {
  const n = pedido.reduce((s, l) => s + l.n, 0);
  $$(".badge").forEach(b => { b.textContent = n; });
  $$(".js-carro").forEach(b => b.setAttribute("aria-label", "Ver pedido, " + n + (n === 1 ? " pajarito" : " pajaritos")));
  const d = $("#pedido"); if (!d) return;
  const ul = $(".items", d), tot = pedido.reduce((s, l) => s + prod(l.id).precio * l.n, 0);
  ul.innerHTML = pedido.map((l, i) => { const p = prod(l.id); return `<li><img src="${p.fotos[0]}" alt=""><div><b>${esc(p.nombre)}</b><small>${l.talla ? "Talla " + esc(l.talla) + " · " : ""}${euro(p.precio)}</small></div>
    <div class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="Quitar uno">−</button><span>${l.n}</span><button type="button" data-i="${i}" data-d="1" aria-label="Añadir uno">+</button></div></li>`; }).join("");
  $(".empty", d).hidden = n > 0; $("footer", d).hidden = n === 0;
  const c = cuentas();
  $(".sub b", d).textContent = euro(c.sub);
  $$("input[name=destino]", d).forEach(r => { r.checked = r.value === destino; });
  $(".env span", d).textContent = "Envío (" + c.z.nombre + ")";
  $(".env b", d).textContent = c.gratis ? "Gratis" : euro(c.env);
  $(".env", d).classList.toggle("ok", c.gratis);
  $(".meta", d).hidden = !c.z.gratis;
  $(".meta span", d).textContent = c.gratis ? "¡Tienes envío gratis!" : "Te faltan " + euro(ENVIO_GRATIS_DESDE - c.sub) + " para el envío gratis";
  $(".meta i", d).style.width = Math.min(100, c.sub / ENVIO_GRATIS_DESDE * 100) + "%";
  $(".tot b", d).textContent = euro(c.tot);
  $(".js-enviar", d).href = waURL(textoPedido());
}

function montaPedido() {
  const d = document.createElement("div");
  d.className = "drawer"; d.id = "pedido";
  d.innerHTML = `<div class="bg"></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="pedT">
    <header><h2 id="pedT">Tu pedido</h2><button type="button" class="tbtn js-cerrar" aria-label="Cerrar">${ICO.x}</button></header>
    <ul class="items"></ul><p class="empty">Aún no has añadido ningún pajarito.</p>
    <footer><div class="meta"><span></span><div class="bar"><i></i></div></div>
    <fieldset class="dest"><legend>Envío por Correos a</legend>${Object.entries(ENVIO).map(([k, z]) => `<label><input type="radio" name="destino" value="${k}"> ${z.nombre} <small>${euro(z.precio)}</small></label>`).join("")}</fieldset>
    <div class="lin sub"><span>Subtotal</span><b></b></div><div class="lin env"><span>Envío</span><b></b></div>
    <div class="tot"><span>Total</span><b></b></div>
    <p class="note">${gratisTxt()}. Sin registros ni pagos en la web: el pedido se envía por WhatsApp, te confirmo disponibilidad y lo pagas por Bizum. Consulta las <a href="envios-devoluciones.html">condiciones de venta, envío y devolución</a>.</p>
    <a class="btn sq js-enviar" target="_blank" rel="noopener">${ICO.wa}Enviar pedido por WhatsApp</a></footer></div>`;
  document.body.append(d);
  const cierra = () => d.classList.remove("on");
  $(".bg", d).onclick = cierra; $(".js-cerrar", d).onclick = cierra;
  addEventListener("keydown", e => { if (e.key === "Escape") cierra(); });
  $$("input[name=destino]", d).forEach(r => r.onchange = () => { destino = r.value; try { localStorage.setItem("casther-destino", destino); } catch (e) {} pintaPedido(); });
  $(".items", d).onclick = e => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    const l = pedido[+b.dataset.i]; l.n += +b.dataset.d;
    if (l.n < 1) pedido.splice(+b.dataset.i, 1);
    guarda();
  };
  $$(".js-carro").forEach(b => b.onclick = () => { d.classList.add("on"); $(".js-cerrar", d).focus(); });
  pintaPedido();
}

// ----- ficha de producto con galería -----
function abreFicha(id) {
  const p = prod(id);
  let dlg = $("#ficha");
  if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "ficha"; dlg.className = "ficha"; document.body.append(dlg);
    dlg.onclick = e => { if (e.target === dlg) dlg.close(); }; }
  dlg.innerHTML = `<div class="in"><div class="gal"><img class="big" src="${p.fotos[0]}" alt="${esc(p.nombre)}" width="900" height="1200">
    <div class="th">${p.fotos.map((f, i) => `<button type="button" data-f="${f}" aria-label="Foto ${i + 1}" ${i ? "" : 'aria-current="true"'}><img src="${f}" alt=""></button>`).join("")}</div></div>
    <div class="tx"><span class="chip">${p.stock ? "En stock" : "Próximamente"}</span><h2>${esc(p.nombre)}</h2><p>${esc(p.txt)}</p>
    ${p.tallas.length ? `<div class="chips" role="group" aria-label="Talla">${p.tallas.map((t, i) => `<button type="button" class="chip" data-t="${t}" aria-pressed="${!i}">${t}</button>`).join("")}</div>` : ""}
    <div class="pz">${euro(p.precio)} <small class="envio">+ gastos de envío</small></div>
    <p class="gratis">${gratisTxt()}</p>
    ${p.stock ? `<button type="button" class="btn sq js-add">${ICO.carro}Añadir al pedido</button>` : ""}
    ${p.tipo ? "" : '<p style="font-size:.9rem">Cada pajarito es único, porque está hecho a mano.</p>'}</div></div>
    <button type="button" class="tbtn x" aria-label="Cerrar">${ICO.x}</button>`;
  const big = $(".big", dlg);
  $$(".th button", dlg).forEach(b => b.onclick = () => { big.src = b.dataset.f; $$(".th button", dlg).forEach(x => x.removeAttribute("aria-current")); b.setAttribute("aria-current", "true"); });
  $$("[data-t]", dlg).forEach(b => b.onclick = () => $$("[data-t]", dlg).forEach(x => x.setAttribute("aria-pressed", x === b)));
  const add = $(".js-add", dlg);
  if (add) add.onclick = () => { const t = $('[data-t][aria-pressed="true"]', dlg); anade(id, t ? t.dataset.t : ""); dlg.close(); };
  $(".x", dlg).onclick = () => dlg.close();
  dlg.showModal();
}

// ----- cabecera, contacto y arranque -----
document.addEventListener("DOMContentLoaded", () => {
  const bur = $(".burger"), menu = $(".menu");
  if (bur) bur.onclick = () => { const on = menu.classList.toggle("open"); bur.setAttribute("aria-expanded", on); };
  $$(".menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); bur && bur.setAttribute("aria-expanded", "false"); }));
  $$(".js-wa").forEach(a => { a.href = waURL("Hola, quiero información sobre los pajaritos CastHer"); a.target = "_blank"; a.rel = "noopener"; });
  $$(".js-gratis").forEach(e => { e.textContent = gratisTxt(); });
  $$(".js-ig").forEach(a => { if (INSTAGRAM) { a.href = "https://instagram.com/" + INSTAGRAM; a.hidden = false; a.target = "_blank"; a.rel = "noopener"; } });
  montaPedido();
  datosGoogle();
});

// ----- datos para Google (fichas de producto con precio y disponibilidad) -----
function datosGoogle() {
  if (!document.body.classList.contains("catalogo")) return;
  const s = document.createElement("script"); s.type = "application/ld+json";
  s.textContent = JSON.stringify({"@context": "https://schema.org", "@graph": PAJARITOS.map(p => ({
    "@type": "Product", "name": p.tipo ? p.nombre + " CastHer" : "Pajarito CastHer " + p.nombre, "description": p.txt, "sku": p.id, "color": p.color,
    "brand": {"@type": "Brand", "name": "CastHer Lures"},
    "image": p.fotos.map(f => new URL(f, location.origin + "/").href),
    "url": location.origin + "/pajaritos.html",
    "offers": {"@type": "Offer", "price": p.precio.toFixed(2), "priceCurrency": "EUR",
      "availability": "https://schema.org/" + (p.stock ? "InStock" : "PreOrder"), "itemCondition": "https://schema.org/NewCondition"}
  }))});
  document.head.append(s);
}
