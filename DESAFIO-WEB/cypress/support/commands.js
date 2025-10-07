// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
Cypress.Commands.add("forms", (menu) => {
    const forms = cy.get(':nth-child(2) > :nth-child(1) > .avatar').click();
    forms;
})
Cypress.Commands.add("practiceforms", (submenu) => {
    const practiceForms = cy.get(':nth-child(2) > .element-list > .menu-list > #item-0 > .text')
        .should('have.text', 'Practice Form').click({ force: true });
    practiceForms;
})
Cypress.Commands.add("formulario1", (preencher) => {
    cy.get('#firstName').type('Regiane', { force: true });
    cy.get('#lastName').type('Santos', { force: true });
    cy.get('#userEmail').type('regi@mail.com', { force: true });
    cy.get('#genterWrapper > .col-md-9 > :nth-child(1) > .custom-control-label').click({ force: true });

    cy.get('#genterWrapper > .col-md-9 > :nth-child(1)').click({ force: true });
    cy.get('#userNumber').type('11999999999', { force: true });

    cy.get('#dateOfBirthInput').click({ force: true });
    cy.get('.react-datepicker__month-select').select('8', { force: true });
    cy.get('.react-datepicker__year-select').select('1977', { force: true });
    cy.get('.react-datepicker__day--018').click({ force: true });


    cy.get('#subjectsInput').type('Maths{enter}', { force: true });
    cy.get('#hobbiesWrapper > .col-md-9 > :nth-child(1) > .custom-control-label').click({ force: true });
    cy.get('#hobbiesWrapper > .col-md-9 > :nth-child(3) > .custom-control-label').click({ force: true });
})

Cypress.Commands.add("arquivoText", (arquivo) => {
    cy.get('#uploadPicture').attachFile('testWeb.txt', { force: true });
})

Cypress.Commands.add("endereco", (endereco) => {

    cy.get('#currentAddress').type('Rua das Flores, 123', { force: true });
    cy.get('#state > .css-yk16xz-control > .css-1wy0on6 > .css-tlfecz-indicatorContainer').click({ force: true });
    cy.get('#react-select-3-option-0').click({ force: true });
    cy.get('#city > .css-yk16xz-control > .css-1wy0on6 > .css-tlfecz-indicatorContainer').click({ force: true });
    cy.get('#react-select-4-option-0').click({ force: true });
})

Cypress.Commands.add("customSubmit", (confirmar) => {

    cy.get('#submit').click({ force: true });
})
Cypress.Commands.add("validar", (validar) => {

    cy.get('#example-modal-sizes-title-lg').should('have.text', 'Thanks for submitting the form');
    cy.get('.table-responsive > table > tbody > :nth-child(1) > :nth-child(2)').should('have.text', 'Regiane Santos');
})
Cypress.Commands.add("fecharModal", (fechar) => {
    cy.get('#closeLargeModal').click({ force: true });
})
Cypress.Commands.add("Alerts", () => {

    cy.get(':nth-child(3) > :nth-child(1) > .avatar').click();
})

Cypress.Commands.add("browserWindow", () => {

    cy.get(':nth-child(3) > .element-list > .menu-list > #item-0 > .text').should('have.text', 'Browser Windows').click({ force: true });
})
Cypress.Commands.add("newWindow", () => {
    cy.get('#windowButton').click({ force: true });
})
Cypress.Commands.add("newWindowValidar", () => {
    cy.visit('https://demoqa.com/sample')
})
Cypress.Commands.add("validarNewWindow", () => {
    cy.get('#sampleHeading').should('have.text', 'This is a sample page');
})
Cypress.Commands.add("fecharNewWindow", () => {
    cy.go('back');
    cy.visit("/");
})

Cypress.Commands.add("elements", () => {
    cy.get(':nth-child(1) > :nth-child(1) > .avatar').click();
})
Cypress.Commands.add("webTables", () => {
    cy.get(':nth-child(1) > .element-list > .menu-list > #item-3').should('have.text', 'Web Tables').click({ force: true });
    cy.get('#addNewRecordButton').click({ force: true });
})
Cypress.Commands.add("criarRegistro", () => {
    cy.get('#firstName').type('Regiane', { force: true });
    cy.get('#lastName').type('Santos', { force: true });
    cy.get('#userEmail').type('regi@mail.com');
    cy.get('#age').type('45', { force: true });
    cy.get('#salary').type('5000', { force: true });
    cy.get('#department').type('Financeiro', { force: true });
    cy.get('#submit').click({ force: true });
})
Cypress.Commands.add("editarRegistro", () => {
    cy.get('#edit-record-4 > svg > path').click({ force: true });
    cy.get('#lastName').clear().type('Silva dos Santos', { force: true });
    cy.get('#userEmail').clear().type('regi@mail.com.br');
    cy.get('#submit').click({ force: true });
})
Cypress.Commands.add("deletarRegistro", () => {
    cy.get('#delete-record-4 > svg > path').click({ force: true });
})
Cypress.Commands.add("criarRegistros12", () => {
    for (let i = 0; i < 12; i++) {
        cy.get('#addNewRecordButton').click({ force: true });
        cy.get('#firstName').type('Regiane', { force: true });
        cy.get('#lastName').type('Santos', { force: true });
        cy.get('#userEmail').clear().type(`regi@mail.com.br`, { force: true });
        cy.get('#age').type('45', { force: true });
        cy.get('#salary').type('5000', { force: true });
        cy.get('#department').type('Financeiro', { force: true });
        cy.get('#submit').click({ force: true });
        cy.wait(500);
    }
})
Cypress.Commands.add("deletarRegistros12", () => {
    cy.get('#delete-record-4 > svg > path').click({ force: true });
    cy.get('#delete-record-5 > svg > path').click({ force: true });
    cy.get('#delete-record-6 > svg > path').click({ force: true });
    cy.get('#delete-record-7 > svg > path').click({ force: true });
    cy.get('#delete-record-8 > svg > path').click({ force: true });
    cy.get('#delete-record-9 > svg > path').click({ force: true });
    cy.get('#delete-record-10 > svg > path').click({ force: true });
    cy.get('#delete-record-11 > svg > path').click({ force: true });
    cy.get('#delete-record-12 > svg > path').click({ force: true });
    cy.get('#delete-record-13 > svg > path').click({ force: true });
    cy.get('#delete-record-14 > svg > path').click({ force: true });
    cy.get('#delete-record-15 > svg > path').click({ force: true });
})
Cypress.Commands.add("Widgets", () => {
    cy.get(':nth-child(4) > :nth-child(1) > .avatar').click();
})   
Cypress.Commands.add("ProgressBar", () => {
    cy.get(':nth-child(4) > .element-list > .menu-list > #item-4 > .text').click({ force: true });
    cy.wait(2000);
})
Cypress.Commands.add("ProgressBarValidar25", () => {
    // start pausa antes dos 25%
    cy.get('#startStopButton').click({ force: true });
    cy.get('#progressBar').should('contain', '20%')
    cy.get('#startStopButton').click({ force: true });
    cy.contains('#progressBar', '20%').should('be.visible');
})
Cypress.Commands.add("ProgressBarValidar100", () => {
    // start depois dos 100%
    cy.get('#startStopButton').click({ force: true });
    cy.wait(5000);
    cy.get('#progressBar').should('contain', '100%')
    cy.get('#resetButton').click({ force: true });
})
Cypress.Commands.add("interactions", () => {

     cy.get(':nth-child(5) > :nth-child(1) > .avatar').click();
})
Cypress.Commands.add("sortable", () => {

    cy.get(':nth-child(5) > .element-list > .menu-list > #item-0 > .text').click({ force: true });

})

// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })