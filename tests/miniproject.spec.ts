import {test,expect} from '@playwright/test';
import ExcelJS from 'exceljs';
test('outdoor toys search',async({page})=>{
    await page.goto("http://www.ebay.com");//navigate to web page
    await page.locator('a[class="gh-search-button__advanced-link"]').click();//clicking advanced button
    await page.waitForTimeout(1000);
    await page.locator('//label[text()="Enter keywords or item number"]').fill("outdoor toys");//fill the text in enter keywords text box
    await page.waitForTimeout(1000);
    await page.locator("select[id='s0-1-19-4[0]-7[1]-_in_kw']").selectOption("Any words, any order");//select the option in "keywords option" dropdown
    await page.waitForTimeout(1000);
    await page.locator("select[id='s0-1-19-4[0]-7[3]-_sacat']").selectOption("Toys & Hobbies");//selct the option in "in this category" dropdown
    await page.waitForTimeout(1000);
    await page.getByLabel("Title and description").click();//under "search including" column
    await page.waitForTimeout(1000);
    await page.getByLabel("New").click();//under "new" column
    await page.getByLabel("Free returns").click();
    await page.getByLabel("Returns accepted").click();//under "show results" column
    await page.waitForTimeout(1000);
    await page.getByLabel("Worldwide").click();//under "item location" column
    await page.click('(//button[@type="submit"])[3]');
    await page.waitForTimeout(1000);
    await page.waitForSelector('ul.srp-results');
    const links = page.locator("a")// for all links in page
    //const links = page.locator('ul.srp-results a')//for particular links 
    const size = await links.count()
    console.log(size)
    for (let i=0;i<size;i++){
        console.log((i+1),await links.nth(i).getAttribute('href'));
    }
//     const items = await page.locator('div[class="su-card-container__content"]').all();
//   const filteredResults: { name: string; link: string }[] = [];
//   for (const item of items) {
//     const titleElement = item.locator('span[class="su-styled-text primary default"]');
//     const linkElement = item.locator('a[class="su-link"]');
//     const title = await titleElement.textContent();
//     const link = await linkElement.getAttribute('href');
//     if (title && link && title.toLowerCase().includes('toys')) {
//       filteredResults.push({ name: title.trim(), link });
//     }
//   }
//   const workbook = new ExcelJS.Workbook();
//   const worksheet = workbook.addWorksheet('Filtered Toys');
//   worksheet.columns = [
//     { header: 'Item Name', key: 'name', width: 50 },
//     { header: 'Link', key: 'link', width: 80 },
//   ];
//   filteredResults.forEach(item => {
//     worksheet.addRow(item);
//   });
//   await workbook.xlsx.writeFile('Filtered_Toys.xlsx');
//     //ul[@class="srp-results srp-grid clearfix"]/li/div/div/div/a/div/span
//     // [class="su-styled-text primary default"]
//     await page.close();
})
