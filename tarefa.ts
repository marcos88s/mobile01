interface Usuario {
    nome: string;
    email: string;
    idade: number;
    status: boolean;
}

let listaDeUsuarios: Usuario[] = [];

function cadastrarUsuario(usuario: Usuario): void {
    listaDeUsuarios.push(usuario);
}

function listarUsuarios(): void {
    console.log("\nLISTA DE USUÁRIOS:");
    listaDeUsuarios.forEach((usuario, index) => {
        console.log(`Usuário ${index + 1}:`);
        console.log(`Nome: ${usuario.nome}`);
        console.log(`Email: ${usuario.email}`);
        console.log(`Idade: ${usuario.idade}`);
        console.log(`Status: ${usuario.status ? "Ativo" : "Inativo"}`);
    });
}

cadastrarUsuario({ nome: "Lionel Messi", email: "messi.goat10@gmail.com", idade: 38, status: true });

cadastrarUsuario({ nome: "Cleonice Almeida", email: "cleo.meida@hotmail.com", idade: 88, status: false });

cadastrarUsuario({ nome: "Elon Musk", email: "emusk@tesla.com", idade: 54, status: true });

listarUsuarios();
