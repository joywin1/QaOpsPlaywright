// import the jar from node_modules
const {test, expect,request} = require('@playwright/test');
const {ApiUtils} = require('../Utils/ApiUtils')
let response= {};
const fakePayloadOrders = {data:[],message:"No Orders"};
/* this files mocks/Alters the response api and give no order in  order page though order is created*/


// login payload credentials
    const LoginPayload = {userEmail:"baba12345@gmail.com",userPassword:'Babajden3234"£$$%^^&&&*/NNHO11'};
    // take post request from network level
    const OrderPayload = {orders: [{country: "Smile More", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};


// extrect login token
test.beforeAll(async()=>
{
    // opens new api context
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, LoginPayload);
    // await necessary as This is comming from Async function
    response = await apiUtils.createOrder(OrderPayload);
   
});


test('Login test', async({page})=>

    {
        
        // javeScript to enter token in browser local storage
        await page.addInitScript(key =>
        {
            window.localStorage.setItem('token',key)
        }, response.token);  // token is value pair from response
        
        await page.goto("https://rahulshettyacademy.com/client")
        // response api 
        // https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6a3e7b89378febeacdd0ca77
        // note /* for all account id
        // telling which api call to intercept
        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
            async route => {
                // making api call
                const response = await page.request.fetch(route.request());
                // need to store altered data in body and convert to json
                let body = JSON.stringify(fakePayloadOrders);
                route.fulfill(
                    {
                    response,
                    body,
                    }
                )

            }
        )

// intercepting response -> Api Response -> {playwright fakeResponse} ->browser -> render on front end

        // go to orders         // view - tbody tr td .btn-primary
        await page.locator("[routerlink='/dashboard/myorders']").first().click()
        //await page.pause()
        // very *** wait for response api--- data
        await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
        // print no order message
        console.log(await page.locator(".mt-4").textContent())



        




       

       //await page.pause()
       
       



       

      
      
      






});