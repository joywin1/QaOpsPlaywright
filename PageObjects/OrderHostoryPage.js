const{expect} =require('@playwright/test')

class OrderHistoryPage{


    constructor(page){
        this.page = page;


    }


    async  validateOrderMessage() {

        // assertion to confirm order message
        await expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
        
    }


    async  getOrderId() {

        let orderId = await this.page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        orderId = orderId.slice(3,27)
        return orderId
        
    }

    async gotoOrder (orderId) {

        
        // go to orders         // view - tbody tr td .btn-primary
        await this.page.locator("[routerlink='/dashboard/myorders']").first().click()
        const orders = await this.page.locator("tbody tr")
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
        const finalid = await this.page.locator(".-main").textContent()
        return finalid;
        

        
    }




}

module.exports = {OrderHistoryPage};