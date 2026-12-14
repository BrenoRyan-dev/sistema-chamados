import { useState, useEffect } from 'react';
import Cabecalho from './componentes/Cabecalho.jsx';
import FormularioChamado from './componentes/FormularioChamado.jsx';
import ListaChamados from './componentes/ListaChamados.jsx';
import { carregarChamados, salvarChamados } from './utils/armazenamento.js';

function App() {
  // Estado com a lista de chamados (já começa com o que estava salvo)
  const [chamados, setChamados] = useState(() => carregarChamados());

  // Sempre que a lista mudar, salvamos no navegador
  useEffect(() => {
    salvarChamados(chamados);
  }, [chamados]);

  // 1) Abrir um novo chamado
  function abrirChamado(titulo, descricao, prioridade) {
    const novoChamado = {
      id: Date.now(),
      titulo: titulo,
      descricao: descricao,
      prioridade: prioridade,
      status: 'Aberto',
      criadoEm: new Date().toLocaleString('pt-BR'),
    };
    // O mais novo aparece primeiro na lista
    setChamados([novoChamado, ...chamados]);
  }

  // 2) Alterar o status de um chamado
  function alterarStatus(id, novoStatus) {
    const listaAtualizada = chamados.map((chamado) =>
      chamado.id === id ? { ...chamado, status: novoStatus } : chamado
    );
    setChamados(listaAtualizada);
  }

  // 3) Excluir um chamado
  function excluirChamado(id) {
    const listaAtualizada = chamados.filter((chamado) => chamado.id !== id);
    setChamados(listaAtualizada);
  }

  return (
    <div className="pagina">
      <Cabecalho chamados={chamados} />

      <main className="conteudo">
        <FormularioChamado aoAbrirChamado={abrirChamado} />
        <ListaChamados
          chamados={chamados}
          aoAlterarStatus={alterarStatus}
          aoExcluir={excluirChamado}
        />
      </main>
    </div>
  );
}

export default App;
