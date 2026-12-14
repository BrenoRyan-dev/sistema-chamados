import '../estilos/cabecalho.css';

// Mostra o título do sistema e um resumo da quantidade de chamados por status
function Cabecalho({ chamados }) {
  const totalAbertos = chamados.filter((c) => c.status === 'Aberto').length;
  const totalEmAndamento = chamados.filter((c) => c.status === 'Em andamento').length;
  const totalResolvidos = chamados.filter((c) => c.status === 'Resolvido').length;

  return (
    <header className="cabecalho">
      <div className="cabecalho__titulo">
        <h1>Sistema de Chamados</h1>
        <p>Abra, acompanhe e resolva solicitações em um só lugar.</p>
      </div>

      <ul className="cabecalho__resumo">
        <li>
          <strong>{totalAbertos}</strong>
          <span>Abertos</span>
        </li>
        <li>
          <strong>{totalEmAndamento}</strong>
          <span>Em andamento</span>
        </li>
        <li>
          <strong>{totalResolvidos}</strong>
          <span>Resolvidos</span>
        </li>
      </ul>
    </header>
  );
}

export default Cabecalho;
