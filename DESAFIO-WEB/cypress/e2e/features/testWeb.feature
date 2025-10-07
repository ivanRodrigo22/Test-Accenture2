Feature: Formulario Forms da demoqa

  Background: Navegar ate o site demoqa
    Given eu acesso o site demoqa

  Scenario: Validação completa do formulário
    And eu clico em Forms
    And eu clico em Practice Form
    When eu preencho todo o formulário com valores aleatórios
    And eu faço upload de um arquivo txt
    And eu clico no botão Submit
    Then valido se o pop-up de confirmação
    And eu fecho o pop-up de confirmação

  Scenario: Validação new windows
    And eu clico em Alerts, Frame & Windows
    And eu clico em Browser Windows
    When eu clico em new Windows
    And valido se a nova janela e a mensagem esta correta
    Then eu fecho a nova janela

  Scenario: Validação Elements
    And eu clico em Elements
    And eu clico em web Tables
    When eu adiciono um novo registro na tabela
    And eu edito o registro que foi adicionado
    And eu deleto o registro que foi adicionado
    When eu 12 registros na tabela de forma dinâmica
    Then excluo todos os 12 registros da tabela de forma dinâmica

  Scenario: Widgets
    And eu clico em Widgets
    And eu clico em Progress Bar
    When eu clico em Start e depois em Stop
    And valido se a barra de progresso parou em um valor igual ou menor que 25% 
    Then clico em Start e ao terminar valido se a barra de progresso chegou a 100%, reserto

  Scenario: Interactions
    And eu clico em Interactions  
    And eu clico em Sortable
    When eu arrasto o item 1 para a posição do item 4
    Then valido se o item 1 está na posição do item 4
    


    
