const {test, expect} = require('@playwright/test');


// for test to run in parallel or series
test.describe.configure({mode: 'parallel'})
test('Validations Popups and frames', async ({page})=>
{
    page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // page.goto("https://google.com");
    // page.goBack();
    // page.goForward();

    // check if element is visible
    await expect(page.locator("#displayed-text")).toBeVisible();
    // click hide
    await page.locator("#hide-textbox").click()
    // check if element is invisible
    await expect(page.locator("#displayed-text")).toBeHidden()

    // handle js popup
    // listeners to actively check for js pop ups ** no need for await
    page.on('dialog', dialog => dialog.accept());
    // listener has to be put before action
    await page.locator("#confirmbtn").click();

    // mouse hover ckeck
    page.locator("#mousehover").hover();

    // handling page frames
    // first switch to frames
    const pageFrame = page.frameLocator("#courses-iframe");
    // below gets 2 element 1 is hidden in html so checks in-locator for visibility
    await pageFrame.locator("li a[href='lifetime-access']:visible").click();
    // get the banner text
    const text = await pageFrame.locator(".text h2").textContent();  // textContent(); waits for the element text to apper in dom
    console.log(text.split(" ")[1])








})