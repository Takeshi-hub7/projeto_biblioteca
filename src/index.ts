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
function buscarPorTitulo(termo: string): void {
  console.log(`\n Buscando por título: "${termo}"`);
  
  const indice = titulos.findIndex(t => t.toLowerCase().includes(termo.toLowerCase()));

  if (indice !== -1) {
    console.log(`Localizado: ${titulos[indice]} | Autor: ${autores[indice]} | Ano: ${anos[indice]}`);
  } else {
    console.log(`Nenhum livro encontrado com o título contendo: "${termo}"`);
  }
}

function listarPorAutor(nomeAutor: string): void {
  console.log(`\nLivros do autor: "${nomeAutor}"`);

  const livrosDoAutor = autores
    .map((autor, indice) => ({ autor, indice }))
    .filter(item => item.autor.toLowerCase() === nomeAutor.toLowerCase())
    .map(item => `${titulos[item.indice]} (${anos[item.indice]})`);

  if (livrosDoAutor.length > 0) {
    livrosDoAutor.forEach(livro => console.log(`- ${livro}`));
  } else {
    console.log(`Nenhum livro encontrado para o autor: ${nomeAutor}`);
  }
}
function marcarComoLido(indice: number, nota: number): void {
    if (indice < 0 || indice >= titulos.length) {
        console.log("Erro: Índice inválido.");
        return;
    }

    if (nota >= 1 && nota <= 5) {
        lido[indice] = true;
        avaliacoes[indice] = nota;
        console.log(`Sucesso: "${titulos[indice]}" marcado como lido com nota ${nota}.`);
    } else {
        console.log("Erro: A avaliação deve ser um número entre 1 e 5.");
    }
}
function listarLidos(): void {
    console.log("\n--- LIVROS JÁ LIDOS ---");
    
    const lidos = titulos
        .map((titulo, i) => ({ titulo, status: lido[i], nota: avaliacoes[i] }))
        .filter(livro => livro.status === true);

    if (lidos.length > 0) {
        lidos.forEach(l => console.log(`[✔] ${l.titulo} - Nota: ${l.nota}/5`));
    } else {
        console.log("Nenhum livro foi lido ainda.");
    }
}

function listarPendentes(): void {
    console.log("\n--- LISTA DE LEITURA (PENDENTES) ---");
    
    const pendentes = titulos
        .map((titulo, i) => ({ titulo, status: lido[i] }))
        .filter(livro => livro.status === false);

    if (pendentes.length > 0) {
        pendentes.forEach(p => console.log(`[ ] ${p.titulo}`));
    } else {
        console.log("Parabéns! Não há livros pendentes.");
    }
}

marcarComoLido(0, 1); 

marcarComoLido(4, 5); 

listarLidos();
listarPendentes();

console.log("1. Exibição Inicial:");
exibirBiblioteca();

buscarPorTitulo("Code"); 
buscarPorTitulo("Vento"); 


listarPorAutor("J.R.R. Tolkien"); 
listarPorAutor("Machado de Assis"); 
