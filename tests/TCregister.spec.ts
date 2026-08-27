import{test,expect} from '@playwright/test'
import { HomePage} from '../pageObjects/Homepage'
import { RegistrationPage } from '../pageObjects/RegistrationPage'

test('Registration', async({page})=>
{
    const homepage = new HomePage(page)
    await homepage.goTo()
    await homepage.clickOnRegisterLink()

    const registrationpage = new RegistrationPage(page)
    await registrationpage.registerUser('john','peter','delhi','saket','delhi','110011','123333',
        '454547','MK2619','MK12345')
    await registrationpage.clickOnRegisterbutton()

    await page.waitForTimeout(2000)
})
