const usuarios = [
  {
    id: 1,
    nome: 'Mayla',
    email: 'maylacristina@pgats3.com.br',
    senha: '123456',
    expirado: false,
  },
  {
    id: 2,
    nome: 'Maria Eduarda',
    email: 'duda_maria@pgats3.com.br',
    senha: 'acessoExpirado123',
    expirado: true,
  },
];


export function acessarLogin(email, senha) {
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].email === email) {
      if (usuarios[i].senha !== senha) {
        return 'Sua senha está incorreta para o seu e-mail';
      }
      if (usuarios[i].senha === senha) {
        if (usuarios[i].expirado === true) {
          return 'Seu email e senha estão corretos, mas o seu acesso está expirado.';
        }
        return 'Login efetuado com sucesso';
      }
    }
  }
  return 'Credenciais incorretas';
}

