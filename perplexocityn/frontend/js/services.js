const providerGrid = document.querySelector(".provider-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

let providers = [];

async function fetchProviders() {
  try {
    const res = await fetch("http://localhost:5000/api/providers");
    providers = await res.json();
    renderProviders(providers);
  } catch (error) {
    providerGrid.innerHTML = "<p>Failed to load providers.</p>";
    console.error("Error fetching providers:", error);
  }
}

function renderProviders(list) {
  if (!providerGrid) return;

  if (!list || list.length === 0) {
    providerGrid.innerHTML = `<p>No providers found.</p>`;
    return;
  }

  providerGrid.innerHTML = list.map((provider) => `
    <div class="provider-card">
      <h3>${provider.name}</h3>
      <p><strong>Profession:</strong> ${(provider.professions || []).join(", ")}</p>
      <p><strong>Experience:</strong> ${provider.experience || "N/A"}</p>
      <p><strong>Location:</strong> ${provider.location || "N/A"}</p>
      <p><strong>Rating:</strong> ⭐ ${provider.rating ?? 0}</p>
      <p><strong>Price:</strong> ₹${provider.hourlyRate ?? 0}</p>
      <a href="booking.html" class="btn primary">Book Now</a>
    </div>
  `).join("");
}

function getFilteredProviders() {
  const searchValue = searchInput ? searchInput.value.toLowerCase() : "";
  const activeBtn = document.querySelector(".filter-btn.active");
  const selected = activeBtn ? activeBtn.textContent.trim() : "All";

  let filtered = [...providers];

  if (selected !== "All") {
    filtered = filtered.filter((p) =>
      (p.professions || []).some((prof) => prof.toLowerCase() === selected.toLowerCase())
    );
  }

  if (searchValue) {
    filtered = filtered.filter((p) =>
      (p.name || "").toLowerCase().includes(searchValue) ||
      (p.location || "").toLowerCase().includes(searchValue) ||
      (p.experience || "").toLowerCase().includes(searchValue) ||
      (p.professions || []).join(" ").toLowerCase().includes(searchValue)
    );
  }

  return filtered;
}

function setActiveButton(activeBtn) {
  filterButtons.forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

if (providerGrid) {
  fetchProviders();

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveButton(btn);
      renderProviders(getFilteredProviders());
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      renderProviders(getFilteredProviders());
    });
  }
}

/*const providers = [
  {
    id: 1,
    name: "Anita Sharma",
    profession: "Maid",
    experience: "4 years",
    location: "Mumbai",
    rating: 4.8,
    price: 500
  },
  {
    id: 2,
    name: "Rina Das",
    profession: "Nanny",
    experience: "6 years",
    location: "Mumbai",
    rating: 4.9,
    price: 700
  },
  {
    id: 3,
    name: "Sunil Verma",
    profession: "Cook",
    experience: "5 years",
    location: "Mumbai",
    rating: 4.7,
    price: 600
  },
  {
    id: 4,
    name: "Rahul Patil",
    profession: "Driver",
    experience: "8 years",
    location: "Mumbai",
    rating: 4.6,
    price: 800
  },
  {
    id: 5,
    name: "Pooja Singh",
    profession: "Tutor",
    experience: "3 years",
    location: "Mumbai",
    rating: 4.9,
    price: 650
  }
];

const providerGrid = document.querySelector(".provider-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

function renderProviders(list) {
  if (!providerGrid) return;

  if (list.length === 0) {
    providerGrid.innerHTML = `<p>No providers found.</p>`;
    return;
  }

  providerGrid.innerHTML = list.map((provider) => `
    <div class="provider-card">
      <h3>${provider.name}</h3>
      <p><strong>Profession:</strong> ${provider.profession}</p>
      <p><strong>Experience:</strong> ${provider.experience}</p>
      <p><strong>Location:</strong> ${provider.location}</p>
      <p><strong>Rating:</strong> ⭐ ${provider.rating}</p>
      <p><strong>Price:</strong> ₹${provider.price}</p>
      <a href="booking.html" class="btn primary">Book Now</a>
    </div>
  `).join("");
}

function setActiveButton(activeBtn) {
  filterButtons.forEach((btn) => btn.classList.remove("active"));
  activeBtn.classList.add("active");
}

if (providerGrid) {
  renderProviders(providers);

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.textContent.trim();
      setActiveButton(btn);

      let filtered = providers;

      if (selected !== "All") {
        filtered = providers.filter(
          (p) => p.profession.toLowerCase() === selected.toLowerCase()
        );
      }

      if (searchInput) {
        const value = searchInput.value.toLowerCase();
        filtered = filtered.filter((p) =>
          p.name.toLowerCase().includes(value) ||
          p.profession.toLowerCase().includes(value) ||
          p.location.toLowerCase().includes(value)
        );
      }

      renderProviders(filtered);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const value = searchInput.value.toLowerCase();
      const activeFilter = document.querySelector(".filter-btn.active");
      const selected = activeFilter ? activeFilter.textContent.trim() : "All";

      let filtered = providers;

      if (selected !== "All") {
        filtered = filtered.filter(
          (p) => p.profession.toLowerCase() === selected.toLowerCase()
        );
      }

      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(value) ||
        p.profession.toLowerCase().includes(value) ||
        p.location.toLowerCase().includes(value)
      );

      renderProviders(filtered);
    });
  }
}*/
// const providers = [
//   {
//     id: 1,
//     name: "Anita Sharma",
//     profession: "Maid",
//     experience: "4 years",
//     location: "Mumbai",
//     rating: 4.8,
//     price: 500
//   },
//   {
//     id: 2,
//     name: "Rina Das",
//     profession: "Nanny",
//     experience: "6 years",
//     location: "Mumbai",
//     rating: 4.9,
//     price: 700
//   },
//   {
//     id: 3,
//     name: "Sunil Verma",
//     profession: "Cook",
//     experience: "5 years",
//     location: "Mumbai",
//     rating: 4.7,
//     price: 600
//   },
//   {
//     id: 4,
//     name: "Rahul Patil",
//     profession: "Driver",
//     experience: "8 years",
//     location: "Mumbai",
//     rating: 4.6,
//     price: 800
//   }
// ];

// const providerGrid = document.querySelector(".provider-grid");
// const filterButtons = document.querySelectorAll(".filter-btn");

// function renderProviders(list) {
//   if (!providerGrid) return;

//   providerGrid.innerHTML = list.map((provider) => `
//     <div class="provider-card">
//       <h3>${provider.name}</h3>
//       <p><strong>Profession:</strong> ${provider.profession}</p>
//       <p><strong>Experience:</strong> ${provider.experience}</p>
//       <p><strong>Location:</strong> ${provider.location}</p>
//       <p><strong>Rating:</strong> ⭐ ${provider.rating}</p>
//       <p><strong>Price:</strong> ₹${provider.price}</p>
//       <a href="booking.html" class="btn primary">Book Now</a>
//     </div>
//   `).join("");
// }

// function setActiveButton(activeBtn) {
//   filterButtons.forEach((btn) => btn.classList.remove("active"));
//   activeBtn.classList.add("active");
// }

// if (providerGrid) {
//   renderProviders(providers);

//   filterButtons.forEach((btn) => {
//     btn.addEventListener("click", () => {
//       const selected = btn.textContent.trim();
//       setActiveButton(btn);

//       if (selected === "All") {
//         renderProviders(providers);
//       } else {
//         const filtered = providers.filter(
//           (p) => p.profession.toLowerCase() === selected.toLowerCase()
//         );
//         renderProviders(filtered);
//       }
//     });
//   });
// 