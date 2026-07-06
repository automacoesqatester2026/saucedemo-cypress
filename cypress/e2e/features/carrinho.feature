#language: pt

Funcionalidade: Carrinho de compras

Cenário: Adicionar dois produtos ao carrinho

Dado que o usuário acessa o site da loja virtual
E informa as credenciais válidas
E realiza o login com sucesso
Quando o usuário adiciona dois produtos distintos à sacola de compras
Então o sistema deve exibir o número 2 no ícone do carrinho no canto superior direito
E deve refletir corretamente a quantidade de itens atualmente adicionados