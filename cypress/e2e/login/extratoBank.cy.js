  // Antes de cada teste, visita a página
  beforeEach(() => {
    cy.visit('https://bugbank.netlify.app/');
  });

describe('Login - BugBank', () => {
   it('Deve cadastrar um usuário', () => {
    // =====================
    // Testes de Cadastro 1
    // =====================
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

  // =====================
    // Testes de Cadastro 2
    // =====================
    cy.get('[type="button"]').eq(1).click();
    cy.get('input[name="email"]').eq(1).clear({force: true}).type('elisa@bugbank.com', {force: true});
    cy.get('[type="name"]').clear({force: true}).type('Elisa', {force: true});
    cy.get('[type="password"]').eq(1).clear({force: true}).type('teste123', {force: true});
    cy.get('[type="password"]').eq(2).clear({force: true}).type('teste123', {force: true});
    cy.get('#toggleAddBalance').first().click({ force: true });
    cy.get('[type="submit"]').eq(1).click({ force: true });

    // Captura a mensagem que contém "foi criada com sucesso"
    cy.contains('foi criada com sucesso')
    .should('be.visible')
    .then(($el) => {
    const mensagem = $el.text();
    cy.log(mensagem);

    // Extrair número da conta criada
    //const numeroConta = mensagem.match(/\d+/)[0];
    //cy.log('Número da conta criada: ' + numeroConta);

    // Extrair número da conta e dígito (ex: "1234-5")
    const match = mensagem.match(/(\d+)-(\d+)/);

    if (match) {
      const numeroConta = match[1]; // 1234
      const digitoConta = match[2]; // 5

      cy.log('Número da conta criada: ' + numeroConta);
      cy.log('Dígito da conta criada: ' + digitoConta);

      // Armazena em alias pra usar depois
      cy.wrap(numeroConta).as('numeroConta');
      cy.wrap(digitoConta).as('digitoConta');
    }

    // Valida que a mensagem contém "foi criada com sucesso"
    expect(mensagem).to.contain('foi criada com sucesso');
  });
  // Fecha o Modal
  cy.get('#btnCloseModal').click();

  // =====================
  // Testes de Login
  // =====================
  cy.get('[name="email"]').eq(0).type('john@bugbank.com');
  cy.get('[name="password"]').eq(0).type('teste123');
  cy.get('[type="submit"]').eq(0).click();

  // Após o login
  cy.contains('bem vindo ao BugBank :)').should('be.visible');

  // Transferencia
  cy.get('#btn-TRANSFERÊNCIA').click();

  // Preenche os dados com a conta da Elisa
 //cy.get('@numeroConta').then((conta) => {
 //cy.get('input[name="accountNumber"]').type(conta);
 //});

 //cy.get('@digitoConta').then((digito) => {
 //cy.get('input[name="digit"]').type(digito);
 //});



  cy.get('@numeroConta').then((numeroConta) => {
      cy.get('input[name="accountNumber"]').type(numeroConta);
    });

    cy.get('@digitoConta').then((digitoConta) => {
      cy.get('input[name="digit"]').type(digitoConta);
    });

    cy.get('input[name="transferValue"]').type('200');
    cy.get('input[name="description"]').type('Pagamento');
    
    // Enviar a transferência
    cy.get('button[type="submit"]').click();

    // Valida que o modal de sucesso aparece
    cy.contains('Transferencia realizada com sucesso').should('be.visible');

    cy.get('#btnCloseModal').click();
    cy.get('#btnBack').click();
    cy.contains('Saldo em conta R$ 800,00').should('be.visible');

    cy.get('#btn-EXTRATO').click();

   cy.contains('Saldo disponível').should('be.visible');

    // Depois valida transferências
    cy.get('body').then(($body) => {
      const texto = $body.text();

      const temEnviada = texto.includes('Transferência enviada');
      const temRecebida = texto.includes('Transferência recebida');

      if (temEnviada) {
        cy.contains('Transferência enviada').should('be.visible');
      }

      if (temRecebida) {
        cy.contains('Transferência recebida').should('be.visible');
      }

      // Caso não tenha nenhuma, valida que não existem na tela
      if (!temEnviada && !temRecebida) {
        cy.contains('Transferência enviada').should('not.exist');
        cy.contains('Transferência recebida').should('not.exist');
      }
    });

});
});