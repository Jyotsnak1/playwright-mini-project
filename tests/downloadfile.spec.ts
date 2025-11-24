import {test,chromium} from '@playwright/test';
test('download file',async({page})=>{
   await page.goto("https://demo.automationtesting.in/FileDownload.html");
   await page.waitForTimeout(2000);
   await page.locator("textarea[id='textbox']").click();
   await page.waitForTimeout(2000);
   await page.locator("textarea[id='textbox']").pressSequentially("download file example testing in playwright");
   await page.waitForTimeout(10000);
   await page.locator("//button[@id='createTxt']").click();
   await page.waitForTimeout(2000);
   const download = await Promise.all([
      page.waitForEvent('download'),
      page.locator("a[id='link-to-download']").click()
   ])
const filename = download[0].suggestedFilename();
await download[0].saveAs(filename);
});