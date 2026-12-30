import {type Page, type Locator} from '@playwright/test';
export class LoginPage{
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginbutton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page)
    {
        this.page= page;
        this.username=page.getByPlaceholder("Username")
        this.password=page.getByPlaceholder("Password")
        this.loginbutton=page.getByRole('button',{ name : " Login "})
        this.errorMessage=page.getByRole('alert');
    }


        async login(user: String, pass: String){

        await this.username.fill(user);
        await this.password.fill(pass);
        await this.loginbutton.click();
    

    }

}