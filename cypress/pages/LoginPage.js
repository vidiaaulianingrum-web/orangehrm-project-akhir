class LoginPage {

    username = 'input[name="username"]'
    password = 'input[name="password"]'
    loginButton = 'button[type="submit"]'

    visit() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }

    inputUsername(username) {
        cy.get(this.username).clear().type(username)
    }

    inputPassword(password) {
        cy.get(this.password).clear().type(password)
    }

    clickLogin() {
        cy.get(this.loginButton).click()
    }

    verifyDashboard() {
        cy.url().should('include', '/dashboard')
    }

    verifyInvalidCredential() {
        cy.get('.oxd-alert-content-text')
            .should('contain.text', 'Invalid credentials')
    }

    verifyRequired() {
        cy.contains('Required')
            .should('be.visible')
    }

}

export default new LoginPage()