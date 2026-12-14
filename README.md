# MK’s Care – Final Project

**Developer:** Anais Messaoudi  
**Course:** MTM6302  
**Program:** Interactive Media Design  
**College:** Algonquin College

## Project Overview

MK’s Care is a responsive and interactive hair-care shopping
application developed using HTML, CSS and vanilla JavaScript.

The application allows users to explore hair-care products,
search by product name, filter products by category, view
product information, manage a shopping bag and save favourite
products to a wishlist.

The visual design uses cream, beige, warm brown and olive
green colours to create a minimalist and luxurious experience.

## Project Roles

### Developer

MK’s Care was the project assigned to me by the instructor
based on another student's client brief.

### Client

### Client

My original client project was My Movie Watchlist, an
application designed to help users organize movies, manage
their watchlist and track watched and unwatched movies.

## Live Website

[Visit MK’s Care](https://mess0079.github.io/mtm6302-final-mess0079/)

## GitHub Repository

[Source Code](https://github.com/mess0079/mtm6302-final-mess0079)

## Main Features

- Search products by name.
- Filter products by category.
- Clear search filters.
- View product details, ingredients and directions.
- Add and remove products from the shopping bag.
- Update product quantities.
- Calculate subtotals and shopping bag totals.
- Save and remove products from the wishlist.
- Prevent duplicate wishlist products.
- Add wishlist products to the shopping bag without removing them.
- Save and restore application data using Local Storage.
- Clear saved application data.
- Display validation and feedback messages.
- Responsive layouts for desktop, tablet and mobile devices.

## Product Categories

- Hair Oils
- Scalp Oils
- Hair Treatments
- Hair Serums

## Featured Products

| Product | Category | Price |
|---------|----------|-------|
| Rosemary Hair Oil | Hair Oils | $18.00 |
| Castor & Coconut Scalp Oil | Scalp Oils | $20.00 |
| Nourishing Hair Mask | Hair Treatments | $22.00 |
| Argan Hair Serum | Hair Serums | $16.00 |

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- DOM Manipulation
- Local Storage
- Git and GitHub
- GitHub Pages
- Visual Studio Code

## Setup Instructions

1. Download or clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open index.html using Live Server.
4. The application will open in the browser.

No additional packages, database or API keys are required.

## How to Use the Application

1. Open the website.
2. Click Explore Shop.
3. Search for a product or select a category.
4. Click View details to see product information.
5. Click Add to Bag or Save to Wishlist.
6. Open the shopping bag to update quantities or remove products.
7. Open the wishlist to manage saved products.
8. Refresh the page to restore saved products.
9. Click Clear All Saved Data to reset the application.

## Local Storage

The application uses Local Storage to remember the shopping
bag and wishlist between browser sessions.

The project-specific storage key is `mks-care-v1`.

The application uses JSON.stringify() to save information
and JSON.parse() to restore saved information.

The Clear Bag button removes shopping bag products while
preserving the wishlist.

The Clear All Saved Data button removes the application's
storage key without affecting other applications.

## Data Sources

Product information is stored locally using JavaScript
objects and HTML content.

The product names and categories are based on the assigned
client requirements.

Prices, ingredients and product descriptions are sample
content created for this academic project.

No external API is used.

## Accessibility and Responsive Design

The application includes:

- Semantic HTML elements.
- Visible form labels.
- Alternative text for images.
- Keyboard navigation.
- Visible focus indicators.
- Accessible feedback messages.
- Responsive product grids.
- Mobile-friendly layouts.

## Project Documentation

### Milestone 2

- [Application Plan and Architecture](docs/MKs_Care_Milestone_2.pdf)
- [Hand-drawn wireframes – Section 3](docs/MKs_Care_Milestone_2.pdf)
- [Original Client Brief](docs/mtm6302-milestone-1-kahi0021.%20%281%29.pdf)
- [Communication Log](docs/communication-log.md)

### Milestone 3

- [Milestone 3 Progress](docs/milestone-3-progress.md)
- [Interface States](docs/interface-states.html)

### Final Project

- [Testing Record](docs/testing.md)
- [Technical Summary](docs/technical-summary.md)
- [Reflection](docs/reflection.md)

## Testing

The application was tested locally for product searching,
category filtering, shopping bag calculations, wishlist
management, input validation and Local Storage.

Responsive layouts and keyboard navigation were also tested.

Detailed testing results are available in the testing record.

## Known Limitations

- The application contains four sample products.
- The application does not process real payments.
- User accounts and authentication are not included.
- Saved information is available only in the same browser
  and website origin.
- Product quantities are limited to 99 units per product.
- Product information is stored locally instead of using
  an external database.

## Credits

- Developer: Anais Messaoudi.
- Project requirements: Assigned client brief.
- Course resources: MTM6302.
- Development tools: Visual Studio Code and GitHub.
- AI assistance: ChatGPT was used to assist with JavaScript
  implementation, debugging guidance and documentation.
- Product images and hero image: Generated using ChatGPT.
## Academic Purpose

This application was developed as the final project for
MTM6302 at Algonquin College for educational purposes.