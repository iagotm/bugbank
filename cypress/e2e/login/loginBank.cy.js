describe('Login - BugBank', () => {
   it('Deve cadastrar um usuário', () => {
    cy.visit('https://bugbank.netlify.app/');

    cy.get('[type="button"]').eq(1).click();
    cy.get('input[name="email"]').eq(1).type('john@bugbank.com', {force: true});
    cy.get('[type="name"]').type('John', {force: true});
    cy.get('[type="password"]').eq(1).type('teste123', {force: true});
    cy.get('[type="password"]').eq(2).type('teste123', {force: true});
    cy.get('#toggleAddBalance').first().click({ force: true });
    cy.get('[type="submit"]').eq(1).click({ force: true });

    // Captura a mensagem que contém "foi criada com sucesso"
    cy.contains('foi criada com sucesso')
    .should('be.visible')
    .then(($el) => {
    const mensagem = $el.text();
    cy.log(mensagem);

    // Extrair número da conta
    const numeroConta = mensagem.match(/\d+/)[0];
    cy.log('Número da conta criada: ' + numeroConta);

    // Valida que a mensagem contém "foi criada com sucesso"
    expect(mensagem).to.contain('foi criada com sucesso');
  });
  // Fecha o Modal
  cy.get('#btnCloseModal').click();

  //Faz Login na Conta
  cy.get('[name="email"]').eq(0).type('john@bugbank.com');
  cy.get('[name="password"]').eq(0).type('teste123');
  cy.get('[type="submit"]').eq(0).click();

  // Após o login
  cy.contains('bem vindo ao BugBank :)').should('be.visible');
  // Logout
  cy.get('#btnExit').click();

});
});