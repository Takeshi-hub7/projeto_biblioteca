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
exibirBiblioteca()