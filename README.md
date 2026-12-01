Foodie

Foodie is a food delivery web application. Users can browse restaurants, search and filter them, pick dishes from a menu, review their cart and place an order.

Live app: https://foodie-clzm.onrender.com/restaurants
Source code: https://github.com/veroc12/foodie
Design prototype (Figma): https://www.figma.com/design/KhjUi8ejfuugJVkl1CAtvp/project-prototype

The app runs on a free hosting plan. If it has been idle, the first load can take about a minute.

User flow

Restaurants → Menu → Cart → Checkout → Order confirmed

Features
Restaurants: search by name or cuisine, filter with chips (Vegan, Sushi, Pizza). Filters and search are kept in the URL, so they survive a reload.
Menu: restaurant details (delivery cost, delivery time, minimum order), dishes with quantity selector, and a bottom bar with the item count and a link to the cart.
Cart: items with quantity selector and a summary with subtotal, delivery and total. If the order is below the restaurant's minimum, a red banner shows how much is missing and the checkout button is disabled. The totals and the banner are calculated by the server.
Checkout: delivery details (name, phone, time slot, address, optional notes) and payment method. The button is enabled only when the required fields are filled.
Order confirmation: confirmation page with the order number.
Empty cart page: explains that there is nothing to order and links back to the restaurants.
The cart is saved in the browser, so it is kept when the page is reloaded.

Tech stack
Area	Technology
Front end	React, TypeScript, Vite, React Router, Tailwind CSS
Back end	Node.js, Express, TypeScript (run with tsx)
Database	MongoDB Atlas, Mongoose
Hosting	Render (one service: Express serves the API and the built React app)

Run it locally

Requirements: Node.js 20 or later and a MongoDB Atlas cluster.

Install the dependencies:
bash
cd server && npm install
cd ../client && npm install
Create server/.env:
MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER.mongodb.net/foodie
Fill the database (once):
bash
cd server
npm run seed
Start the server (terminal 1):
bash
cd server
npm run dev
Start the client (terminal 2):
bash
cd client
npm run dev
Open http://localhost:5173. In development Vite forwards /api and /images to the server on port 3000.
Production build
bash
cd client && npm run build
cd ../server && npm start

Express serves client/dist, so the whole app is available at http://localhost:3000.

API

All prices are in cents (1250 = €12.50).

Method	Endpoint	Description
GET	/api/categories	List of cuisine categories (chips)
GET	/api/restaurants?category=&q=	Restaurants, filtered by category and/or search text
GET	/api/restaurants/:id	Restaurant details with its menu
POST	/api/cart/quote	Calculates subtotal, delivery, total and the minimum-order status (belowMinimum, missingCents, canCheckout)
POST	/api/orders	Validates the delivery details and the cart and returns an order confirmation

Example body for /api/cart/quote:

json
{
  "restaurantId": "…",
  "items": [{ "itemId": "…", "quantity": 2 }]
}

Accessibility and responsive design
Three layouts: phone, tablet and desktop.
Semantic HTML, one h1 per page, "Skip to content" link and lang="en".
Every form field has a label; inputs use the right autocomplete values.
Buttons and links are at least 44px high and have a visible focus outline.
Quantity selectors, filter chips, loading and error messages have accessible names and roles.
The red banner uses role="alert".
Images have alternative text.
Known limitations
There is no login: the user flow in the design does not include one.
Payment is simulated and no real payment is made.
Orders are validated by the server but are not stored in the database.
The cart holds items from one restaurant at a time: adding a dish from another restaurant starts a new cart.

Credits
Restaurant photos: https://unsplash.com/.
Fonts: Inter, via Fontsource.
Design and prototype: made with Figma.
