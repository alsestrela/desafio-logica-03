const usuarios = [
  {
    nome:'Antonia',
    email:'matheus@email.com',
    fone:'719999-9992'
  },
  {
    nome:'Luzia',
    email:'lucas@email.com',
    fone:'719999-9999'
  },
  {
    nome:'Carina',
    email:'marcos@email.com',
    fone:'719999-9999'
  },
  {
    nome:'Bruna',
    Email:'joao@email.com',
    fone:'719999-9993'
  }
];

function listarUsuarios() {
    return usuarios
}

function adicionarNovoUsuario (usuario) {
    usuarios.push(usuario)
}

module.exports = {
    listarUsuarios,
    adicionarNovoUsuario
}