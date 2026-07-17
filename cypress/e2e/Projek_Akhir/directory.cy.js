import LoginPage from "../../pages/LoginPage";
import DirectoryPage from "../../pages/DirectoryPage";

describe("Directory Feature", () => {

    beforeEach(() => {

        // Buka halaman login
        LoginPage.visit();

        // Tunggu halaman login muncul
        cy.get('input[name="username"]', { timeout: 15000 })
            .should("be.visible");

        // Login
        LoginPage.inputUsername("Admin");
        LoginPage.inputPassword("admin123");
        LoginPage.clickLogin();

        // Pastikan berhasil login
        LoginPage.verifyDashboard();

        // Intercept request Directory
        cy.intercept(
            "GET",
            "**/web/index.php/api/v2/directory/employees*"
        ).as("directory");

        // Masuk menu Directory
        DirectoryPage.clickDirectory();

        // Pastikan halaman Directory terbuka
        cy.url().should("include", "/directory");

        cy.wait("@directory");

    });

    // TC_DIR_001 - Memastikan Halaman Directory Berhasil Dibuka
    it("TC_DIR_001 - Memastikan Halaman Directory Berhasil Dibuka", () => {

        cy.contains("Directory").should("be.visible");

    });

    // TC_DIR_002 - Memastikan Pencarian Berdasarkan Nama Karyawan yang Terdaftar Berhasil
    it("TC_DIR_002 - Memastikan Pencarian Berdasarkan Nama Karyawan yang Terdaftar Berhasil", () => {

        DirectoryPage.search("Peter Mac Anderson");

        DirectoryPage.searchButton().click();

        cy.wait("@directory");

        DirectoryPage.employeeCard().should("exist");

    });

    // TC_DIR_003 - Memastikan Pencarian Berdasarkan Nama Karyawan yang Tidak Terdaftar
    it("TC_DIR_003 - Memastikan Pencarian Berdasarkan Nama Karyawan yang Tidak Terdaftar", () => {

        DirectoryPage.search("abcdef");

        DirectoryPage.searchButton().click();

        cy.wait(2000);

    });

    // TC_DIR_004 - Memastikan Tombol Reset Mengembalikan Filter Pencarian
    it("TC_DIR_004 - Memastikan Tombol Reset Mengembalikan Filter Pencarian", () => {

        DirectoryPage.search("Peter Mac Anderson");

        DirectoryPage.resetButton().click();

        cy.wait("@directory");

        DirectoryPage.employeeCard()
            .should("have.length.at.least", 1);

    });

    // TC_DIR_005 - Memastikan Pencarian Berdasarkan Jabatan Berhasil
    it("TC_DIR_005 - Memastikan Pencarian Berdasarkan Jabatan Berhasil", () => {

        DirectoryPage.jobTitle().click();

        cy.contains("Chief Financial Officer").click();

        DirectoryPage.searchButton().click();

        cy.wait("@directory");

        DirectoryPage.employeeCard().should("exist");

    });

    // TC_DIR_006 - Memastikan Pencarian Berdasarkan Lokasi Berhasil
    it("TC_DIR_006 - Memastikan Pencarian Berdasarkan Lokasi Berhasil", () => {

        DirectoryPage.location().click();

        cy.contains("New York Sales Office").click();

        DirectoryPage.searchButton().click();

        cy.wait("@directory");

        DirectoryPage.employeeCard().should("exist");

    });

    // TC_DIR_007 - Memastikan Pencarian Berdasarkan Kombinasi Kriteria Berhasil
    it("TC_DIR_007 - Memastikan Pencarian Berdasarkan Kombinasi Kriteria Berhasil", () => {

        DirectoryPage.search("Peter Mac Anderson");

        DirectoryPage.jobTitle().click();
        cy.contains("Chief Financial Officer").click();

        DirectoryPage.location().click();
        cy.contains("New York Sales Office").click();

        DirectoryPage.searchButton().click();

        cy.wait("@directory");

        DirectoryPage.employeeCard().should("exist");

    });

    // TC_DIR_008 - Memastikan Informasi Kartu Karyawan Ditampilkan dengan Benar
    it("TC_DIR_008 - Memastikan Informasi Kartu Karyawan Ditampilkan dengan Benar", () => {

        DirectoryPage.employeeCard()
            .first()
            .should("be.visible");

    });

});