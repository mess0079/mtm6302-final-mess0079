# MK’s Care – Technical Summary

Developer: Anais Messaoudi

Course: MTM6302

## 1. Variables

I used const and let to store application information.

The products array uses const because the product catalogue
does not change during normal use.

The bag and wishlist arrays use let because their contents
change when users interact with the application.

File: script.js

## 2. Objects and Arrays

I used an array of objects called products to store product
information, including the ID, name, category, price, image
and product details reference.

The shopping bag contains objects with a product ID and quantity.
The wishlist stores unique product IDs.

File: script.js

## 3. Functions

I organized my JavaScript into reusable functions to make the
code easier to understand and maintain.

- filterProducts() searches and filters products.
- displayProducts() displays product cards.
- addToBag() adds products to the shopping bag.
- displayBag() displays quantities, subtotals and totals.
- addToWishlist() saves favourite products.
- displayWishlist() displays saved products.
- updateCounts() updates navigation counters.
- saveData() saves application data.
- loadData() restores saved information.
- clearSavedData() removes saved application data.

File: script.js

## 4. Logic and Validation

I used conditional statements and comparisons to control
application behaviour.

The application checks for invalid quantities, duplicate
wishlist products, empty shopping bags and empty search results.

Quantities must be whole numbers between 1 and 99.

Prices are calculated in cents to avoid decimal calculation
problems and are formatted using formatPrice().

File: script.js

## 5. DOM Manipulation

I used document.querySelector(), document.getElementById(),
innerHTML and textContent to update the interface dynamically.

The application updates product cards, shopping bag totals,
wishlist items, navigation counters and feedback messages
without reloading the entire page.

File: script.js

## 6. DOM Events

I used addEventListener() to respond to user interactions.

- input for searching products.
- change for filtering categories.
- click for adding and removing products.
- submit for updating quantities.
- reset for clearing search filters.
- hashchange for displaying product details.

File: script.js

## 7. Local Storage

I used Local Storage to save the shopping bag and wishlist
under the project-specific key mks-care-v1.

JSON.stringify() converts application data into a string
before saving it.

JSON.parse() converts saved information back into JavaScript
objects when the website loads.

The application checks for existing saved data before parsing it.

The Clear All Saved Data button uses localStorage.removeItem()
to remove only this application's saved information.

File: script.js

## 8. Responsive Design and Accessibility

I used CSS Grid, Flexbox and media queries to support different
screen sizes.

The website includes visible form labels, alternative text
for images, keyboard focus indicators and feedback messages.

Files: index.html and style.css

## 9. Data Sources

The application uses a local collection of four hair-care
products based on the assigned client requirements.

No external API or database is required.