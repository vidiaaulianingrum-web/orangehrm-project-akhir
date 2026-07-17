import LoginPage from '../../pages/LoginPage'

describe('OrangeHRM Login - POM + Intercept', () => {

    beforeEach(function () {

        cy.fixture('loginData').as('data')

        LoginPage.visit()

        cy.url().should('include', '/auth/login')
        cy.get('input[name="username"]', { timeout: 10000 })
            .should('be.visible')

    })

    // TC_LOG_001 - Login dengan Username dan Password Valid
    it('TC_LOG_001 - Login dengan Username dan Password Valid', function () {

        cy.intercept('POST', '**/auth/validate').as('loginAPI')

        LoginPage.inputUsername(this.data.validUsername)
        LoginPage.inputPassword(this.data.validPassword)
        LoginPage.clickLogin()

        cy.wait('@loginAPI')

        LoginPage.verifyDashboard()

    })

    // TC_LOG_002 - Login dengan Username Salah
    it('TC_LOG_002 - Login dengan Username Salah', function () {

        cy.intercept('POST', '**/auth/validate').as('loginAPI')

        LoginPage.inputUsername(this.data.invalidUsername)
        LoginPage.inputPassword(this.data.validPassword)
        LoginPage.clickLogin()

        cy.wait('@loginAPI')

        LoginPage.verifyInvalidCredential()

    })

    // TC_LOG_003 - Login dengan Password Salah
    it('TC_LOG_003 - Login dengan Password Salah', function () {

        cy.intercept('POST', '**/auth/validate').as('loginAPI')

        LoginPage.inputUsername(this.data.validUsername)
        LoginPage.inputPassword(this.data.invalidPassword)
        LoginPage.clickLogin()

        cy.wait('@loginAPI')

        LoginPage.verifyInvalidCredential()

    })

    // TC_LOG_004 - Login dengan Username Kosong
    it('TC_LOG_004 - Login dengan Username Kosong', function () {

        LoginPage.inputPassword(this.data.validPassword)
        LoginPage.clickLogin()

        LoginPage.verifyRequired()

    })

    // TC_LOG_005 - Login dengan Password Kosong
    it('TC_LOG_005 - Login dengan Password Kosong', function () {

        LoginPage.inputUsername(this.data.validUsername)
        LoginPage.clickLogin()

        LoginPage.verifyRequired()

    })

    // TC_LOG_006 - Login dengan Username dan Password Kosong
    it('TC_LOG_006 - Login dengan Username dan Password Kosong', function () {

        LoginPage.clickLogin()

        LoginPage.verifyRequired()

    })

    // TC_LOG_007 - Login dengan Username Berisi Spasi
    it('TC_LOG_007 - Login dengan Username Berisi Spasi', function () {

        LoginPage.inputUsername(this.data.space)
        LoginPage.inputPassword(this.data.validPassword)
        LoginPage.clickLogin()

        LoginPage.verifyRequired()

    })

    // TC_LOG_008 - Login dengan Username dan Password Salah
    it('TC_LOG_008 - Login dengan Username dan Password Salah', function () {

        cy.intercept('POST', '**/auth/validate').as('loginAPI')

        LoginPage.inputUsername(this.data.invalidUsername)
        LoginPage.inputPassword(this.data.invalidPassword)
        LoginPage.clickLogin()

        cy.wait('@loginAPI')

        LoginPage.verifyInvalidCredential()

    })

})