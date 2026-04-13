function Botao({ onClick, children, variante }) {
  const estiloBase = {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'opacity 0.2s, transform 0.1s',
  };

  const variantes = {
    adicionar: {
      ...estiloBase,
      backgroundColor: '#4f46e5',
      color: '#fff',
    },
    remover: {
      ...estiloBase,
      backgroundColor: '#ef4444',
      color: '#fff',
    },
  };

  const estilo = variantes[variante] || estiloBase;

  return (
    <button
      onClick={onClick}
      style={estilo}
      onMouseOver={(e) => (e.currentTarget.style.opacity = '0.85')}
      onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
      onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.97)')}
      onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      {children}
    </button>
  );
}

export default Botao;
