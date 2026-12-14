import { useState } from 'react';
import '../estilos/formulario.css';

// Formulário para abrir um novo chamado (título, descrição e prioridade)
function FormularioChamado({ aoAbrirChamado }) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prioridade, setPrioridade] = useState('Média');
  const [erro, setErro] = useState('');

  function enviarFormulario(evento) {
    evento.preventDefault();

    // Validação simples: título e descrição são obrigatórios
    if (titulo.trim() === '' || descricao.trim() === '') {
      setErro('Preencha o título e a descrição para abrir o chamado.');
      return;
    }

    aoAbrirChamado(titulo.trim(), descricao.trim(), prioridade);

    // Limpa os campos depois de enviar
    setTitulo('');
    setDescricao('');
    setPrioridade('Média');
    setErro('');
  }

  return (
    <section className="formulario">
      <h2>Abrir chamado</h2>

      <form onSubmit={enviarFormulario}>
        <div className="formulario__campo">
          <label htmlFor="titulo">Título</label>
          <input
            id="titulo"
            type="text"
            placeholder="Ex.: Computador do laboratório não liga"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            maxLength={80}
          />
        </div>

        <div className="formulario__campo">
          <label htmlFor="descricao">Descrição</label>
          <textarea
            id="descricao"
            rows={4}
            placeholder="Conte o que aconteceu e, se possível, como reproduzir o problema."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        <div className="formulario__campo">
          <label htmlFor="prioridade">Prioridade</label>
          <select
            id="prioridade"
            value={prioridade}
            onChange={(e) => setPrioridade(e.target.value)}
          >
            <option value="Baixa">Baixa</option>
            <option value="Média">Média</option>
            <option value="Alta">Alta</option>
          </select>
        </div>

        {erro && <p className="formulario__erro" role="alert">{erro}</p>}

        <button type="submit" className="formulario__botao">
          Abrir chamado
        </button>
      </form>
    </section>
  );
}

export default FormularioChamado;
