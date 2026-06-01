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
        this.shephardCloseButton = '[class="shepherd-cancel-icon"]';
        // if above one shephard js button doesn't work, try below options
        // this.shephardCloseButton = '//button[@class="shepherd-cancel-icon"]';
        // this.shephardCloseButton = page.getByRole('button', { name: 'Close Tour' });
    }

    async gotoLoginPage() {
        const { reloadEntityStoreFromCache } = await import('../utils/entity/syncEntityStore.js');
        reloadEntityStoreFromCache();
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

    // async shephardJsClose() {
    //     if (await this.page.locator('[class="shepherd-cancel-icon"]').isVisible()) {
    //         await this.page.locator('[class="shepherd-cancel-icon"]').click();
    //     };

    // };

    async closeShepherdIfPresent() {
        await this.page
          .locator(this.shephardCloseButton)
          .first()
          .click({ timeout: 5000 })
          .catch(() => {});
      };

};
