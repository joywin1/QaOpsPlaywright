// import the jar from node_modules
const {test, expect,request} = require('@playwright/test');
const {ApiUtils} = require('../Utils/ApiUtils')
let response= {};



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







test('@API Login test', async({page})=>

    {
        
        // javeScript to enter token in browser local storage
        await page.addInitScript(key =>
        {
            window.localStorage.setItem('token',key)
        }, response.token);  // token is value pair from response
        
        await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash")
        const email = "baba12345@gmail.com"
        const products = page.locator(".card-body")
        const productName = 'ZARA COAT 3'
     

        // go to orders         // view - tbody tr td .btn-primary
        await page.locator("[routerlink='/dashboard/myorders']").first().click()
        const orders = await page.locator("tbody tr")
        await orders.last().waitFor();
        const ordersCount =  await orders.count()
        // wait for all orders element to appear
        
        console.log("ordercount"+ordersCount)
        for(let i = 0 ; i< ordersCount; i++)
        {
            let orderNum = await orders.nth(i).locator("th").textContent()
            if(orderNum === response.orderId)
            {
                await orders.nth(i).locator("td .btn-primary").click()
                break;
               
            }
            


        }
        const finalid = await page.locator(".-main").textContent()
        await expect(response.orderId === finalid).toBeTruthy()



        




        




       

       //await page.pause()
       
       



       

      
      
      






});