import {test, expect} from '@playwright/test';

test('Playwright Special Locators', async ({page})=>
{
    
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    // using getby locators -- click using label text
    // only ckickable label works 
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    // select dropdown option
    await page.getByLabel("Gender").selectOption("Female");
    // getby placeholder
    await page.getByPlaceholder("Password").fill("baba1123");
    // getbyRole - doesnt have to be button tagname the class should be button,btn
    await page.getByRole("button", {name: 'Submit'}).click();
    // check for sucess alert
    const bool = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    expect(bool).toBeTruthy();
    // override default step level timeout 10sec --{timeout: 10000}
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10000})
   
    // click shop link
    await page.getByRole("link",{name: 'Shop'}).click();
    // Add Nokia Edge to cart
    // using filter by tag-name locator
    // btn has no name as its the only button
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click()
    




})


test('Playwright test level timeout', async ({page})=>
{   
    // testlevel timeout for entire testcase  - oveririding global testcase timeout
    test.setTimeout(60000) // 1min
    // test level timeout for Assertion 9 sec
    const slowexpect = expect.configure({timeout: 9000});   
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    // using getby locators -- click using label text
    // only ckickable label works 
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    // select dropdown option
    await page.getByLabel("Gender").selectOption("Female");
    // getby placeholder
    await page.getByPlaceholder("Password").fill("baba1123");
    // getbyRole - doesnt have to be button tagname the class should be button,btn
    await page.getByRole("button", {name: 'Submit'}).click();
    // check for sucess alert
    const bool = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    slowexpect(bool).toBeTruthy();
    // override default step level assertion timeout 10sec --
    await slowexpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout: 10000})
   
    // click shop link, action timeout override to 15 sec
    await page.getByRole("link",{name: 'Shop'}).click({timeout: 15000});
    // Add Nokia Edge to cart
    // using filter by tag-name locator
    // btn has no name as its the only button
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click()





})