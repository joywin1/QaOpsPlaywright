const {expect} = require('@playwright/test')

const {customtest} = require('../Utils/Fixtures');


customtest('login By fixture', async({authenticatedPage, createOrder, testDataForOrder})=>
{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/");
    await authenticatedPage.locator("[routerlink='/dashboard/myorders']").first().click()
    //await authenticatedPage.locator("tbody tr").first().waitfor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);


})

