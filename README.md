# Paradise Nursery Shopping Application

Paradise Nursery is a responsive online plant shop built with React, Redux Toolkit, and React Router. Users can browse houseplants by category, add plants to a shopping cart, change quantities, remove items, and view item and cart totals.

## Features
- Landing page with a background image and Get Started button
- About Us page describing Paradise Nursery
- Three plant categories with six unique plants per category
- Product thumbnails, names, descriptions, and prices
- Redux Toolkit cart state
- Add-to-cart buttons that disable after adding a product
- Dynamic cart item count
- Increase/decrease quantity and delete cart items
- Per-item totals and overall cart total
- Continue Shopping and Coming Soon checkout actions
- Responsive layout

## Tech stack
- React
- Vite
- Redux Toolkit
- React Redux
- React Router
- Lucide React icons

## Run locally
1. Install Node.js (LTS).
2. Extract this project and open its folder in VS Code.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build
Run `npm run build` to create a production build in the `dist` folder.

## GitHub submission files
- `README.md`
- `src/components/AboutUs.jsx`
- `src/App.css`
- `src/App.jsx`
- `src/features/CartSlice.jsx`
- `src/components/ProductList.jsx`
- `src/components/CartItem.jsx`

## Notes
Product images are loaded from Unsplash source URLs and require an internet connection. Replace them with locally hosted images if preferred.
