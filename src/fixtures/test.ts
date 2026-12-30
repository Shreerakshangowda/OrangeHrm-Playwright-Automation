import {test as base} from '@playwright/test';
import {LoginPage} from '../Pages/LoginPage';
    export const test = base.extend<{ loginPage: LoginPage }>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
});
export { expect } from '@playwright/test';


//src/Pages/LoginPage.ts ==	How to log in
//src/config/env.ts ==	URL and login details
//src/fixtures/test.ts	== Gives tests a ready loginPage
//tests/login.spec.ts	== What to test