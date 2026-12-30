const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } };
let cart = load("cart") || {}, wish = load("wish") || [];
const page = document.body.dataset.page, params = new URLSearchParams(location.search);
const content = document.getElementById("content");
const $ = n => "₹" + n.toLocaleString("en-IN");
const byId = id => P.find(p => p.id === id);
const total = () => Object.entries(cart).reduce((s, [id, q]) => s + byId(id).price * q, 0);

function save() {
  store("cart", cart); store("wish", wish);
  document.getElementById("count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}
function toast(m) {
  const t = document.getElementById("toast");
  t.textContent = m; t.style.display = "block";
  clearTimeout(t.h); t.h = setTimeout(() => t.style.display = "none", 1800);
}
const card = p => `<div class="item"><a class="pic" href="product.html?id=${p.id}">${p.icon}</a><a href="product.html?id=${p.id}">${p.name}</a><br><span class="price">${$(p.price)}</span><div class="row" style="margin-top:10px"><button class="primary" data-add="${p.id}">Add to cart</button><button data-wish="${p.id}" aria-label="Toggle wishlist">${wish.includes(p.id) ? "♥" : "♡"}</button></div></div>`;
const grid = (list, empty) => list.length ? `<div class="grid">${list.map(card).join("")}</div>` : `<p>${empty} <a href="index.html">Browse products</a></p>`;

function render() {
  if (page === "home") content.innerHTML = Object.entries(CATS).map(([k, v]) => `<h2>${v}</h2>` + grid(P.filter(p => p.cat === k))).join("");
  if (page === "category") content.innerHTML = grid(P.filter(p => p.cat === document.body.dataset.cat));
  if (page === "product") {
    const p = byId(params.get("id"));
    content.innerHTML = p ? `<h1>${p.name}</h1><p>Category: ${CATS[p.cat]}</p><div style="max-width:260px">${card(p)}</div>` : grid([], "Product not found.");
  }
  if (page === "search") {
    const q = (params.get("q") || "").trim().toLowerCase();
    content.innerHTML = grid(P.filter(p => p.name.toLowerCase().includes(q)), "Nothing matched your search.");
  }
  if (page === "wishlist") content.innerHTML = grid(wish.map(byId), "Your wishlist is empty.");
  if (page === "cart") {
    const rows = Object.entries(cart).map(([id, q]) => `<div class="item row">${byId(id).icon} <b>${byId(id).name}</b> ${$(byId(id).price)} <button data-qty="${id}" data-d="-1" aria-label="Decrease">−</button> ${q} <button data-qty="${id}" data-d="1" aria-label="Increase">+</button></div>`).join("");
    content.innerHTML = rows ? `${rows}<h2>Total ${$(total())}</h2><button class="primary" id="go">Checkout</button>` : grid([], "Your cart is empty.");
  }
  if (page === "checkout") {
    if (!total()) { location.replace("cart.html"); return }
    content.innerHTML = `<p>Total ${$(total())}. No payment needed.</p>`;
  }
  save();
}

document.addEventListener("click", e => {
  const d = e.target.dataset;
  if (d.add) {
    cart[d.add] = (cart[d.add] || 0) + 1; save(); toast("Added to cart");
    // EVENT: AddToCart (product: byId(d.add))
  }
  if (d.wish) {
    const i = wish.indexOf(d.wish);
    if (i < 0) {
      wish.push(d.wish);
      // EVENT: AddToWishlist
    } else wish.splice(i, 1);
    render();
  }
  if (d.qty) {
    cart[d.qty] += Number(d.d);
    if (cart[d.qty] < 1) delete cart[d.qty];
    render();
  }
  if (e.target.id === "go") location.href = "checkout.html";
});

document.addEventListener("submit", e => {
  const f = e.target, type = f.dataset.form;
  if (!type) return; // search form goes to search.html normally
  e.preventDefault();
  if (type === "order") {
    store("lastOrder", total()); cart = {}; save();
    location.href = "thank-you.html";
  }
  if (type === "signup") {
    // EVENT: CompleteRegistration
    f.reset(); toast("Account created");
  }
  if (type === "contact") {
    // EVENT: Contact (or Lead)
    f.reset(); toast("Message sent");
  }
});

render();

// Page-load events (your base code in <head> already sends PageView)
if (page === "product" && byId(params.get("id"))) {
  // EVENT: ViewContent
}
if (page === "search") {
  // EVENT: Search (search_string: params.get("q"))
}
if (page === "checkout" && total()) {
  // EVENT: InitiateCheckout (value: total(), currency: "INR")
}
if (page === "thankyou") {
  const value = load("lastOrder");
  if (value) {
    // EVENT: Purchase (value: value, currency: "INR")
    store("lastOrder", null); // stops a page refresh counting it twice
  }
}
