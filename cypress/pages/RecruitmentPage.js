class RecruitmentPage {

    elements = {

        menuRecruitment: () => cy.contains('Recruitment'),

        candidateName: () => cy.get('input[placeholder="Type for hints..."]').eq(0),

        vacancy: () => cy.get('.oxd-select-text').eq(0),

        hiringManager: () => cy.get('input[placeholder="Type for hints..."]').eq(1),

        status: () => cy.get('.oxd-select-text').eq(1),

        searchButton: () => cy.contains('button', 'Search'),

        resetButton: () => cy.contains('button', 'Reset'),

        candidateList: () => cy.get('.oxd-table-body'),

        addButton: () => cy.contains('button', 'Add'),

    }

    openRecruitment() {
        this.elements.menuRecruitment().click()
    }

    inputCandidateName(name) {
        this.elements.candidateName().clear().type(name)
    }

    inputHiringManager(manager) {
        this.elements.hiringManager().clear().type(manager)
    }

    clickVacancy() {
        this.elements.vacancy().click()
    }

    clickStatus() {
        this.elements.status().click()
    }

    clickSearch() {
        this.elements.searchButton().click()
    }

    clickReset() {
        this.elements.resetButton().click()
    }

    verifyCandidateList() {
        this.elements.candidateList().should('be.visible')
    }

    clickAdd() {
    this.elements.addButton().click()
    }  
    
    verifyCandidateNameEmpty() {
    this.elements.candidateName().should("have.value", "");
}
}

export default new RecruitmentPage()