const CATS = { electronics: "Electronics", clothing: "Clothing", home: "Home & Kitchen" };
const P = [
    ["e1", "electronics", "Wireless earbuds", 1999, "🎧"], ["e2", "electronics", "Smart watch", 3499, "⌚"], ["e3", "electronics", "Bluetooth speaker", 1499, "🔊"], ["e4", "electronics", "Power bank", 999, "🔋"], ["e5", "electronics", "Wireless mouse", 599, "🖱️"],
    ["c1", "clothing", "Cotton T-shirt", 499, "👕"], ["c2", "clothing", "Denim jeans", 1299, "👖"], ["c3", "clothing", "Running shoes", 2499, "👟"], ["c4", "clothing", "Winter jacket", 2999, "🧥"], ["c5", "clothing", "Cap", 349, "🧢"],
    ["h1", "home", "Coffee mug", 299, "☕"], ["h2", "home", "Frying pan", 899, "🍳"], ["h3", "home", "Desk lamp", 1199, "💡"], ["h4", "home", "Indoor plant", 449, "🪴"], ["h5", "home", "Wall clock", 799, "🕰️"]
].map(([id, cat, name, price, icon]) => ({ id, cat, name, price, icon }));

