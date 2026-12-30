import {test,expect} from '@playwright/test'
import {BASE_URL} from '../util/URL'

test('remove products',async({page})=>{

await page.goto(BASE_URL)
await expect(page).toHaveURL(BASE_URL)
await page.getByRole('link', {name: ' Products'}).click()
await page.locator('a[href="/product_details/1"]').click()
await page.getByRole('button', {name: 'Add to Cart'}).click()
await expect(page.getByRole('button', {name:'Continue Shopping'})).toBeVisible()
await page.getByRole('button', {name: 'Continue Shopping'}).click();
await page.locator('a[href="/view_cart"]').click()

})