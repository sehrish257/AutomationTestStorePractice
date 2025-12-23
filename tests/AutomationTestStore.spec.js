import { test, expect } from '@playwright/test';
import { count } from 'console';
   //TEST DATA
const BASE_URL = 'https://automationteststore.com/';
const USERNAME = 'Sehar';
const PASSWORD = 'Sehrish57$';

   // BEFORE EACH: LOGIN

test.beforeEach(async ({ page }) => {
  // Open homepage
  await page.goto(BASE_URL);
  await expect(page).toHaveURL(BASE_URL);

  // Open login form
  await page.locator("//a[text()='Login or register']").click();

  // Enter credentials
  await page.locator('//input[@id="loginFrm_loginname"]').fill(USERNAME);
  await page.locator('//*[@id="loginFrm_password"]').fill(PASSWORD);

  // Submit login
  await page.locator('//button[@title="Login"]').click();

  // Verify successful login
  await expect(page).toHaveURL(
    'https://automationteststore.com/index.php?rt=account/account'
  );
});

/* SCENARIO 1:
   BRANDS → DOVE → NEWEST ITEM → ADD TO CART*/

test('Scenario 1 - Select DOVE newest item and add to cart', async ({ page }) => {
  // Scroll to Brands section

   // Go back to Home page
  const homePage = page.locator("//a[contains(@class,'menu_home')]");
  await homePage.click();

  await page
    .locator('//span[normalize-space()="Brands Scrolling List"]')
    .scrollIntoViewIfNeeded();

  // Select DOVE brand
  await page.locator('//img[@alt="Dove"]').click();

  await expect(page).toHaveURL(
    'https://automationteststore.com/index.php?rt=product/manufacturer&manufacturer_id=18'
  );

  // Sort by newest
  await page.locator('//*[@id="sort"]').selectOption('date_modified-DESC');

  // Open newest product
await page.locator("//a[@class='prdocutname' and @title='Men+Care Active Clean Shower Tool']").click();

  await expect(page).toHaveURL(
    'https://automationteststore.com/index.php?rt=product/product&manufacturer_id=18&product_id=77'
  );

  // Add product to cart
  await page.locator('//a[@class="cart" and normalize-space()="Add to Cart"]').click();

  // Verify cart page
  await expect(page).toHaveURL(
    'https://automationteststore.com/index.php?rt=checkout/cart'
  );
  
});
// Scenario 2 - Apparel and Accessories

test('Scenario 2 - Apparel & Accessories', async ({ page }) => {
     
      //  SELECTORS
  const homeBtn = page.locator('a.menu_home');
  const apparelMenu = page.getByRole('link', { name: 'Apparel & accessories' });
  const tshirtsLink = page.locator('a[href*="path=68_70"]');
  const shoesLink = page.locator('a[href*="path=68_69"]');
  const sortDropdown = page.locator('#sort');
  const products = page.locator('div.thumbnails > div.col-md-3');
  const addToCartBtn = page.locator('a.cart');
  const quantityInput = page.locator('#product_quantity');

  //  NAVIGATION 
  await homeBtn.click();
  await apparelMenu.hover();
  await tshirtsLink.click();

  //  T-SHIRTS: LOW → HIGH 
  await sortDropdown.selectOption('p.price-ASC');
  await expect(page).toHaveURL('https://automationteststore.com/index.php?rt=product/category&path=68_70&sort=p.price-ASC&limit=20');

  //  ADD TOP 3 LOWEST PRICE T-SHIRTS
  for (let i = 0; i < 3; i++) {
    const product =  products.nth(i);
    await product.click();

  await page.locator('a.cart');
    await page.goto('https://automationteststore.com/index.php?rt=product/category&path=68_70');
  }

  //  SHOES: HIGH → LOW 
  await homeBtn.click();
  await apparelMenu.hover();
  await shoesLink.click();

  await sortDropdown.selectOption('p.price-DESC');
  await expect(page).toHaveURL('https://automationteststore.com/index.php?rt=product/category&path=68_69&sort=p.price-DESC&limit=20');

  await products.first().locator('a.prdocutname').click();
 
  //  ADD SHOE WITH QTY = 2

await quantityInput.fill('2');
await page.locator('a.cart');
await addToCartBtn.click();
});

   //Scenario 3 - Skin Care Section 
test('Scenario-3 Skin care', async ({ page }) => {

  // Click on Home menu
  const homePage = page.locator("//a[contains(@class,'menu_home')]");
  await homePage.click();

  // Click on Skin Care category
  const skincare = page.locator('//*[@id="categorymenu"]/nav/ul/li[4]/a');
  await skincare.click();

  // Locate all products in Skin Care category
  const products = page.locator(
    "//div[contains(@class,'thumbnails')]//div[contains(@class,'col-md-3')]"
  );

  // Get total number of products
  const productsCount = await products.count();

  // Array to store products that are on sale
  const ProductsOnSale = [];

  // Counter for out-of-stock products
  let outOfStock = 0;

  // Loop through each product
  for (let i = 0; i < productsCount; i++) {

    const item = products.nth(i);

    // Locate product title
    const productLocator = item.locator('a.prdocutname');
    const productTitle = await productLocator.innerText();

    // Check if product is on sale
    const ItemOnSale = await item.locator('span.sale').count();

    // Check if product is out of stock
    if (await item.locator('span.nostock').count() > 0) {
      outOfStock++;
    }

    // If product is on sale
    if (ItemOnSale > 0) {

      // Store product title
      ProductsOnSale.push(productTitle);

      // Open product detail page
      await item.click();

      // Add product to cart
      const addToCartBtn = item.locator('a.productcart');
      await addToCartBtn.click();
    }
  }

  // Log products on sale
  console.log(
    "The products on sale are (" + ProductsOnSale.length + ");",
    ProductsOnSale
  );

  // Log out-of-stock products count
  console.log("The stock out products are ;", outOfStock);

});

 // Scenario 4 - M - Ending Products
 
test('Scenario-4 Men Section', async ({ page }) => {

  // Click on Home menu
  const homePage = page.locator("//a[contains(@class,'menu_home')]");
  await homePage.click();

  // Click on Men category
  const menCategory = page.locator(
    "xpath=/html/body/div/div[1]/div[1]/section/nav/ul/li[6]/a"
  );
  await menCategory.click();

  // Add to Cart button locator (used on product detail page)
  const addToCartBtn = page.locator('a.cart');

  // Locate all products displayed in Men category
  const Products = page.locator(
    '//div[contains(@class,"thumbnails")]//div[contains(@class,"col-md-3")]'
  );

  // Get total number of products
  const productCount = await Products.count();

  // Loop through each product
  for (let i = 0; i < productCount; i++) {

    const item = Products.nth(i);

    // Get product name
    const itemName = (
      await item.locator('.prdocutname').innerText()
    ).trim();

    // Check if product name ends with 'M' or 'm'
    if (itemName.endsWith('M') || itemName.endsWith('m')) {

      // Open product detail page
      await item.locator('.thumbnail').click();

      // Add product to cart
      await addToCartBtn.click();

      // Navigate back to Men category page
      await page.goto(
        'https://automationteststore.com/index.php?rt=product/category&path=58'
      );
    }
  }

  // Navigate to cart page
  await page.goto(
    'https://automationteststore.com/index.php?rt=checkout/cart'
  );

});
