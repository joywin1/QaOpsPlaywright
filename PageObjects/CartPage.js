const{expect} =require('@playwright/test')

class CartPage{

constructor(page){

    this.page = page;
    


}

async  validateProduct(productName) {
    

        await expect(this.page.getByText(productName)).toBeVisible();
    
}

async  gotoCheckout() {
    await this.page.locator("[type='button']").nth(1).click();


}






}

module.exports = {CartPage}