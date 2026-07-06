import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../pages/LoginPage";
import ProdutosPage from "../pages/ProdutosPage";
import CarrinhoPage from "../pages/CarrinhoPage";

import usuarios from "../fixtures/usuario.json";

Given("que o usuário acessa o site da loja virtual", () => {
  LoginPage.acessar();
});

Given("informa as credenciais válidas", () => {
  LoginPage.informarUsuario(usuarios.usuario);
  LoginPage.informarSenha(usuarios.senha);
});

Given("realiza o login com sucesso", () => {
  LoginPage.clicarLogin();
  LoginPage.validarLogin();
});

When("o usuário adiciona dois produtos distintos à sacola de compras", () => {
  ProdutosPage.adicionarBackpack();
  ProdutosPage.adicionarBikeLight();
});

Then("o sistema deve exibir o número 2 no ícone do carrinho no canto superior direito", () => {
  ProdutosPage.validarQuantidade("2");
});

Then("deve refletir corretamente a quantidade de itens atualmente adicionados", () => {
  CarrinhoPage.abrirCarrinho();
  CarrinhoPage.validarQuantidadeItens();
});