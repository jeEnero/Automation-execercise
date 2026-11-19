import {test, expect} from '@playwright/test'
import {BASE_URL} from '../util/URL'



test('Verify Product quantity in Cart', async({page}) =>{
    await page.goto(BASE_URL)
    await page.goto(`${BASE_URL}/product_details/1`)

    await page.locator('#quantity').fill('8')
    await page.getByRole('button', {name: 'Add to cart'}).click()

    await page.getByRole('link', {name: 'View Cart'}).click()

    await expect(
        page.locator('tr[id="product-1"]').locator('.cart_quantity button')
    ).toHaveText('8')
})