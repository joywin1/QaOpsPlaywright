// import the jar from node_modules
const {test, expect} = require('@playwright/test');

// login once then store session data in file to use for other testcases to login
let webContext;

test.beforeAll(async ({browser})=>
    {   
        // new context
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
        await page.locator("#userEmail").fill("baba12345@gmail.com")
        await page.locator("#userPassword").fill('Babajden3234"£$$%^^&&&*/NNHO11')
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle')
        // store login session data in jason file
        await context.storageState({path: 'state.json'});
        // new context with loaded session data(all strorage data)
        webContext = await browser.newContext({storageState: 'state.json'})


        




    }

)



test('@API Full order test', async()=>

    {
        // calling logged in session 
        const page = await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        
      
        const products = page.locator(".card-body")
        const productName = 'ZARA COAT 3'
       // console.log(await page.locator(".card-body b").nth(0).textContent())

       // network level wait for the service call to reach after all service call loading is done
       //await page.waitForLoadState('networkidle')   // this code has developer issue might not work
       
       // alternate solution
       await page.locator(".card-body b").last().waitFor()
       let allProducts =  await page.locator(".card-body b").allTextContents()
      console.log(allProducts)
       
      
       // get all product elements
       const count = await products.count();
       console.log(count);  // 3
        // find the desired product and click add to cart
       for(let i =0; i< count; i++)
        {
            if(await products.locator("b").nth(i).textContent() === productName)
            {
                await products.locator("text= Add To Cart").nth(i).click();
                break;
            }
 
        }

        // click cart button
        await page.locator("[routerlink='/dashboard/cart']").click();
        // wait for next statement as it takes time to load the cart data 
        await page.locator("div ul").first().waitFor();
        // playwright text locator to check if 'ZARA COAT 3' is present in the cart page
        const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        // assertion to check product matches
        await expect(bool).toBeTruthy();
        // click checkout button
        await page.locator("[type='button']").nth(1).click();
        // type sequentiall in select country to display india
        //await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
        await page.locator("[placeholder='Select Country']").pressSequentially("ind")
        // wait for dropdown options to show
        const dropdown = page.locator(".ta-results")
        await dropdown.waitFor()
        // store number of options shown
        const optionsCount = await dropdown.locator("button").count()
        // ittterate to get desired match
        for (let i = 0 ; i< optionsCount; i++)
        {
            let country = await dropdown.locator("button").nth(i).textContent()
            if(country.trim() === "India")
            {
                await dropdown.locator("button").nth(i).click()
                break
            }
        }

        // asserttion to check the email address    // toHaveText only on locators
        await expect(page.locator(".user__name [type='text']").first()).toHaveText("baba12345@gmail.com");
        // click place order button
        await page.locator(".action__submit").click()
        // assertion to confirm order message
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
        // get order Id
        let orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        // can also use includes
        orderId = orderId.slice(3,27)
        console.log(orderId)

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
            if(orderNum === orderId)
            {
                await orders.nth(i).locator("td .btn-primary").click()
                break;
               
            }
            


        }
        const finalid = await page.locator(".-main").textContent()
        await expect(orderId === finalid).toBeTruthy()
       //await page.pause()

});