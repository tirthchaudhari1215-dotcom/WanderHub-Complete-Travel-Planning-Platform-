# WanderHub

WanderHub is a static travel booking website built with HTML, CSS, JavaScript, and Bootstrap. It includes destination browsing, package listings, wishlist storage, login UI, booking forms, and a booking confirmation page.

## Project Structure

```text
FSD Final/
├── index.html
├── pages/
│   ├── about.html
│   ├── book.html
│   ├── Booked.html
│   ├── BookPackage.html
│   ├── destination.html
│   ├── destination-details.html
│   ├── login.html
│   ├── package.html
│   └── wishlist.html
├── assets/
│   ├── css/
│   ├── data/
│   ├── images/
│   └── js/
└── README.md
```

## Features

- Responsive travel landing page
- Destination and package pages
- Destination detail page with booking navigation
- Package booking and destination booking forms
- Required-field validation before booking confirmation
- Wishlist stored in browser session storage
- Login data stored in browser local storage

## How To Run

Open `index.html` in a browser.

For the best local development experience, use a static server such as VS Code Live Server.

## Dependencies

The project does not require a build step or local package installation.

External libraries are loaded through CDN links:

- Bootstrap
- Google Fonts
- Font Awesome

## Notes

- Browser storage is used for demo login, wishlist, and booking data.
- This is a frontend-only project; there is no backend database or payment integration.
