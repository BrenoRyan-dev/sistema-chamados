import ItemChamado from './ItemChamado.jsx';
import '../estilos/lista.css';

// Lista todos os chamados. Se não houver nenhum, mostra uma mensagem.
function ListaChamados({ chamados, aoAlterarStatus, aoExcluir }) {
  return (
    <section className="lista">
      <h2>
        Chamados <span className="lista__contador">{chamados.length}</span>
      </h2>

      {chamados.length === 0 ? (
        <p className="lista__vazia">
          Nenhum chamado por aqui. Use o formulário para abrir o primeiro.
        </p>
      ) : (
        <ul className="lista__itens">
          {chamados.map((chamado) => (
            <ItemChamado
              key={chamado.id}
              chamado={chamado}
              aoAlterarStatus={aoAlterarStatus}
              aoExcluir={aoExcluir}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default ListaChamados;
