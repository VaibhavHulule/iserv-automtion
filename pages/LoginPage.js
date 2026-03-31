exports.LoginPage =
class LoginPage {

    constructor(page) {

        this.page = page;
        this.loginHereLink = "//a[text()='Login Here']";
        this.seUsernameInput = `//input[@name='email']`;
        this.seOrCuPasswordInput = `//input[@type='password']`;
        //this.cuUserInput = `//input[@name='email']`;
        this.loginButton = "//button[normalize-space()='Login']";
        this.forgotPassworLink = "//a[normalize-space()='Forgot Password?']";
    }

    async gotoLoginPage() {
        await this.page.goto(process.env.URL);

    };

    // for admin 
    async loginSE(username, password) {
        await this.page.locator(this.loginHereLink).click();
        await this.page.locator(this.seUsernameInput).fill(username);
        await this.page.locator(this.seOrCuPasswordInput).fill(password);
        await this.page.locator(this.loginButton).click();
    };

    // for SERVICE ENGG
    async loginServiceEngineer(username, password) {
    await this.page.locator(this.loginHereLink).click();  
    await this.page.locator(this.seUsernameInput).fill(username);  
    await this.page.locator(this.seOrCuPasswordInput).fill(password);
    await this.page.locator(this.loginButton).click();
}


    async loginCU(username, password) {
        //await this.page.locator(this.loginHereLink).click();
        await this.page.locator(this.seUsernameInput).fill(username);
        await this.page.locator(this.seOrCuPasswordInput).fill(password);
        await this.page.locator(this.loginButton).click();
    };

}