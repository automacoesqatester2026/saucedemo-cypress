class ProdutosPage {
  adicionarProduto(dataTest) {
    cy.get(`[data-test="${dataTest}"]`).click();
  }

  adicionarBackpack() {
    this.adicionarProduto("add-to-cart-sauce-labs-backpack");
  }

  adicionarBikeLight() {
    this.adicionarProduto("add-to-cart-sauce-labs-bike-light");
  }

  validarQuantidade(valor) {
    cy.get(".shopping_cart_badge").should("have.text", String(valor));
  }
}

export default new ProdutosPage();