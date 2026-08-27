import{Page,Locator} from '@playwright/test'
export class HomePage
{
    private page:Page
    private registerLink:Locator


    constructor(page:Page)
    {
        this.page=page
        this.registerLink=page.locator("//a[normalize-space()='Register']")
    }

    async goTo()
    {
        await this.page.goto('https://parabank.parasoft.com/parabank/openaccount.htm')
    }

    async clickOnRegisterLink()
    {
        await this.registerLink.click()
    }
    

}