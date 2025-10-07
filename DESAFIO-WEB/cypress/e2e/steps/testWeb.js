import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("eu acesso o site demoqa", () => {
    cy.clearCookies();
    cy.visit("/");
});
//validação forms
And("eu clico em Forms", () => {
    cy.forms();
});

And("eu clico em Practice Form", () => {
    cy.practiceforms();
});

When("eu preencho todo o formulário com valores aleatórios", () => {
    cy.formulario1();
});
And("eu faço upload de um arquivo txt", () => {
    cy.arquivoText();
    cy.endereco();
});
And('eu clico no botão Submit', () => {
    cy.customSubmit();
});
Then('valido se o pop-up de confirmação', () => {
    cy.validar();
});
And('eu fecho o pop-up de confirmação', () => {
    cy.fecharModal();
});
//validação new window
And("eu clico em Alerts, Frame & Windows", () => {
    cy.Alerts();
});
And("eu clico em Browser Windows", () => {
    cy.browserWindow();
});     
When("eu clico em new Windows", () => {
    cy.newWindow();
});
And("valido se a nova janela e a mensagem esta correta", () => {
    cy.newWindowValidar();
    cy.validarNewWindow();
}); 
Then("eu fecho a nova janela", () => {
    cy.fecharNewWindow();
});
//validação elements
And("eu clico em Elements", () => {
    cy.elements();
});
And("eu clico em web Tables", () => {
    cy.webTables();
});     
When("eu adiciono um novo registro na tabela", () => {
    cy.criarRegistro();
});
And("eu edito o registro que foi adicionado", () => {
    cy.editarRegistro();
});
And("eu deleto o registro que foi adicionado", () => {
    cy.deletarRegistro();
});
When("eu 12 registros na tabela de forma dinâmica", () => {
    cy.criarRegistros12();
});
Then("excluo todos os 12 registros da tabela de forma dinâmica", () => {
    cy.deletarRegistros12();
});
//validação widgets
And("eu clico em Widgets", () => {
    cy.Widgets();
});
And("eu clico em Progress Bar", () => {
    cy.ProgressBar();
});     
When("eu clico em Start e depois em Stop", () => {

}); 
And("valido se a barra de progresso parou em um valor igual ou menor que 25%", () => {
    cy.ProgressBarValidar25();
});
Then("clico em Start e ao terminar valido se a barra de progresso chegou a 100%, reserto", () => {
    cy.ProgressBarValidar100();
});
//validação interactions
And("eu clico em Interactions", () => {
    cy.interactions();
});
And("eu clico em Sortable", () => {
    cy.sortable();
});
When("eu arrasto o item 1 para a posição do item 4", () => {
    
});
Then("valido se o item 1 está na posição do item 4", () => {
    
});
