//import {test, expect} from '@playwright/test'; After fixtures added
import { test, expect} from '../src/fixtures/test';
//import {LoginPage} from '../src/Pages/LoginPage';
import{env} from '../src/Config/env';
test ('Valid login', async ( { page, loginPage}) =>
{
    //const loginPage = new LoginPage(page); after fixture its removed no need to create a object agin its already created insid the fixture
    await page.goto(env.baseurl);
    await loginPage.login(env.username, env.password);
    //await expect(page).toHaveURL(/dashboard/);
    //await expect(page).toHaveTitle("OrangeHRM");
     console.log("Login successfully") 
});

test('invalid test', async({ page, loginPage}) =>
{
    await page.goto(env.baseurl);
    await loginPage.login(env.username,"SHREE");
    await expect(loginPage.errorMessage).toContainText("Invalid credentials")
    console.log("Inavlid passward")

});


