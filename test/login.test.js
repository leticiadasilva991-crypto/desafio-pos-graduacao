import { acessarLogin } from '../src/login.js';
import assert from 'node:assert';

describe('Desafio efetuar login', function () {
  it('Validar que o usuário fez o login com sucesso', function () {
    //Arrange
    const email = 'maylacristina@pgats3.com.br';
    const senha = '123456';

    //Act
    const loginComSucesso = acessarLogin(email, senha);

    //Assert
    assert.equal(loginComSucesso, 'Login efetuado com sucesso');
  });

  it('Validar que a credencial do usuário está expirada', function () {
    //Arrange
    const email = 'duda_maria@pgats3.com.br';
    const senha = 'acessoExpirado123';

    //Act
    const retornoCredenciais = acessarLogin(email, senha);

    //Assert
    assert.equal(
      retornoCredenciais,
      'Seu email e senha estão corretos, mas o seu acesso está expirado.',
    );
  });

  it('Validar que o email não existe', function () {
    //Arrange
    const email = 'naoexiste@email.com';
    const senha = 123456;

    //Act
    const resultado = acessarLogin(email, senha);

    //Assert
    assert.equal(resultado, 'Credenciais incorretas');
  });

  it('Validar que a senha está incorreta para o usuário encontrado', function () {
    //Arrange
    const email = 'maylacristina@pgats3.com.br';
    const senha = 111111;

    //Act
    const resultado = acessarLogin(email, senha);

    //Assert
    assert.equal(resultado, 'Sua senha está incorreta para o seu e-mail');
  });
});
