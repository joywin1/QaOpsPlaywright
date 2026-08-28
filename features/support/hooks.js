const {PoManager} = require('../../PageObjects/PoManager');
const playwright = require('@playwright/test');
const {Before, AfterStep, Status} = require('@cucumber/cucumber');


//hook tags
// Before({tags: "@foo and @bar"}, function () {
//   // This hook will be executed before scenarios tagged with @foo and @bar
// });
Before({tags: '@Regression or @Validation'},async function () {
  
    // for headed mode  - await playwright.chromium.launch( {headless: false} );
        const browser = await playwright.chromium.launch();
        const context = await browser.newContext();
         this.page = await context.newPage();
        // this.poManager to connect to next steps without declaring global 
         this.poManager = new PoManager(this.page);
        // calling login function through poManager class 

});


AfterStep( {tags: '@Regression'},async function ({result}) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path: 'cucumberScreenShot.png'});
  }
});