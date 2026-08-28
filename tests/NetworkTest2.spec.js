const {test, expect} = require('@playwright/test')


//  https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a8700ad21054ba465e4a77b



test('Security test network intercept', async ({page})=>
{

// login
        const email = "baba12345@gmail.com";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill(email);
    await page.locator("#userPassword").fill('Babajden3234"£$$%^^&&&*/NNHO11');
    await page.locator("#login").click();
    await page.locator(".card-body b").last().waitFor();
    await page.locator("[routerlink='/dashboard/myorders']").first().click()

    // network level request to server intercept by altering the url with different orderId
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue(
            {
                // you can change the headers also ,
                // fake orderId
                url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a8701ad21094ba465e5a77b'
            }
        )
    );

    await page.locator("button:has-text('View')").first().click();
    // Assertion to display unAuthorized message
    //await page.pause();
    await expect(page.locator(".blink_me")).toHaveText("You are not authorize to view this order")






})