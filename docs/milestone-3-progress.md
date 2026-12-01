# Milestone 3 Progress — MK’s Care

## Completed interface
I built the Home, Featured Products, Shop, Product Details, Shopping Bag, Wishlist, and About sections. The prototype uses sample products, quantities, and totals.

## Changes from my wireframes
I used one page with links that jump to each section. I placed the alternate states on a separate page so reviewers can open each example without changing the main prototype.

Open the [interface state examples](interface-states.html) in the running site and expand each heading to see the empty, success, and error states.

## Checks performed
I checked the local layout at 375 px and 1280 px. The Shop cards stacked on mobile and fit in one row on desktop. The Bag and Wishlist fit at both widths. In the Console, I saw browser extension messages and no red site errors in the visible output.

## Client decisions
Maha confirmed product-name search, category filtering, and four featured products. Adding an item to the bag from the wishlist should keep it saved in the wishlist.

## Remaining JavaScript work
1. Load product data and connect search and category filtering.
2. Connect product details and the shopping bag controls, including quantity validation and totals.
3. Connect the wishlist controls.
4. Save and restore the bag and wishlist with Local Storage and test the empty and error states.

The shopping controls show the planned interface. Their behaviour is described in script.js.