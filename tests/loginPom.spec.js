import{test,expect} from '@playwright/test';
import { LoginPage } from '../pages/login_page.js';

test('  Login with OrangeHRM', async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    //await loginPage.waitForDashboard();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

   
});
