# StyleCart

A responsive, front-end shopping demo built with semantic HTML, CSS, and vanilla JavaScript. It includes a 24-piece product catalog, search and filters, product details, a LocalStorage-backed cart and wishlist, and a demo checkout flow. No framework, server, or payment provider is required.

## Project structure

```text
StyleCart/
├── index.html
├── style.css
├── script.js
├── images/
└── README.md
```

Product photography is loaded from Unsplash image URLs, so an internet connection is needed to display the photos. The `images/` folder is available for replacing these with locally hosted images later.

## Run in Visual Studio Code

1. Open the `StyleCart` folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. In the Explorer, right-click `index.html` and choose **Open with Live Server**.
4. The site opens in your browser. Changes to HTML, CSS, and JavaScript reload automatically.

You can also open `index.html` directly in a modern browser; Live Server is recommended for a smoother development workflow.

## Features

- Browse 24 sample products across clothing, shoes, bags, and accessories.
- Search by product name or category, filter by category and minimum rating, and sort by price or rating.
- Open product details, select a quantity, and add products to the shopping bag.
- Increase/decrease quantities or remove products; subtotal, shipping, and total update automatically.
- Save and remove wishlist items.
- Cart and wishlist persist in browser LocalStorage on the current device.
- Complete a demo checkout with customer and delivery details. No payment is processed.
- Responsive layouts for desktop, tablet, and mobile.

## Notes

- Prices are displayed in US dollars for this demo.
- Shipping is $7 for orders below $100 and free for orders of $100 or more.
- Product imagery is illustrative; replace the image URLs in `script.js` with your own licensed image paths when preparing a production store.
- Checkout and newsletter signup are front-end demonstrations and do not submit information to a server.
