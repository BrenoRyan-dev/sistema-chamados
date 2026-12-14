// Representa um único chamado na lista

// Transforma "Em andamento" em "em-andamento" para usar como classe do CSS
function paraClasse(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-');
}

function ItemChamado({ chamado, aoAlterarStatus, aoExcluir }) {
  function confirmarExclusao() {
    const confirmou = window.confirm(
      `Deseja realmente excluir o chamado "${chamado.titulo}"?`
    );
    if (confirmou) {
      aoExcluir(chamado.id);
    }
  }

  return (
    <li className={`chamado chamado--${paraClasse(chamado.prioridade)}`}>
      <div className="chamado__topo">
        <h3 className="chamado__titulo">{chamado.titulo}</h3>
        <span className={`etiqueta etiqueta--${paraClasse(chamado.prioridade)}`}>
          Prioridade {chamado.prioridade.toLowerCase()}
        </span>
      </div>

      <p className="chamado__descricao">{chamado.descricao}</p>
      <p className="chamado__data">Aberto em {chamado.criadoEm}</p>

      <div className="chamado__acoes">
        <div className="chamado__status">
          <label htmlFor={`status-${chamado.id}`}>Status</label>
          <select
            id={`status-${chamado.id}`}
            className={`status status--${paraClasse(chamado.status)}`}
            value={chamado.status}
            onChange={(e) => aoAlterarStatus(chamado.id, e.target.value)}
          >
            <option value="Aberto">Aberto</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Resolvido">Resolvido</option>
          </select>
        </div>

        <button type="button" className="chamado__excluir" onClick={confirmarExclusao}>
          Excluir
        </button>
      </div>
    </li>
  );
}

export default ItemChamado;
