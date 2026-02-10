export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="inner">
        <h3 className="brand">Mi App React — Proyecto</h3>
        <div className="header-actions">
          <button className="btn" onClick={onToggleTheme} aria-pressed={theme === 'dark'}>
            {theme === 'dark' ? 'Tema: Oscuro' : 'Tema: Claro'}
          </button>
        </div>
      </div>
    </header>
  )
}
