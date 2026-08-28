const{expect} =require('@playwright/test')

class CheckoutPage{

    constructor(page){
        this.page = page
    }


    async  orderDetails(namebyType, countryName) {
        
        // type sequentiall in select country to display india
                //await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
                await this.page.locator("[placeholder='Select Country']").pressSequentially(namebyType)
                // wait for dropdown options to show
                const dropdown = this.page.locator(".ta-results")
                await dropdown.waitFor()
                // store number of options shown
                const optionsCount = await dropdown.locator("button").count()
                // ittterate to get desired match
                for (let i = 0 ; i< optionsCount; i++)
                {
                    let country = await dropdown.locator("button").nth(i).textContent()
                    if(country.trim() === countryName)
                    {
                        await dropdown.locator("button").nth(i).click()
                        break
                    }
                }
    }



    async  ValidateEmail(username) {

        // asserttion to check the email address    // toHaveText only on locators
        await expect(this.page.locator(".user__name [type='text']").first()).toHaveText(username);
        // click place order button
        await this.page.locator(".action__submit").click()
        
    }

}

module.exports = {CheckoutPage}