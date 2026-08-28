class DashboardPage{

    constructor(page){
        this.page = page;
        this.products = page.locator(".card-body");


    }


    async  addProductToCart(productName) {

        // get all product elements
       const count = await this.products.count();
       console.log(count);  // 3
       
        // find the desired product and click add to cart
       for(let i =0; i< count; i++)
        {
            if(await this.products.locator("b").nth(i).textContent() === productName)
            {
                await this.products.locator("text= Add To Cart").nth(i).click();
                break;
            }
 
        }
        
    }

    async  goToCart() {

        // click cart button
        await this.page.locator("[routerlink='/dashboard/cart']").click();
        // wait for next statement as it takes time to load the cart data 
        await this.page.locator("div ul").first().waitFor();
        
    }


}



module.exports = {DashboardPage};