// Menu Data
const menuData = {
  pasta: [
    {
      name: "Tagliolini al Tartufo Nero",
      price: "$29",
      tag: "Signature",
      desc: "Hand-cut egg tagliolini tossed in aged Parmigiano-Reggiano butter emulsion and shaved Umbrian black truffle."
    },
    {
      name: "Rigatoni alla Carbonara Romana",
      price: "$24",
      tag: "",
      desc: "Bronze-die rigatoni, crispy cured guanciale, organic Pecorino Romano DOP, pasture-raised egg yolk, cracked black pepper."
    },
    {
      name: "Ravioli di Ricotta e Limone",
      price: "$26",
      tag: "V",
      desc: "Delicate pasta pillows filled with sheep’s milk ricotta and Amalfi lemon zest in sage-infused brown butter."
    },
    {
      name: "Pappardelle al Ragù di Cinghiale",
      price: "$28",
      tag: "",
      desc: "Wide ribbons of fresh pasta with slow-braised Tuscan wild boar ragù, juniper berries, and rosemary."
    },
    {
      name: "Spaghetti alle Vongole Veraci",
      price: "$27",
      tag: "",
      desc: "Manila clams sautéed with roasted garlic, white wine, Calabrian chili flakes, and flat-leaf Italian parsley."
    },
    {
      name: "Gnocchi alla Sorrentina",
      price: "$23",
      tag: "V",
      desc: "Pillow-soft potato gnocchi baked in a terracotta dish with San Marzano tomato sauce, fior di latte, and fresh basil."
    }
  ],
  pizza: [
    {
      name: "Margherita Verace",
      price: "$20",
      tag: "V",
      desc: "Crushed San Marzano DOP tomatoes, fresh fior di latte mozzarella, sweet basil leaves, and extra-virgin olive oil."
    },
    {
      name: "Diavola Piccante",
      price: "$23",
      tag: "",
      desc: "Spicy Calabrian soppressata, aged provolone, tomato sauce, wildflower honey drizzle, and crushed chili."
    },
    {
      name: "Tartufata & Funghi",
      price: "$25",
      tag: "V",
      desc: "White base with roasted cremini and oyster mushrooms, smoked scamorza, thyme, and black truffle cream."
    },
    {
      name: "Prosciutto di Parma e Rucola",
      price: "$24",
      tag: "",
      desc: "24-month aged Prosciutto di Parma, wild baby arugula, shaved Parmigiano-Reggiano, and aged balsamic glaze."
    }
  ],
  desserts: [
    {
      name: "Tiramisù della Casa",
      price: "$13",
      tag: "Classic",
      desc: "Espresso-soaked Savoiardi ladyfingers layered with whipped mascarpone zabaglione and Valrhona cocoa."
    },
    {
      name: "Panna Cotta alla Vaniglia",
      price: "$12",
      tag: "GF",
      desc: "Silky Madagascar vanilla bean cream topped with warm macerated Amarena cherries and pistachio crumble."
    },
    {
      name: "Cannoli Siciliani",
      price: "$13",
      tag: "",
      desc: "Crisp Marsala-infused pastry shells piped to order with sweet sheep’s milk ricotta, candied orange, and Bronte pistachios."
    },
    {
      name: "Torta Caprese al Cioccolato",
      price: "$14",
      tag: "GF",
      desc: "Flourless dark chocolate and roasted almond cake served warm with a scoop of house-churned hazelnut gelato."
    }
  ],
  drinks: [
    {
      name: "Negroni Classico Barrel-Aged",
      price: "$16",
      tag: "Aperitivo",
      desc: "Botanical Italian gin, Campari, and Carpano Antica Formula vermouth rested in oak barrels with charred orange peel."
    },
    {
      name: "Amalfi Limoncello Spritz",
      price: "$15",
      tag: "",
      desc: "House-infused Sorrento limoncello, Valdobbiadene Prosecco Superiore, club soda, and fresh mint."
    },
    {
      name: "Barolo DOCG, Piemonte (Glass)",
      price: "$22",
      tag: "Red Wine",
      desc: "Full-bodied Nebbiolo offering notes of dried rose petals, wild cherry, leather, and velvety tannins."
    },
    {
      name: "Espresso & Digestivo Flight",
      price: "$14",
      tag: "",
      desc: "Double shot of roasted Neapolitan espresso paired with chilled Amaro Nonino Quintessentia."
    }
  ]
};

// Render Menu Items
const menuGrid = document.getElementById('menuGrid');
const tabButtons = document.querySelectorAll('.tab-btn');

function renderMenu(category) {
  const items = menuData[category] || [];
  menuGrid.innerHTML = items.map(item => `
    <div class="menu-item">
      <div class="menu-item-header">
        <h3 class="menu-item-title">
          ${item.name}
          ${item.tag ? `<span class="menu-tag">${item.tag}</span>` : ''}
        </h3>
        <span class="menu-item-price">${item.price}</span>
      </div>
      <p class="menu-item-desc">${item.desc}</p>
    </div>
  `).join('');
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.category);
  });
});

renderMenu('pasta');

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Gallery Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.caption;
    lightbox.classList.add('open');
  });
});

lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});

// Set Default Reservation Date to Tomorrow
const dateInput = document.getElementById('bookingDate');
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
dateInput.value = tomorrow.toISOString().split('T')[0];

// Reservation Form Submission
const bookingForm = document.getElementById('bookingForm');
const formStatus = document.getElementById('formStatus');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('guestName').value;
  const date = document.getElementById('bookingDate').value;
  const timeSelect = document.getElementById('bookingTime');
  const time = timeSelect.options[timeSelect.selectedIndex].text;
  const guests = document.getElementById('partySize').value;

  formStatus.style.display = 'block';
  formStatus.textContent = `Grazie, ${name}! Your table for ${guests} on ${date} at ${time} is confirmed. We look forward to welcoming you.`;
  bookingForm.reset();
  dateInput.value = tomorrow.toISOString().split('T')[0];
});