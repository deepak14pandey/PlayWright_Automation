import {test , expect} from '@playwright/test';

test.describe("Automate the website" , ()=>{

    test("Go to the page and click on the Shop", async({browser}) => {
       const Context = await browser.newContext();
       const page = await Context.newPage();

        await  test.step("go to the URl", async ()=>{
        await page.goto('https://qaautomationlabs.com/');
        await expect(page).toHaveURL(`https://qaautomationlabs.com/`);   
        });

       await test.step('click on the Shop E2E Automation', async()=>{
         await page.locator('a', { hasText: 'Shop' }).first().click();
         await expect(page).toHaveURL('https://shop.qaautomationlabs.com/');
       })

       await test.step("For New User Clik on the register Here" , async ()=>{
          await page.getByTestId('register-link').click();
          await expect(page).toHaveURL('https://shop.qaautomationlabs.com/register.php');
       })

    })
    
})