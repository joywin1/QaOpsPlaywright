// import the jar from node_modules
const {test, expect} = require('@playwright/test');



// testcase
test('Browser Context Playwright test', async({browser})=>{
    
    const Context = await browser.newContext();
    const page = await Context.newPage();

    // *******Network intercept abort(block) urls for css('**/*.css) , imgs**********
    page.route("**/*.{png,jpg,jpeg}", route => route.abort()) ;


    // declaring variables
    const username = page .locator("#username")
    const signin = page.locator("#signInBtn")
    const allTitles = page.locator(".card-body a")

    // ***** network listenters to print all api request and response-with-status-code
    page.on('request', request=> console.log(request.url()));
    page.on('response', Response=> console.log(Response.url(), Response.status()));


    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    // enter credentials
    await username.fill("joywin")
    await page.locator("#password").fill("Learning@830$3mK2")
    await signin.click()
    // check assertions
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect")
    // re-enter with right credentials
    // clears the existing text box
    await username.fill("")
    await username.fill("rahulshettyacademy")
    await signin.click()
    // google authentication for password refresh   ** not required
    // await page.waitForTimeout(10000);
    // await page.reload();
    
    // get 1st 2 product titles
    console.log(await allTitles.first().textContent())
    console.log(await allTitles.nth(1).textContent())   // by index

    // get all product name -- this gets array which mostly is empty if not used above unique locator 
    // but test will still pass
    let product = await allTitles.allTextContents()
    console.log(product)


});



// testcase2
test('Page Playwright test', async({page})=>
    {
        await page.goto("https://www.youtube.com/");
        console.log(await page.title());
        await expect(page).toHaveTitle("YouTube");
    });


// testcase 3 select dropdown and conform pop up
test('Ui controls', async({page})=>

    {
         await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        // declaring locators
        const username = page .locator("#username");
        const signin = page.locator("#signInBtn");
        const dropdowm = page.locator("select[class='form-control']");
        const blinker = page.locator("[href*='documents-request']");

        // select dropdowm
        await dropdowm.selectOption("Consultant");
        await page.locator(".checkmark").last().click();
        await page.locator("#okayBtn").click();

        // assertion to check if button is clicked
        await expect(page.locator(".checkmark").last()).toBeChecked();
        // non assertion console log
        console.log(await page.locator(".checkmark").last().isChecked());
        // click i agree 
        await page.locator("#terms").click();
        // assertion check
        await expect(page.locator("#terms")).toBeChecked();
        // unclick i agree
        await page.locator("#terms").uncheck();
        // there is no assertion for uncheck but we can do a work around following above statements
        // ** note await is inside as the action of check is performed inside expect
        // expect(await page.locator("#terms").isChecked()).toBeFalsy();
        // best practice as it flips tobechecked()
        await expect(page.locator("#terms")).not.toBeChecked();

        // check if blinking banner on page is present
        // assertion to check if blinking-banner is present
        //await expect(locator).toHaveAttribute('type', 'text');
        await expect(blinker).toHaveAttribute('class', 'blinkingText');

       

        // await page.pause();


        

});


//testcase 4
test('Child Window Handle', async ({browser})=>
    {
        
        
        // start
        const Context = await browser.newContext();
        const page = await Context.newPage();
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

        // declaring locators
        const blinker = page.locator("[href*='documents-request']");
        const usernameL = page .locator("#username");
        
        // new tab opened after link is clicked
        // if multiple pages opened then - const [newPage, newPage2] = 
        const [newPage] = await Promise.all(
            [
            
            Context.waitForEvent('page'),   // listens for any new page- pending, rejected,fulfilled
            blinker.click(),

        ])

        // new page to grab the text you want
        let text = await newPage.locator(".red").textContent();
        let username = text.split("@")[1].split(" ")[0]     // rahulshettyacademy.com - out of entire string
        
        // back to previous page to enter text
        console.log(await usernameL.fill(username))
       // await page.pause()







        
    });


// comparing test screenshots
test('visual comparing screenshots', async({page})=>
{

    page.goto("https://www.google.com/");
    // if there is no screen shot at 1st the test will fail and create a new screen shot of the page 
    // and on the second run it will compare the screen shot with the snapshot .
    expect(await page.screenshot()).toMatchSnapshot('landing.png')

})




 