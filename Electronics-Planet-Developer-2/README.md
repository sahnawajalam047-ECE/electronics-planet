# Electronics Planet — Developer 2 Product Management Module

## Included
- All laptops listing (`index.html`)
- Gaming laptops (`gaming.html`)
- Business laptops (`business.html`)
- Product details, image gallery and specification table (`product.html`)
- Search, brand/RAM/category/price filters and sorting
- Responsive layout for desktop, tablet and mobile
- Demo wishlist/cart feedback (connect to the main team's account/cart module)

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Use the Live Server extension and open `index.html`.
   (You can also open `index.html` directly in a browser.)

## Product data
Edit `js/products.js` to add or update product information. Product images currently use remote Unsplash URLs; replace them with approved product photos before production.

## Git workflow
After accepting the repository invitation:
```bash
git clone <REPOSITORY_URL>
cd <REPOSITORY_FOLDER>
git checkout -b developer-2-products
```
Copy the module files into the repository, test them, then:
```bash
git add .
git commit -m "Build product management module"
git push -u origin developer-2-products
```
Create a Pull Request from `developer-2-products` into `main`. Do not push directly to `main`.

## Integration note
This is a standalone frontend module. The main team can merge its header/footer styles and connect authentication, cart, wishlist and checkout to their shared implementation. Prices and specifications are sample/demo data and should be verified before publishing.
