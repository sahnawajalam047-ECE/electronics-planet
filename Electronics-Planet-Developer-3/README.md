# Electronics Planet — Developer 3 Module

Frontend-only HTML, CSS and JavaScript implementation for:
- Registration, login, forgot password (demo reset), profile and edit profile
- Wishlist, cart, quantity controls, checkout, delivery address, order summary and confirmation

## Run
Open `index.html` in a browser, or serve this folder with VS Code Live Server.

## Demo behavior
- Uses `localStorage` for demo accounts, session, wishlist, cart and orders.
- Demo password reset changes the password locally after email validation.
- This is not production authentication or payment processing. Never store real passwords or sensitive customer data in localStorage.
- Checkout simulates placing an order; no payment gateway or backend is connected.

## Integration with other developers
- Keep this module folder intact, or copy `css/`, `js/`, `auth/`, `shopping/` into the main repository.
- Product pages can add products with:
  `EP.addToCart({id:'laptop-001', name:'Laptop name', price:65000, image:'assets/laptop.svg', category:'Gaming'})`
- Add to wishlist with:
  `EP.addToWishlist({id:'laptop-001', name:'Laptop name', price:65000, image:'assets/laptop.svg'})`
- Product objects require a stable `id`, `name`, and numeric `price`. `image` and `category` are optional.
- Shared header links can point to `auth/login.html`, `auth/profile.html`, `shopping/wishlist.html`, `shopping/cart.html`.
- All storage keys are namespaced with `ep_` to reduce collisions.

## Demo account
Register a new account to sign in. Data stays in this browser only.
