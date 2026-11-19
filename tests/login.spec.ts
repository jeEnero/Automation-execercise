import {test, expect} from '@playwright/test'
import {USERNAME,PASSWORD} from '../util/URL'
import {LoginPage} from '../pages/login'


test('Login - Happy path', async({page})=>{
   const loginpage = new LoginPage(page)

    await page.goto('https://automationexercise.com/')
    await page.getByRole('link', {name: ' Signup / Login'}).click()
    await loginpage.enterUsername(USERNAME,PASSWORD)

})               

