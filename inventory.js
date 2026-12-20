// EDIT THIS FILE whenever you want to add, update, or remove vehicles.
// Add a new object inside the list. Use a public photo URL for "image".
// Example: { year:"2020", make:"Toyota", model:"RAV4", price:"$24,900", km:"85,000 km", details:"AWD • Heated seats", image:"https://your-photo-url.jpg" }
const vehicles = [];
const grid = document.getElementById("vehicleGrid");
if (!vehicles.length) {
  grid.innerHTML = `<article class="vehicle"><div class="photo">Vehicle photo</div><div class="vbody"><h3>New arrivals coming soon</h3><div class="meta">Please contact us for current inventory.</div><div class="price">Contact for price</div></div></article>`;
} else {
  grid.innerHTML = vehicles.map(v => `
    <article class="vehicle">
      <div class="photo">${v.image ? `<img src="${v.image}" alt="${v.year} ${v.make} ${v.model}">` : "Photo coming soon"}</div>
      <div class="vbody"><h3>${v.year} ${v.make} ${v.model}</h3>
      <div class="meta">${v.km || ""}<br>${v.details || ""}</div>
      <div class="price">${v.price || "Contact for price"}</div>
      <a class="btn" href="mailto:shaik.motorworld@gmail.com?subject=${encodeURIComponent("Inquiry: "+v.year+" "+v.make+" "+v.model)}">INQUIRE</a></div>
    </article>`).join("");
}
document.getElementById("year").textContent = new Date().getFullYear();
