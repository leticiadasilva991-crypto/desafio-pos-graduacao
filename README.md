
# 🤖 Desafio da aula de Programação para Automação de Testes 
#### Pós-graduação em Automação de Testes de Software 


### Pré-requisitos: 

Declare um vetor contendo informações sobre usuários de um site, contendo as propriedades: id, nome, email, senha e expirado (boleano, pode ser true ou false). Adicione ao menos um dos usuarios como expirado sendo true.

### Desafio:

Construa uma função de para realizar login. Quem usar a função deverá receber uma mensagem dizendo que o login foi realizado com sucesso caso exista um usuário com email e senha iguais aos informados. A função deve dizer que as credenciais expiraram caso expirado for true. A função também tem que dizer que as credenciais estão incorretas caso o email não exista ou a senha esteja incorreta para aquele email.

### Testes:
1) Login com sucesso
2) Credencial expirada
3) Usuario não encontrado 
4) Senha incorreta para o usuário encontrado.

### 👨‍💻 Instalações necessárias
- [Node](<https://nodejs.org/en/download/package-manager/>)
- [Visual Studio Code](<https://code.visualstudio.com/>)
- [Git](<https://git-scm.com/downloads>)
- [Mochawesome](<https://www.npmjs.com/package/mochawesome/>)

### ✅ Gerar o relatório
```
npx mocha --reporter mochawesome
```

### ▶️ Abrir no navegador
<h5>Para visualizar o relatório em html: </h5>

```
start mochawesome-report/mochawesome.html
```