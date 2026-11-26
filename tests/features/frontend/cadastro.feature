#language: pt

@ui @cadastro
Funcionalidade: Cadastro de novo usuario na Plataforma de Teste

    Cenario: Cadastro de novo usuario com sucesso
        Dado que acesso a Plataforma Testa aí QA
        E acesso o formulário de cadastro de novo usuário
        Quando preencho os campos obrigatórios do formulário
        E confirmo a criacão do usuário
        Entao vejo a página de boas vindas