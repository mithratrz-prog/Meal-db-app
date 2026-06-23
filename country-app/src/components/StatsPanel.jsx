function StatsPanel({ countries }) {
  return (
    <div className="stats-panel">
      <h2>Total Countries: {countries.length}</h2>
    </div>
  );
}

export default StatsPanel;