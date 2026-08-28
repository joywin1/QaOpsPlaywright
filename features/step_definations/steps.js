const { When, Then, Given } = require('@cucumber/cucumber')
const { PoManager } = require('../../PageObjects/PoManager')
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');

// timeout {timeout: 20000} best practice for each step as default is 5 sec 
Given('A login to Ecommerce Application with {string} and {string}', { timeout: 20000 }, async function (username, password) {

    const login = this.poManager.getloginPage();
    await login.goTo();
    await login.validateLogin(username, password);
})


When('Add {string} is to Cart', { timeout: 20000 }, async function (productName) {
    const dashboardPage = this.poManager.getdashboardPage();
    await dashboardPage.addProductToCart(productName);
    await dashboardPage.goToCart();
});

Then('verify {string} is displayed in Cart', { timeout: 20000 }, async function (productName) {
    const cartPage = this.poManager.getcartPage()
    await cartPage.validateProduct(productName);
    await cartPage.gotoCheckout();
});

When('Enter valid details {string} and Place the Order', { timeout: 20000 }, async function (username) {
    // calling checkout function
    const checkoutPage = this.poManager.getcheckoutPage()
    await checkoutPage.orderDetails('ind', 'India');
    await checkoutPage.ValidateEmail(username)

    // calling orderHistory page
    this.ohPage = this.poManager.getorderHistoryPage();
    await this.ohPage.validateOrderMessage();
});

Then('Verify order is present in orderHistory page', { timeout: 20000 }, async function () {
    // get order Id  -- needs await
    const orderId = await this.ohPage.getOrderId();
    //go to order
    const finalid = await this.ohPage.gotoOrder(orderId)
    await expect(orderId === finalid).toBeTruthy()
});

////////////////////ErrorValidations/////////////////////

Given('A login to Ecommerce2 Application with {string} and {string}', { timeout: 20000 }, async function (email, password) {
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username = this.page.locator("#username")
    const signin = this.page.locator("#signInBtn")

    console.log(await this.page.title());
    // enter credentials
    await username.fill(email)
    await this.page.locator("#password").fill(password)
    await signin.click()
});



Then('Varify Error message is displayed', { timeout: 20000 }, async function () {
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect")
});