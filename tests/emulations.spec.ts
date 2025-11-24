import {test, devices, expect,chromium} from'@playwright/test';
 
test('Emulations',async()=>{
    // const edgePath = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
    // const browser = await chromium.launch({
    //     executablePath: edgePath,
    //     headless:false
    const browser = await chromium.launch({headless:false});
    // const usercontext = await browser.newContext();
    // const page = await browser.newPage();
    // })
    //IPhone 13 Emulation
    const IPhoneContext = await browser.newContext({
        ...devices['iPhone 13'],
    })
    const IPhonePage = await IPhoneContext.newPage();
    await IPhonePage.goto('https://www.saucedemo.com/v1/');
    await IPhonePage.locator('#user-name').fill('standard_user');
    //await IPhonePage.waitForTimeout(2000);
    await IPhonePage.locator('#password').fill('secret_sauce');
    //await IPhonePage.waitForTimeout(2000);
    await IPhonePage.locator('#login-button').click();
    await IPhonePage.waitForLoadState();
    console.log("IPhone 13 Emulation");
    await IPhoneContext.close();
    //Geolocation Emulation(Chennai)
    const geoContext = await browser.newContext({
        geolocation: {latitude:13.0827, longitude:80.2707},
        permissions: ['geolocation'],
    })
    const geoPage = await geoContext.newPage();
    await geoPage.goto('https://www.saucedemo.com/v1/');
    await geoPage.locator('#user-name').fill('standard_user');
    //await geoPage.waitForTimeout(2000);
    await geoPage.locator('#password').fill('secret_sauce');
    //await geoPage.waitForTimeout(2000);
    await geoPage.locator('#login-button').click();
    await geoPage.waitForLoadState();
   
    console.log("Geolocation Emulation for Chennai");
 
    await geoContext.close();
 
    //Locale and Timezone Emulation (FR/Paris)
    const localeContext = await browser.newContext({
        locale: 'fr-FR', //browser  language set to french
        timezoneId: 'Europe/Paris' //browser timezone to paris
    })
 
    const localePage = await localeContext.newPage();
 
    await localePage.goto('https://www.saucedemo.com/v1/');
    await localePage.locator('#user-name').fill('standard_user');
    //await localePage.waitForTimeout(2000);
    await localePage.locator('#password').fill('secret_sauce');
    //await localePage.waitForTimeout(2000);
    await localePage.locator('#login-button').click();
    await localePage.waitForLoadState();
   
    console.log("Geolocation and Timezone Emulation for Paris");
 
    await localeContext.close();
 
    //Permission Emulation (Camera & Microphone)
    const permContext = await browser.newContext({
        permissions:['camera','microphone'],
    })
 
    const permPage = await permContext.newPage();
 
    await permPage.goto('https://www.saucedemo.com/v1/');
    await permPage.locator('#user-name').fill('standard_user');
    //await permPage.waitForTimeout(2000);
    await permPage.locator('#password').fill('secret_sauce');
    //await permPage.waitForTimeout(2000);
    await permPage.locator('#login-button').click();
    await permPage.waitForLoadState();
   
    console.log("Camera & Microphone permissions Emulation");
 
    await permContext.close();
 
    //Dark Mode Emulation
    const darkContext = await browser.newContext({
        colorScheme:'dark',
    })
 
    const darkPage = await darkContext.newPage();
 
    await darkPage.goto('https://www.saucedemo.com/v1/');
    await darkPage.locator('#user-name').fill('standard_user');
    //await darkPage.waitForTimeout(2000);
    await darkPage.locator('#password').fill('secret_sauce');
    //await darkPage.waitForTimeout(2000);
    await darkPage.locator('#login-button').click();
    await darkPage.waitForLoadState();
   
    console.log("Dark Mode Emulation");
 
    await darkContext.close();
 
    //Touch Emulation
    const touchContext = await browser.newContext({
        hasTouch:true,
    })
 
    const touchPage = await touchContext.newPage();
 
    await touchPage.goto('https://www.saucedemo.com/v1/');
    await touchPage.locator('#user-name').fill('standard_user');
    //await touchPage.waitForTimeout(2000);
    await touchPage.locator('#password').fill('secret_sauce');
    //await touchPage.waitForTimeout(2000);
    await touchPage.locator('#login-button').click();
    await touchPage.waitForLoadState();
   
    console.log("Touch Emulation");
 
    await touchContext.close();
 
 
 
})