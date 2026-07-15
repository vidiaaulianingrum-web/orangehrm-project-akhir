class DashboardPage {

    profileMenu = '.oxd-userdropdown-tab'

    logoutMenu = ':nth-child(4) > .oxd-userdropdown-link'

    openProfile() {
        cy.get(this.profileMenu).click()
    }

    logout() {
        this.openProfile()
        cy.contains('Logout').click()
    }

}
export default new DashboardPage()