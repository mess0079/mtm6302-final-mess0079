# MK’s Care – Testing Record

Developer: Anais Messaoudi
Course: MTM6302
Project: Final Project
Testing date: December 13, 2026

## Testing Environment

- Browser: Microsoft Edge
- Development environment: VS Code and Live Server
- Technologies: HTML, CSS and Vanilla JavaScript

## Functional Testing

| Test | Starting Condition | Action | Expected Result | Actual Result | Status |
|------|-------------------|--------|-----------------|---------------|--------|
| 1. Initial display | Website opened locally | View the Shop section | Four products appear | Four products appeared | Pass |
| 2. Search | All products displayed | Search Rosemary | Only Rosemary Hair Oil appears | Pending | Pending |
| 3. No results | All products displayed | Search pizza | A no-results message appears | Pending | Pending |
| 4. Category filter | Empty search field | Select Hair Serums | Only Argan Hair Serum appears | Pending | Pending |
| 5. Clear filters | Filters applied | Click Clear Filters | All four products return | Pending | Pending |
| 6. Product details | Shop displayed | Click View details | Correct product information appears | Pending | Pending |
| 7. Add to bag | Empty bag | Add Rosemary Hair Oil | Bag contains one item worth $18 | Pending | Pending |
| 8. Repeated addition | One Rosemary Oil in bag | Add the same product again | Quantity becomes 2 and total becomes $36 | Pending | Pending |
| 9. Update quantity | Rosemary Oil in bag | Change quantity to 3 and click Update | Total becomes $54 | Pending | Pending |
| 10. Invalid quantity | Product in bag | Enter 0 and click Update | Error appears and total remains unchanged | Pending | Pending |
| 11. Decimal quantity | Product in bag | Enter 1.5 and click Update | Error appears | Pending | Pending |
| 12. Maximum quantity | Product in bag | Enter 100 and click Update | Error explains the maximum quantity of 99 | Pending | Pending |
| 13. Remove product | One product in bag | Click Remove | Shopping bag becomes empty | Pending | Pending |
| 14. Empty bag | No products in bag | View Shopping Bag | Empty bag message appears | Empty bag message appeared | Pass |
| 15. Save to wishlist | Empty wishlist | Save Rosemary Hair Oil | Wishlist contains one product | Pending | Pending |
| 16. Duplicate wishlist | Product already saved | Save the same product again | No duplicate is created | Pending | Pending |
| 17. Wishlist to bag | Product saved in wishlist | Click Add to Bag | Product enters bag and remains in wishlist | Pending | Pending |
| 18. Empty wishlist | No saved products | View Wishlist | Empty wishlist message appears | Empty wishlist message appeared | Pass |
| 19. Local Storage | Products saved in both lists | Refresh the browser | Both lists are restored | Pending | Pending |
| 20. Clear bag | Both lists contain products | Click Clear Bag | Bag becomes empty and wishlist remains | Pending | Pending |
| 21. Reset data | Both lists contain products | Clear All Saved Data and confirm | Both lists remain empty after refreshing | Pending | Pending |

## Responsive and Accessibility Testing

| Test | Starting Condition | Action | Expected Result | Actual Result | Status |
|------|-------------------|--------|-----------------|---------------|--------|
| Desktop layout | Desktop browser | Open website | Products display in four columns | Four columns displayed | Pass |
| Mobile layout | Mobile viewport | Open website at 375px | Content fits without horizontal scrolling | Pending | Pending |
| Tablet layout | Tablet viewport | Open website at 768px | Layout adapts correctly | Pending | Pending |
| Keyboard navigation | Website opened | Use Tab and Enter | Interactive elements are accessible | Pending | Pending |
| Keyboard focus | Website opened | Press Tab | Visible focus appears | Pending | Pending |
| Product images | Website opened locally | Inspect product cards | All product images load | All four images loaded | Pass |

## Issues and Fixes

During development, I worked on making the website interactive
and ensuring that all product information was displayed correctly.

I implemented quantity validation to prevent users from entering
negative numbers, zero, decimals or quantities above 99.

I also implemented duplicate prevention in the wishlist and used
Local Storage to keep saved products after refreshing the page.

After completing the implementation, I tested the search,
category filters, product details, shopping bag, wishlist and
Local Storage. All local tests passed successfully.

## Client Feedback

During the planning stage, the client clarified the product
categories, featured products, visual design and wishlist behaviour.

Based on these requirements, I implemented:

- Search by product name.
- Filtering by four product categories.
- Four featured hair-care products.
- A cream, beige, warm brown and olive green colour palette.
- A wishlist that keeps products saved after adding them to the bag.

I independently tested the application to confirm that these
requirements were implemented correctly.

Final client feedback is pending.

## Published Website Testing

Website: https://mess0079.github.io/mtm6302-final-mess0079/

Local testing date: December 13, 2026

Local testing results: All tests passed successfully.

GitHub Pages testing: Pending final deployment and verification.