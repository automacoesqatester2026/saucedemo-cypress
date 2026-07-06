class CarrinhoPage {
  abrirCarrinho() {
    cy.get(".shopping_cart_link").should("be.visible").click();
  }

  validarQuantidadeItens() {
    cy.get(".cart_item").should("have.length", 2);
  }
}

export default new CarrinhoPage();