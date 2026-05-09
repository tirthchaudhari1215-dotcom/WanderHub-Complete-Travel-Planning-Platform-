# WanderHub

An elegant, responsive travel booking website for exploring destinations, browsing curated packages, saving wishlist items, and completing demo bookings.

WanderHub is built as a frontend-only project using HTML, CSS, JavaScript, Bootstrap, and browser storage.

![HTML](https://img.shields.io/badge/HTML-5-E34F26?style=for-the-badge)
![CSS](https://img.shields.io/badge/CSS-3-1572B6?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge)

## Preview

WanderHub includes a complete static travel flow:

- Browse popular destinations
- View detailed destination pages
- Explore domestic and international packages
- Add destinations to a wishlist
- Fill booking forms with required validation
- View booking confirmation details

## Key Features

| Feature | Description |
| --- | --- |
| Responsive UI | Works across desktop, tablet, and mobile screens |
| Destination Explorer | Dynamic destination cards and detail pages |
| Travel Packages | Package listing, filtering, details, and booking |
| Wishlist | Saves selected destinations using `sessionStorage` |
| Demo Login | Stores user details locally using `localStorage` |
| Booking Validation | Prevents empty bookings until required fields are filled |
| Confirmation Page | Displays order and booking information after checkout |

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Font Awesome
- Google Fonts
- Browser `localStorage` and `sessionStorage`

## Folder Structure

```text
FSD Final/
|-- index.html
|-- README.md
|-- pages/
|   |-- about.html
|   |-- book.html
|   |-- Booked.html
|   |-- BookPackage.html
|   |-- destination.html
|   |-- destination-details.html
|   |-- login.html
|   |-- package.html
|   `-- wishlist.html
`-- assets/
    |-- css/
    |-- data/
    |-- images/
    `-- js/
```

## How To Run

Open `index.html` directly in your browser.

Recommended for development:

1. Open the project in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

## Important Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Homepage and main landing page |
| `pages/destination.html` | Destination listing |
| `pages/destination-details.html` | Destination details and booking entry |
| `pages/package.html` | Travel package listing |
| `pages/BookPackage.html` | Package booking form |
| `pages/book.html` | Destination booking form |
| `pages/Booked.html` | Booking confirmation page |
| `pages/wishlist.html` | Saved wishlist items |
| `pages/login.html` | Demo login page |

## External Libraries

This project does not require local package installation. Libraries are loaded through CDN links:

- Bootstrap
- Font Awesome
- Google Fonts

## Project Notes

- This is a frontend-only project.
- No backend, database, or real payment gateway is connected.
- Login, wishlist, and booking data are stored in the browser for demo purposes.
- All assets are organized under the `assets/` directory.

## Author

Created as an FSD semester project.
