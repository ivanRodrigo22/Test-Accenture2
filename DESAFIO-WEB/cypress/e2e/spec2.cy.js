/// <reference types="cypress" />

import commands from '../support/commands'

describe('testeWeb', () => {
  it('Forms', () => {
    cy.clearCookies();
    cy.visit("/");

    cy.forms();
    cy.practiceforms();
    cy.formulario1();
    cy.arquivoText();
    cy.endereco();
    cy.customSubmit();
    cy.validar();
    cy.fecharModal();
  });

  it('Alerts, Frame & Windows', () => {
    cy.clearCookies();
    cy.visit("/");

    cy.Alerts();
    cy.browserWindow();
    cy.newWindow();
    cy.newWindowValidar();
    cy.validarNewWindow();
    cy.fecharNewWindow();
  });

  it('Elements', () => {
    cy.clearCookies();
    cy.visit("/");

    cy.elements();
    cy.webTables();
    cy.criarRegistro();
    cy.editarRegistro();
    cy.deletarRegistro();
    cy.criarRegistros12();
    cy.deletarRegistros12();
  });
  it('Widgets', () => {
    cy.clearCookies();
    cy.visit("/");

    cy.Widgets();
    cy.ProgressBar();
    cy.ProgressBarValidar25();
    cy.ProgressBarValidar100();

  });
  it('Interactions', () => {
    cy.clearCookies();
    cy.visit("/");

    cy.interactions();
    cy.sortable();

  });


});


