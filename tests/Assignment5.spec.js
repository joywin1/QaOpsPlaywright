const {expect} = require('@playwright/test')
const {customtest} = require('../Utils/AsFixture')


customtest(' Login Fixture + Event Creation Fixture', async({authenticatedPage, createEvent})=>
{
    
    await authenticatedPage.locator("#nav-events").click();
    await authenticatedPage.locator("#event-card").first().waitFor()
    // assertion
    await expect(authenticatedPage.getByText("The Grand SunBurn")).toBeVisible();


})