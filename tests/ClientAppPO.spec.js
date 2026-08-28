// import the jar from node_modules
const {test, expect} = require('@playwright/test');
const {PoManager} = require('../PageObjects/PoManager')
// to import data from clientAppdata.json
// json->string->js object      -- so we can use it as js object key value
const dataset = JSON.parse(JSON.stringify(require('../Utils/ClientAppData.json')))

for(const data of dataset){
    test(`Client App Test for${data.productname}`, async({page})=>

        {   
            const poManager = new PoManager(page)
            const username = data.username
            const password = data.password
            
            // calling login function through poManager class 
            const login = poManager.getloginPage()
            await login.goTo()
            await login.validateLogin(username,password);
            const productName = data.productname;
            
            // calling DashBoard Function
            const dashboardPage = poManager.getdashboardPage();
            await dashboardPage.addProductToCart(productName);
            await dashboardPage.goToCart()
            // calling Cart function
            const cartPage = poManager.getcartPage()
            await cartPage.validateProduct(productName);
            await cartPage.gotoCheckout();
        
            // calling checkout function
            const checkoutPage = poManager.getcheckoutPage()
            await checkoutPage.orderDetails('ind', 'India');
            await checkoutPage.ValidateEmail(username)
            
            // calling orderHistory page
            const ohPage = poManager.getorderHistoryPage();
            await ohPage.validateOrderMessage();
            
            // get order Id  -- needs await
            const orderId = await ohPage.getOrderId();

            //go to order
            const finalid = await ohPage.gotoOrder(orderId)
            
            
            await expect(orderId === finalid).toBeTruthy()

    });

}