// Funções para salvar e carregar os chamados no navegador (localStorage).
// Assim os chamados não somem quando a página é atualizada.

const CHAVE = 'sistema-chamados:lista';

export function carregarChamados() {
  try {
    const dadosSalvos = localStorage.getItem(CHAVE);
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  } catch (erro) {
    console.error('Não foi possível carregar os chamados:', erro);
    return [];
  }
}

export function salvarChamados(chamados) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(chamados));
  } catch (erro) {
    console.error('Não foi possível salvar os chamados:', erro);
  }
}
