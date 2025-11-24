import{test,expect} from '@playwright/test';
import * as orangehrmcredentials from './testdata/credentials.json'; //getting the credentials from credentials.json file.
test('login with valid credentials',async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForTimeout(2000);
    page.locator('input[name=username]').fill(orangehrmcredentials.validusername);
    console.log(orangehrmcredentials.validusername);
    await page.waitForTimeout(2000);
    page.locator('input[name=password]').fill(orangehrmcredentials.validpassword);
    console.log(orangehrmcredentials.validpassword);
    await page.waitForTimeout(2000);
    page.locator('button[type=submit]').click();
    await page.waitForTimeout(2000);
    expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
})
test('login with invalid credentials',async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.waitForTimeout(2000);
    page.locator('input[name=username]').fill(orangehrmcredentials.invalidusername);
    console.log(orangehrmcredentials.invalidusername);
    await page.waitForTimeout(2000);
    page.locator('input[name=password]').fill(orangehrmcredentials.invalidpassword);
    console.log(orangehrmcredentials.invalidpassword);
    await page.waitForTimeout(2000);
    page.locator('button[type=submit]').click();
    await page.waitForTimeout(2000);
    expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
})
