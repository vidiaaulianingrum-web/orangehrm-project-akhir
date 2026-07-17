import RecruitmentPage from "../../pages/RecruitmentPage";

describe("Recruitment Feature", () => {

    beforeEach(() => {

        cy.login();

        RecruitmentPage.openRecruitment();

        cy.url().should("include", "/recruitment");

    });

    // TC_REC_001 - Memastikan Menu Recruitment Berhasil Dibuka
    it("TC_REC_001 - Memastikan Menu Recruitment Berhasil Dibuka", () => {

        RecruitmentPage.verifyCandidateList();

    });

    // TC_REC_002 - Memastikan Pencarian Kandidat dengan Nama yang Valid
    it("TC_REC_002 - Memastikan Pencarian Kandidat dengan Nama yang Valid", () => {

        RecruitmentPage.inputCandidateName("Sena");

        RecruitmentPage.clickSearch();

        RecruitmentPage.verifyCandidateList();

    });

    // TC_REC_003 - Memastikan Pencarian Kandidat Tanpa Menggunakan Filter
    it("TC_REC_003 - Memastikan Pencarian Kandidat Tanpa Menggunakan Filter", () => {

        RecruitmentPage.clickSearch();

        RecruitmentPage.verifyCandidateList();

    });

    // TC_REC_004 - Memastikan Tombol Reset Mengembalikan Filter Pencarian
    it("TC_REC_004 - Memastikan Tombol Reset Mengembalikan Filter Pencarian", () => {

        RecruitmentPage.inputCandidateName("Sena");

        cy.intercept(
            "GET",
            "**/api/v2/recruitment/candidates*"
        ).as("reset");

        RecruitmentPage.clickReset();

        cy.wait(1000);

        RecruitmentPage.elements.candidateName().invoke("val").then((value) => {
            cy.log(value);
        });

    });

    // TC_REC_005 - Memastikan Pencarian Kandidat Berdasarkan Lowongan
    it("TC_REC_005 - Memastikan Pencarian Kandidat Berdasarkan Lowongan", () => {

        RecruitmentPage.clickVacancy();

        cy.contains("Junior Account Assistant").click();

        RecruitmentPage.clickSearch();

        RecruitmentPage.verifyCandidateList();

    });

    // TC_REC_006 - Memastikan Pencarian Kandidat Berdasarkan Status Lamaran
    it("TC_REC_006 - Memastikan Pencarian Kandidat Berdasarkan Status Lamaran", () => {

        RecruitmentPage.clickStatus();

        cy.contains("Application Initiated").click();

        RecruitmentPage.clickSearch();

        RecruitmentPage.verifyCandidateList();

    });

    // TC_REC_007 - Memastikan Halaman Tambah Kandidat Berhasil Dibuka
    it("TC_REC_007 - Memastikan Halaman Tambah Kandidat Berhasil Dibuka", () => {

        RecruitmentPage.clickAdd();

        cy.contains("Add Candidate").should("be.visible");

    });

    // TC_REC_008 - Memastikan Detail Informasi Kandidat Dapat Ditampilkan
    it("TC_REC_008 - Memastikan Detail Informasi Kandidat Dapat Ditampilkan", () => {

        cy.get(".oxd-table-body .oxd-table-card")
            .first()
            .find("button")
            .first()
            .click();

        cy.url().should("include", "/viewCandidate");

    });

});