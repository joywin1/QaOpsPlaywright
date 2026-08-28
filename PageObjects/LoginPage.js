class LoginPage {

    constructor(page){
        this.page = page;
        this.username = page.locator("#userEmail")
        this.password = page.locator("#userPassword")
        this.login = page.locator("#login")
        
        


    }

    async  goTo() {
        await this.page.goto("https://rahulshettyacademy.com/client")
        
    }

    async  validateLogin(username, password) {
        

        await this.username.fill(username)
        await this.password.fill(password)
        await this.login.click();
        await this.page.locator(".card-body b").last().waitFor()
    }







}

module.exports = {LoginPage}