class DirectoryPage {

    menuDirectory() {
        return cy.contains("Directory");
    }

    employeeName() {
        return cy.get('input[placeholder="Type for hints..."]').first();
    }

    jobTitle() {
        return cy.get(".oxd-select-text").eq(0);
    }

    location() {
        return cy.get(".oxd-select-text").eq(1);
    }

    searchButton() {
        return cy.contains("button", "Search");
    }

    resetButton() {
        return cy.contains("button", "Reset");
    }

    employeeCard() {
        return cy.get(".orangehrm-directory-card");
    }

    clickDirectory() {
        this.menuDirectory().click();
    }

    search(name) {
        this.employeeName().clear().type(name);
    }
}

export default new DirectoryPage();