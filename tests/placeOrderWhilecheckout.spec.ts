import {test,expect} from '@playwright/test'
import {BASE_URL} from '../util/URL'




test('Place Order While Checkout', async({page})=>{

 await page.goto(BASE_URL)
 await expect(page).toHaveURL(BASE_URL)
 await page.getByRole('link', {name: ' Products'}).click();
 await expect(page.getByText('Category')).toBeVisible();
})