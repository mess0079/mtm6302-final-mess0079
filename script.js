// MK's Care - Final Project
// Developer: Anais Messaoudi

// 1. Product data

const products = [
  {
    id: "rosemary-hair-oil",
    name: "Rosemary Hair Oil",
    category: "hair-oils",
    categoryName: "Hair Oils",
    price: 1800,
    image: "assets/rosemary-hair-oil.png",
    details: "rosemary-details"
  },
  {
    id: "castor-coconut-scalp-oil",
    name: "Castor & Coconut Scalp Oil",
    category: "scalp-oils",
    categoryName: "Scalp Oils",
    price: 2000,
    image: "assets/castor-coconut-scalp-oil.png",
    details: "castor-details"
  },
  {
    id: "nourishing-hair-mask",
    name: "Nourishing Hair Mask",
    category: "hair-treatments",
    categoryName: "Hair Treatments",
    price: 2200,
    image: "assets/nourishing-hair-mask.png",
    details: "mask-details"
  },
  {
    id: "argan-hair-serum",
    name: "Argan Hair Serum",
    category: "hair-serums",
    categoryName: "Hair Serums",
    price: 1600,
    image: "assets/argan-hair-serum.png",
    details: "argan-details"
  }
];

// 2. Application data

let bag = [];
let wishlist = [];

const storageKey = "mks-care-v1";

// 3. Select HTML elements

const searchInput = document.querySelector("#product-search");
const categorySelect = document.querySelector("#product-category");
const shopResults = document.querySelector("#shop-results");
const resultCount = document.querySelector("#result-count");
const filterForm = document.querySelector("#shop .shop-filters");

const bagSection = document.querySelector("#bag");
const wishlistSection = document.querySelector("#wishlist");

const bagLink = document.querySelector('nav a[href="#bag"]');
const wishlistLink = document.querySelector('nav a[href="#wishlist"]');

// 4. Format prices

function formatPrice(price) {
  return "$" + (price / 100).toFixed(2);
}

// 5. Find a product

function findProduct(id) {
  return products.find(product => product.id === id);
}

// 6. Display feedback messages

const feedback = document.createElement("p");

feedback.className = "feedback-message";
feedback.setAttribute("role", "status");

document.body.appendChild(feedback);

let messageTimer;

function showMessage(message) {
  feedback.textContent = message;

  clearTimeout(messageTimer);

  messageTimer = setTimeout(function () {
    feedback.textContent = "";
  }, 3000);
}

// 7. Save data using Local Storage

function saveData() {
  try {
    const data = {
      bag: bag,
      wishlist: wishlist
    };

    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch (error) {
    showMessage("Unable to save changes. They may be lost after refresh.");
  }
}

// 8. Restore saved data

function loadData() {
  try {
    const savedData = localStorage.getItem(storageKey);

    if (savedData) {
      const data = JSON.parse(savedData);

      if (Array.isArray(data.bag)) {
        bag = data.bag.filter(function (item, index, list) {
          return item &&
            findProduct(item.productId) &&
            Number.isInteger(item.quantity) &&
            item.quantity >= 1 &&
            item.quantity <= 99 &&
            list.findIndex(entry =>
              entry && entry.productId === item.productId
            ) === index;
        });
      }

      if (Array.isArray(data.wishlist)) {
        wishlist = [...new Set(data.wishlist)].filter(function (id) {
          return findProduct(id);
        });
      }
    }
  } catch (error) {
    bag = [];
    wishlist = [];

    showMessage("Saved data could not be loaded.");
  }
}

// 9. Search and filter products

function filterProducts() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;

  const filteredProducts = products.filter(function (product) {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText);

    const matchesCategory =
      selectedCategory === "" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  displayProducts(filteredProducts);
}

// 10. Display product cards

function displayProducts(productList) {
  shopResults.innerHTML = "";

  if (productList.length === 0) {
    resultCount.textContent =
      "No products found. Try another search or category.";

    return;
  }

  resultCount.textContent =
    productList.length +
    (productList.length === 1 ? " product found" : " products found");

  productList.forEach(function (product) {
    shopResults.innerHTML += `
      <article class="product-card">
        <img
          class="product-photo"
          src="${product.image}"
          alt="${product.name}"
        >

        <h3>${product.name}</h3>

        <p>
          ${product.categoryName} · ${formatPrice(product.price)}
        </p>

        <a href="#${product.details}">View details</a>
      </article>
    `;
  });
}

// 11. Search events

searchInput.addEventListener("input", filterProducts);

categorySelect.addEventListener("change", filterProducts);

filterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  filterProducts();
});

filterForm.addEventListener("reset", function () {
  setTimeout(filterProducts, 0);
});

// 12. Update navigation counters

function updateCounts() {
  let totalQuantity = 0;

  bag.forEach(function (item) {
    totalQuantity += item.quantity;
  });

  bagLink.textContent = `Bag (${totalQuantity})`;
  wishlistLink.textContent = `Wishlist (${wishlist.length})`;
}

// 13. Refresh the shopping interface

function updateInterface() {
  displayBag();
  displayWishlist();
  updateCounts();
}

// 14. Add product to shopping bag

function addToBag(id) {
  const product = findProduct(id);

  if (!product) {
    showMessage("Product not found.");
    return;
  }

  const existingItem = bag.find(function (item) {
    return item.productId === id;
  });

  if (existingItem) {
    if (existingItem.quantity >= 99) {
      showMessage("Maximum quantity is 99.");
      return;
    }

    existingItem.quantity++;
  } else {
    bag.push({
      productId: id,
      quantity: 1
    });
  }

  displayBag();
  updateCounts();

  showMessage(product.name + " added to your bag.");

  saveData();
}

// 15. Display shopping bag

function displayBag() {
  bagSection.innerHTML = `
    <h2 id="bag-title" tabindex="-1">Shopping Bag</h2>
  `;

  if (bag.length === 0) {
    bagSection.innerHTML += `
      <p>Your shopping bag is empty.</p>
      <a href="#shop">Continue Shopping</a>
    `;

    return;
  }

  let total = 0;

  bag.forEach(function (item) {
    const product = findProduct(item.productId);

    const subtotal = product.price * item.quantity;

    total += subtotal;

    bagSection.innerHTML += `
      <article class="product-card">

        <h3>${product.name}</h3>

        <p>${formatPrice(product.price)} each</p>

        <form class="shop-filters"
              data-product-id="${product.id}"
              novalidate>

          <div>
            <label for="quantity-${product.id}">
              Quantity for ${product.name}
            </label>

            <input
              type="number"
              id="quantity-${product.id}"
              min="1"
              max="99"
              step="1"
              value="${item.quantity}"
              aria-describedby="error-${product.id}"
              required
            >

            <p id="error-${product.id}"
               class="error-message"
               role="alert"></p>
          </div>

          <button type="submit" class="button">
            Update
          </button>

          <button
            type="button"
            class="button"
            data-action="remove-bag"
            data-id="${product.id}">
            Remove
          </button>

        </form>

        <p>Subtotal: ${formatPrice(subtotal)}</p>

      </article>
    `;
  });

  bagSection.innerHTML += `
    <p>
      <strong>Bag total: ${formatPrice(total)}</strong>
    </p>

    <button
      type="button"
      class="button"
      data-action="clear-bag">
      Clear Bag
    </button>

    <a href="#shop">Continue Shopping</a>
  `;
}

// 16. Update product quantity

bagSection.addEventListener("submit", function (event) {
  event.preventDefault();

  const form = event.target;
  const id = form.dataset.productId;

  const input = form.querySelector("input");
  const errorMessage = form.querySelector(".error-message");

  const quantity = Number(input.value);

  if (
    input.value.trim() === "" ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 99
  ) {
    errorMessage.textContent =
      "Enter a whole number between 1 and 99.";

    input.setAttribute("aria-invalid", "true");
    input.focus();

    return;
  }

  const item = bag.find(function (item) {
    return item.productId === id;
  });

  if (item) {
    item.quantity = quantity;

    displayBag();
    updateCounts();

    document.getElementById("quantity-" + id).focus();

    showMessage("Quantity updated successfully.");

    saveData();
  }
});

// 17. Remove products and clear bag

bagSection.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  const action = button.dataset.action;
  const id = button.dataset.id;

  if (action === "remove-bag") {
    bag = bag.filter(function (item) {
      return item.productId !== id;
    });

    showMessage("Product removed from your bag.");
  } else if (action === "clear-bag") {
    bag = [];

    showMessage("Shopping bag cleared.");
  } else {
    return;
  }

  displayBag();
  updateCounts();

  document.querySelector("#bag-title").focus();

  saveData();
});

// 18. Save product to wishlist

function addToWishlist(id) {
  const product = findProduct(id);

  if (!product) {
    showMessage("Product not found.");
    return;
  }

  if (wishlist.includes(id)) {
    showMessage("This product is already in your wishlist.");
    return;
  }

  wishlist.push(id);

  displayWishlist();
  updateCounts();

  showMessage(product.name + " saved to your wishlist.");

  saveData();
}

// 19. Display wishlist

function displayWishlist() {
  wishlistSection.innerHTML = `
    <h2 id="wishlist-title" tabindex="-1">Wishlist</h2>
  `;

  if (wishlist.length === 0) {
    wishlistSection.innerHTML += `
      <p>Your wishlist is empty.</p>
      <a href="#shop">Explore Products</a>
    `;
  }

  wishlist.forEach(function (id) {
    const product = findProduct(id);

    wishlistSection.innerHTML += `
      <article class="product-card">

        <img
          class="product-photo"
          src="${product.image}"
          alt="${product.name}"
        >

        <h3>${product.name}</h3>

        <p>
          ${product.categoryName} · ${formatPrice(product.price)}
        </p>

        <a href="#${product.details}">View details</a>

        <button
          type="button"
          class="button"
          data-action="add-bag"
          data-id="${product.id}">
          Add to Bag
        </button>

        <button
          type="button"
          class="button"
          data-action="remove-wishlist"
          data-id="${product.id}">
          Remove
        </button>

      </article>
    `;
  });

  wishlistSection.innerHTML += `
    <button
      type="button"
      class="button"
      data-action="reset-data">
      Clear All Saved Data
    </button>
  `;
}

// 20. Wishlist events

wishlistSection.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "add-bag") {
    addToBag(id);
  }

  if (action === "remove-wishlist") {
    wishlist = wishlist.filter(function (productId) {
      return productId !== id;
    });

    displayWishlist();
    updateCounts();

    document.querySelector("#wishlist-title").focus();

    showMessage("Product removed from your wishlist.");

    saveData();
  }

  if (action === "reset-data") {
    clearSavedData();
  }
});

// 21. Clear only this application's saved data

function clearSavedData() {
  const confirmed = window.confirm(
    "Clear your shopping bag and wishlist?"
  );

  if (!confirmed) {
    return;
  }

  bag = [];
  wishlist = [];

  updateInterface();

  document.querySelector("#wishlist-title").focus();

  try {
    localStorage.removeItem(storageKey);

    showMessage("All saved data has been cleared.");
  } catch (error) {
    showMessage("Could not clear browser storage.");
  }
}

// 22. Connect product detail buttons

products.forEach(function (product) {
  const section = document.getElementById(product.details);

  const buttons = section.querySelectorAll("button");

  const bagButton = buttons[0];
  const wishlistButton = buttons[1];

  bagButton.addEventListener("click", function () {
    addToBag(product.id);
  });

  wishlistButton.addEventListener("click", function () {
    addToWishlist(product.id);
  });
});

// 23. Display the selected product details

function showProductDetails() {
  const currentSection = window.location.hash.slice(1);

  products.forEach(function (product) {
    const section = document.getElementById(product.details);

    section.hidden = product.details !== currentSection;
  });

  const previousError = document.querySelector("#details-error");

  if (previousError) {
    previousError.remove();
  }

  const selectedProduct = products.find(function (product) {
    return product.details === currentSection;
  });

  if (selectedProduct) {
    const section = document.getElementById(selectedProduct.details);

    section.scrollIntoView();
  } else if (currentSection.endsWith("-details")) {
    const errorSection = document.createElement("section");

    errorSection.id = "details-error";
    errorSection.className = "content-section";

    errorSection.innerHTML = `
      <h2>Product not found</h2>
      <a href="#shop">Back to Shop</a>
    `;

    bagSection.before(errorSection);
    errorSection.scrollIntoView();
  }
}

window.addEventListener("hashchange", showProductDetails);

// 24. Start the application

loadData();
displayProducts(products);
updateInterface();
showProductDetails();