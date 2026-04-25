const titulos: string[] = [];
const autores: string[] = [];
const anos: number[] = [];
const paginas: number[] = [];
const lido: boolean[] = [];
const avaliacoes: number[] = [];

titulos.push(
  'O Hobbit',
  'Clean Code',
  '1984',
  'Dom Casmurro',
  'O Nome do Vento',
);
autores.push(
  'J.R.R. Tolkien',
  'Robert C. Martin',
  'George Orwell',
  'Machado de Assis',
  'Patrick Rothfuss',
);
anos.push(1937, 2008, 1949, 1899, 2007);
paginas.push(310, 464, 328, 256, 662);
lido.push(true, true, false, true, false);
avaliacoes.push(5, 4, 0, 5, 0);

function exibirBiblioteca(): void {
    titulos.forEach((titulos:string)=>{console.log(titulos)})
    autores.forEach((autores:string)=>{console.log(autores)})
    anos.forEach((anos:number)=>{console.log(anos)})
    paginas.forEach((paginas:number)=>{console.log(paginas)})
    lido.forEach((lido:boolean)=>{console.log(lido)})
    avaliacoes.forEach((avaliacoes:number)=>{console.log(avaliacoes)})
}

function adicionarLivro(titulo: string, autor: string, ano: number, pagina: number): void {
    // Validação de entradas
    if (ano <= 0 || pagina <= 0) {
        console.log(`Erro ao adicionar "${titulo}": Ano e páginas devem ser maiores que zero.`);
        return;
    }

    titulos.push(titulo);
    autores.push(autor);
    anos.push(ano);
    paginas.push(pagina);
    lido.push(false);
    avaliacoes.push(0);
    console.log(`Sucesso: "${titulo}" adicionado.`);
}

function removerLivro(indice: number): void {
    if (indice >= 0 && indice < titulos.length) {
        const removido = titulos.splice(indice, 1);
        autores.splice(indice, 1);
        anos.splice(indice, 1);
        paginas.splice(indice, 1);
        lido.splice(indice, 1);
        avaliacoes.splice(indice, 1);
        console.log(`Sucesso: Livro "${removido}" removido.`);
    } else {
        console.log("Erro: Índice de remoção inválido.");
    }
}

// --- TESTES FINAIS ---

console.log("1. Exibição Inicial:");
exibirBiblioteca();

console.log("\n2. Adicionando 2 livros:");
adicionarLivro("O Silmarillion", "J.R.R. Tolkien", 1977, 432);
adicionarLivro("1984", "George Orwel", 1949, 328);

console.log("\n3. Removendo 1 livro (índice 2 - 'A Fundacao'):");
removerLivro(2);

console.log("\n4. Exibição Final:");
exibirBiblioteca();

// Teste de validação (deve falhar)
console.log("\n5. Teste de Validação (Erro):");
adicionarLivro("Livro Inválido", "Autor X", -5, 0);
