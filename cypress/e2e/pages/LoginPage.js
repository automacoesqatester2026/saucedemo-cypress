import elementos from "../elements/LoginElements";

class LoginPage {
  acessar() {
    cy.clearCookies();
    cy.visit("/");
  }

  informarUsuario(usuario) {
    cy.get(elementos.campoUsuario()).clear().type(usuario);
  }

  informarSenha(senha) {
    cy.get(elementos.campoSenha()).clear().type(senha);
  }

  clicarLogin() {
    cy.get(elementos.botaoLogin()).click();
  }

  validarLogin() {
    cy.location("pathname", { timeout: 10000 }).should("eq", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  }
}

export default new LoginPage();