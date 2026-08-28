const  base = require('@playwright/test');
const {request} = require('@playwright/test')
const {ApiUtils} = require('./ApiUtils');

// login payload credentials
const LoginPayload = {userEmail:"baba12345@gmail.com",userPassword:'Babajden3234"£$$%^^&&&*/NNHO11'};
// take post request from network level
const OrderPayload = {orders: [{country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};




// create a Fixture 
  exports.customtest = base.test.extend(
    {
        // Fixture for login
        authenticatedPage : async ({browser}, use)=>
        {

        const context = await browser.newContext()
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.locator("#userEmail").fill("baba12345@gmail.com")
        await page.locator("#userPassword").fill('Babajden3234"£$$%^^&&&*/NNHO11')
        await page.locator("#login").click()
        await page.locator(".card-body b").last().waitFor()
        // use is like a return type which sends page to  authenticatedPage
        await use(page);
        // teardown code 
        /**Anything after use() is considered as teardown code 
         * so after executing TESTCASE with this Fixtute the script will come to this part
         * for any disposing
         */


        },

        // Fixture to create order
        createOrder : async ({}, use)=>
        {

            const apiContext = await request.newContext();
            const apiUtils = new ApiUtils(apiContext, LoginPayload);
            const  response = await apiUtils.createOrder(OrderPayload);
            // use is like a return type which sends response{} to  createOrder---> createOrder.orderID
            await use(response)
            

        },

        testDataForOrder : {

            productName : "ADDIDAS originals",
        }
        

    }
 )