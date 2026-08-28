const {LoginPage} = require('../PageObjects/LoginPage')
const {DashboardPage} = require('../PageObjects/DashboardPage')
const {CartPage} = require('../PageObjects/CartPage')
const {CheckoutPage} = require('../PageObjects/CheckoutPage')
const {OrderHistoryPage} = require('../PageObjects/OrderHostoryPage')

class PoManager{
    // all object creation done here
    constructor(page){
        this.page = page
        // this.pageis recomended
        this.loginPage = new LoginPage(this.page)
        this.dashboardPage = new DashboardPage(this.page)
        this.cartPage = new CartPage(this.page)
        this.checkoutPage = new CheckoutPage(this.page)
        this.orderHistoryPage = new OrderHistoryPage(this.page)





    }

    // function calls -> that return object created pages
    getloginPage(){
        
        return this.loginPage;
    }


    getdashboardPage(){

        return this.dashboardPage;
    }

    getcartPage(){

        return this.cartPage;
    }


    getcheckoutPage(){

        return this.checkoutPage
    }



    getorderHistoryPage(){


        return this.orderHistoryPage
    }





}


module.exports = {PoManager}