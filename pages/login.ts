import {Page} from '@playwright/test'
import {loginLocator} from '../locator/locator'


export class LoginPage {

    constructor(private page: Page){

    }
    async enterUsername(email:string, password:string) {
        await this.page.goto('https://automationexercise.com/')
      await this.page.getByRole('link', {name: ' Signup / Login'}).click()
        await this.page.fill(loginLocator.username, email)
        await this.page.fill(loginLocator.password, password)
        await this.page.click(loginLocator.submitBtn)
    }

}



