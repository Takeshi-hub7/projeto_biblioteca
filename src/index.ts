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
    console.log("\n--- ACERVO COMPLETO ---");
    console.log("\n-----------------------");
    console.log("\n--- LIVROS NO COMPLETO ---");
    titulos.forEach((titulos:string)=>{console.log(titulos)})
    console.log("\n--- AUTORES ---");
    autores.forEach((autores:string)=>{console.log(autores)})
    console.log("\n--- ANO EM QUE FORAM ESCRITOS ---");
    anos.forEach((anos:number)=>{console.log(anos)})
    console.log("\n--- NUMERO DE PAGINAS ---");
    paginas.forEach((paginas:number)=>{console.log(paginas)})
    console.log("\n--- STATUS ---");
    lido.forEach((lido:boolean)=>{console.log(lido)})
    console.log("\n--- SUAS AVALIACOES ---");
    avaliacoes.forEach((avaliacoes:number)=>{console.log(avaliacoes)})
    console.log("------------------------------------")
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
const totalLivros = (): number => titulos.length;

const totalLidos = (): number => lido.filter(status => status === true).length;

const percentualLidos = (): number => {
    if (titulos.length === 0) return 0;
    const percentual = (totalLidos() / totalLivros()) * 100;
    return parseFloat(percentual.toFixed(2));
};

const mediaAvaliacoes = (): number => {
    const notasValidas = avaliacoes.filter((_, i) => lido[i]);
    if (notasValidas.length === 0) return 0;
    
    const soma = notasValidas.reduce((acc, nota) => acc + nota, 0);
    return parseFloat((soma / notasValidas.length).toFixed(2));
};

const livroMaiorAvaliacao = (): string => {
    if (titulos.length === 0) return "Nenhum livro cadastrado";
    
    const indiceMelhor = avaliacoes.reduce((iMax, notaAtual, i, arr) => 
        notaAtual > arr[iMax]! ? i : iMax, 0
    );
    
    return titulos[indiceMelhor]!;
};

const totalPaginasLidas = (): number => {
    return paginas
        .filter((_, i) => lido[i]) 
        .reduce((acc, pág) => acc + pág, 0); 
};
function exibirRelatorio(): void {
    console.log(" =====RELATÓRIO DA BIBLIOTECA=====");
    console.log(`Livros no Acervo:      ${totalLivros()}`);
    console.log(`Livros Lidos:          ${totalLidos()}`);
    console.log(`Aproveitamento:        ${percentualLidos()}%`);
    console.log(`Média de Notas:        ${mediaAvaliacoes()}`);
    console.log(`Melhor Avaliado:       ${livroMaiorAvaliacao()}`);
    console.log(`Total de Pág. Lidas:   ${totalPaginasLidas()}`);
    console.log("==================================")
}
function exibirPorDecada(): void {
    console.log("\n--- LIVROS AGRUPADOS POR DÉCADA ---");

    if (anos.length === 0) {
        console.log("Nenhum livro para agrupar.");
        return;
    }

    const decadasUnicas = [...new Set(anos.map(ano => Math.floor(ano / 10) * 10))].sort((a, b) => a - b);

    decadasUnicas.forEach(decada => {
        console.log(`\nDécada de ${decada}:`);

        const livrosDaDecada = titulos
            .map((titulo, i) => ({ titulo, ano: anos[i] })) 
            .filter(livro => Math.floor(livro.ano! / 10) * 10 === decada);

        livrosDaDecada.forEach(l => console.log(`  - ${l.titulo} (${l.ano})`));
    });
}

adicionarLivro("Sapiens", "Yuval Harari", 2011, 443);
marcarComoLido(0, 5);
marcarComoLido(4, 4);

exibirPorDecada();
exibirRelatorio();
exibirBiblioteca();
buscarPorTitulo("Clean");
listarPorAutor("Machado de Assis");
