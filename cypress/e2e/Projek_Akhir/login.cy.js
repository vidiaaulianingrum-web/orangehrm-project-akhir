import LoginPage from '../../pages/LoginPage'

describe('OrangeHRM Login - POM + Intercept', () => {

    beforeEach(function () {

        cy.fixture('loginData').as('data')

        LoginPage.visit()

        // Tunggu halaman login benar-benar tampil
        cy.url().should('include', '/auth/login')
        cy.get('input[name="username"]', { timeout: 10000 })
            .should('be.visible')

    })

    // ==========================================
    // TC01 - Login Valid
    // ==========================================
    it('TC01 - Login Valid', function () {

        cy.intercept('POST', '**/auth/validate').as('loginAPI')

        LoginPage.inputUsername(this.data.validUsername)
        LoginPage.inputPassword(this.data.validPassword)
        LoginPage.clickLogin()

        cy.wait('@loginAPI')

        LoginPage.verifyDashboard()

    })

    // ==========================================
    // TC02 - Username Salah
    // ==========================================
    it('TC02 - Login Username Salah', function () {

        cy.intercept('POST', '**/auth/validate').as('loginAPI')

        LoginPage.inputUsername(this.data.invalidUsername)
        LoginPage.inputPassword(this.data.validPassword)
        LoginPage.clickLogin()

        cy.wait('@loginAPI')

        cy.get('.oxd-alert-content-text', { timeout: 10000 })
            .should('contain', 'Invalid credentials')

    })

    // ==========================================
    // TC03 - Password Salah
    // ==========================================
    it('TC03 - Login Password Salah', function () {

        cy.intercept('POST', '**/auth/validate').as('loginAPI')

        LoginPage.inputUsername(this.data.validUsername)
        LoginPage.inputPassword(this.data.invalidPassword)
        LoginPage.clickLogin()

        cy.wait('@loginAPI')

        cy.get('.oxd-alert-content-text', { timeout: 10000 })
            .should('contain', 'Invalid credentials')

    })

    // ==========================================
    // TC04 - Username Kosong
    // ==========================================
    it('TC04 - Username Kosong', function () {

        LoginPage.inputPassword(this.data.validPassword)
        LoginPage.clickLogin()

        cy.contains('Required', { timeout: 10000 })
            .should('be.visible')

    })

    // ==========================================
    // TC05 - Password Kosong
    // ==========================================
    it('TC05 - Password Kosong', function () {

    LoginPage.inputUsername(this.data.validUsername)

    LoginPage.clickLogin()

    cy.contains('Required', { timeout: 10000 })
        .should('be.visible')

    })

    // ==========================================
    // TC06 - Username dan Password Kosong
    // ==========================================
    it('TC06 - Username dan Password Kosong', function () {

    LoginPage.clickLogin()

    cy.contains('Required', { timeout: 10000 })
        .should('be.visible')

    })

    // ==========================================
    // TC07 - Username Berisi Spasi
    // ==========================================
    it('TC07 - Username Berisi Spasi', function () {

    LoginPage.inputUsername(this.data.space)
    LoginPage.inputPassword(this.data.validPassword)

    LoginPage.clickLogin()

    cy.contains('Required', { timeout: 10000 })
        .should('be.visible')

    })

    // ==========================================
    // TC08 - Login Username dan Password Salah
    // ==========================================
    it('TC08 - Login Username dan Password Salah', function () {

    cy.intercept('POST', '**/auth/validate').as('loginAPI')

    LoginPage.inputUsername(this.data.invalidUsername)
    LoginPage.inputPassword(this.data.invalidPassword)

    LoginPage.clickLogin()

    cy.wait('@loginAPI')

    cy.get('.oxd-alert-content-text', { timeout: 10000 })
        .should('contain.text', 'Invalid credentials')

    })

})