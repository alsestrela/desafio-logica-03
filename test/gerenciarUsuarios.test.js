const { listarUsuarios } = require('../src/gerenciarUsuarios');
const { adicionarNovoUsuario } = require('../src/gerenciarUsuarios');

const { expect } = require('chai');

describe ('Testes das funções de Gestão de Usuários', function() {
    it ('Validar que posso adicionar um novo nome lista de usuarios ', function () {

        //1.Adiciona um novo usuario a lista de usuários
        adicionarNovoUsuario ({
            nome:'Valfredo',
            email:'valfredo@email.com',
            fone:'719999-9991' 
        });
        
        //2.Retorna lista de usuários na caixa lista de usuarios
        const listaDeUsuarios = listarUsuarios();

        //3.compara se o novo usuario está no fim da lista de usuários
            expect(listaDeUsuarios.at(-1)).to.eql({  
            nome:'Valfredo',
            email:'valfredo@email.com',
            fone:'719999-9991' 
        });
    });
    it ('Validar quais usuarios da lista tem o fone 719999-9999', function () {

        //1.Retorna lista de usuários na caixa lista de usuarios
        const listaDeUsuarios = listarUsuarios();

        //2. Pesquisa quais usuarios tem o fone 719999-9999  
        expect(listaDeUsuarios.find(usuarios => usuarios.fone === '719999-9999'))
    });
});