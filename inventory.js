// ==========================================
// MOTOR WORLD AUTOMOTIVE INC.
// VEHICLE INVENTORY
// Edit this file to add, update or remove cars.
// ==========================================

const vehicles = [

  // VEHICLE 1
  {
    year: "2017",
    make: "Toyota",
    model: "RAV4",
    price: "$18,900",
    km: "139,000 km",
    vin: "ADD-YOUR-VIN",
    transmission: "Automatic",
    drivetrain: "AWD",
    fuel: "Gasoline",
    details: [
      "Heated Seats",
      "Backup Camera",
      "Bluetooth",
      "Cruise Control",
      "Power Windows",
      "Air Conditioning"
    ],
    image: "rav4.jpg"
  },

  // VEHICLE 2
  {
    year: "2020",
    make: "Chevrolet",
    model: "Equinox Premier",
    price: "$21,900",
    km: "97,000 km",
    vin: "ADD-YOUR-VIN",
    transmission: "Automatic",
    drivetrain: "AWD",
    fuel: "Gasoline",
    details: [
      "Leather Seats",
      "Heated Seats",
      "Sunroof",
      "Backup Camera",
      "Apple CarPlay",
      "Remote Start"
    ],
    image: "equinox.jpg"
  }

  // ADD MORE VEHICLES ABOVE THIS LINE
];

// ==========================================
// WEBSITE DISPLAY
// ==========================================

const grid = document.getElementById("vehicleGrid");

if (grid) {

  if (!vehicles.length) {

    grid.innerHTML = `
      <article class="vehicle">
        <div class="photo">Vehicle photo</div>
        <div class="vbody">
          <h3>New Arrivals Coming Soon</h3>
          <div class="meta">Contact us for current inventory.</div>
          <div class="price">Contact for price</div>
        </div>
      </article>
    `;

  } else {

    grid.innerHTML = vehicles.map((v, index) => {

      const title = `${v.year} ${v.make} ${v.model}`;
      const subject = encodeURIComponent(`Vehicle Inquiry: ${title}`);
      const message = encodeURIComponent(
        `Hello Motor World Automotive Inc., I am interested in the ${title}. Please provide more information.`
      );

      const features = Array.isArray(v.details)
        ? v.details.map(item => `<span class="feature-tag">${item}</span>`).join("")
        : `<span class="feature-tag">${v.details || ""}</span>`;

      return `
        <article class="vehicle">

          <div class="photo">
            ${
              v.image
                ? `<img src="${v.image}" alt="${title}" loading="lazy">`
                : "Photo Coming Soon"
            }
          </div>

          <div class="vbody">

            <h3>${title}</h3>

            <div class="price">${v.price || "Contact for price"}</div>

            <div class="meta">
              <p><strong>Mileage:</strong> ${v.km || "Contact us"}</p>
              <p><strong>Transmission:</strong> ${v.transmission || "Contact us"}</p>
              <p><strong>Drivetrain:</strong> ${v.drivetrain || "Contact us"}</p>
              <p><strong>Fuel:</strong> ${v.fuel || "Contact us"}</p>
              <p><strong>VIN:</strong> ${v.vin || "Contact us"}</p>
            </div>

            <div class="vehicle-features">
              ${features}
            </div>

            <a class="btn"
              href="mailto:shaik.motorworld@gmail.com?subject=${subject}">
              EMAIL INQUIRY
            </a>

            <a class="btn"
              href="https://wa.me/13062036558?text=${message}"
              target="_blank" rel="noopener">
              WHATSAPP
            </a>

          </div>
        </article>
      `;

    }).join("");

  }

}

// ==========================================
// FOOTER YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
