// MK’s Care — Milestone 3 JavaScript plan
// The prototype displays sample content. The steps below describe final behaviour.

// 1. Data
// Create a products array for the four approved products. Each product has a
// unique ID, name, category, price in cents, size, image path, alt text,
// description, ingredients, and directions.
// Keep the bag as an array of { productId, quantity } objects.
// Keep the wishlist as an array of unique product IDs.
// Store search text and the selected category in memory.

// 2. DOM elements
// Select #product-search, #product-category, #shop-results, and #result-count.
// Select the details view, #bag, #wishlist, the header counts, and feedback areas.
// Give product action buttons a data-product-id and data-action so each handler
// can identify the product and the action even after the page is updated.

// 3. Startup and Local Storage
// Start with an empty bag and wishlist, a blank search, and all categories.
// Read and parse the saved JSON under the Local Storage key "mks-care-v1".
// Restore entries with known product IDs and positive whole-number quantities.
// Remove duplicate wishlist IDs. Use empty lists if the saved data is unreadable.
// Render the catalogue, bag, wishlist, counts, totals, and applicable empty states.
// Attach the event listeners after the page elements are available.

// 4. F1 — Search and category filtering
// Listen for input on the search field and change on the category selector.
// Trim the search text and compare it with product names without case sensitivity.
// Show products that match both the search text and selected category.
// Update the product cards and result count. Show the no-results message if needed.
// On Clear Filters, reset both fields and show all four products again.
// Prevent the search form from reloading the page when Enter is pressed.

// 5. F2 — Product details
// On View Details, read the selected product ID and find it in the array.
// Display its image, price, size, description, ingredients, and directions.
// Show "Product not found" and Back to Shop if the ID is unknown.
// Use the same bag and wishlist functions for the actions on this view.

// 6. F3 — Shopping Bag
// On Add to Bag, validate the product ID. Add it with quantity 1 or increase
// the quantity by 1 when it already has a row. Show an item-added message.
// On Update, read the quantity. Reject blank values, decimals, and numbers
// below 1. Show the error next to the field and keep the last valid total.
// On Remove, delete that product's row. On Clear Bag, empty the bag array.
// After each valid change, recalculate subtotals and the total in cents,
// update the bag count, display the empty state when needed, and save both lists.
// Clear Bag preserves the wishlist and saves the empty bag across refreshes.

// 7. F4 — Wishlist
// On Save to Wishlist, validate the ID and add it only once.
// Update the wishlist and count, show feedback, and save after a change.
// On Remove, delete the saved ID, update the list and count, and save.
// If the last item is removed, show the empty wishlist message.
// Add to Bag from the wishlist calls the same bag function and keeps the item saved.

// 8. Saving and feedback
// Write the bag and wishlist together as JSON after every valid saved change.
// If storage fails, tell the visitor that changes may be lost after refresh.
// Announce success and error messages in the appropriate feedback areas.
// The catalogue uses local sample data, so it needs no API loading state.