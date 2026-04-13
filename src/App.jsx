// src/App.jsx
import { useState } from 'react';
import Botao from './components/Botao';

function App() {
  
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Estudar React', feita: false },
    { id: 2, texto: 'Praticar useState', feita: false },
  ]);

  
  const [inputTexto, setInputTexto] = useState('');

  function adicionarTarefa() {
    if (inputTexto.trim() === '') return;

    const novaTarefa = {
      id: Date.now(), 
      texto: inputTexto,
      feita: false,
    };

    
    setTarefas([...tarefas, novaTarefa]);
    setInputTexto('');
  }

  
  function removerTarefa(id) {

    const novaLista = tarefas.filter((tarefa) => tarefa.id !== id);
    setTarefas(novaLista);
  }

 
  function alternarFeita(id) {
      const novaLista = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return { ...tarefa, feita: !tarefa.feita };
      }
      return tarefa;
    });
    setTarefas(novaLista);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      adicionarTarefa();
    }
  }

    const estilos = {
    pagina: {
      minHeight: '100vh',
      backgroundColor: '#f1f5f9',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: '60px 16px',
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
      padding: '40px',
      width: '100%',
      maxWidth: '560px',
    },
    titulo: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#1e293b',
      marginBottom: '6px',
    },
    subtitulo: {
      fontSize: '0.95rem',
      color: '#64748b',
      marginBottom: '28px',
    },
    linhaInput: {
      display: 'flex',
      gap: '10px',
      marginBottom: '28px',
    },
    input: {
      flex: 1,
      padding: '10px 14px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '0.95rem',
      outline: 'none',
      fontFamily: 'inherit',
    },
    lista: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    itemTarefa: (feita) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '14px 16px',
      backgroundColor: feita ? '#f0fdf4' : '#f8fafc',
      border: `2px solid ${feita ? '#86efac' : '#e2e8f0'}`,
      borderRadius: '10px',
      transition: 'all 0.2s',
    }),
    textoTarefa: (feita) => ({
      flex: 1,
      fontSize: '0.95rem',
      color: feita ? '#16a34a' : '#334155',
      textDecoration: feita ? 'line-through' : 'none',
      transition: 'all 0.2s',
    }),
    checkbox: {
      width: '18px',
      height: '18px',
      cursor: 'pointer',
      accentColor: '#4f46e5',
    },
    vazio: {
      textAlign: 'center',
      color: '#94a3b8',
      fontSize: '0.9rem',
      padding: '28px 0',
    },
    contador: {
      marginTop: '20px',
      fontSize: '0.85rem',
      color: '#94a3b8',
      textAlign: 'right',
    },
  };

  const feitas = tarefas.filter((t) => t.feita).length;

    return (
    <div style={estilos.pagina}>
      <div style={estilos.card}>
        <h1 style={estilos.titulo}>📝 Minhas Tarefas</h1>
        <p style={estilos.subtitulo}>Gerencie suas tarefas do dia a dia</p>

        <div style={estilos.linhaInput}>
          <input
            style={estilos.input}
            type="text"
            placeholder="Digite uma nova tarefa..."
            value={inputTexto}
            onChange={(e) => setInputTexto(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          
          <Botao onClick={adicionarTarefa} variante="adicionar">
            Adicionar
          </Botao>
        </div>

        
        {tarefas.length === 0 ? (
          <p style={estilos.vazio}>Nenhuma tarefa ainda. Adicione uma acima!</p>
        ) : (
          <ul style={estilos.lista}>
            {tarefas.map((tarefa) => (
             
              <li key={tarefa.id} style={estilos.itemTarefa(tarefa.feita)}>
                
                <input
                  type="checkbox"
                  style={estilos.checkbox}
                  checked={tarefa.feita}
                  onChange={() => alternarFeita(tarefa.id)}
                />

                
                <span style={estilos.textoTarefa(tarefa.feita)}>
                  {tarefa.texto}
                </span>

                
                <Botao onClick={() => removerTarefa(tarefa.id)} variante="remover">
                  Remover
                </Botao>
              </li>
            ))}
          </ul>
        )}

        
        {tarefas.length > 0 && (
          <p style={estilos.contador}>
            ✅ {feitas} de {tarefas.length}{' '}
            {tarefas.length !== 1 ? 'tarefas' : 'tarefa'} concluída
            {feitas !== 1 ? 's' : ''}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
