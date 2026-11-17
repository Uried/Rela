export default function MiniBarChart({ title, data, dataKey }) {
  const values = data.map((d) => d[dataKey]);
  const max = Math.max(...values, 1);
  const total = values.reduce((s, v) => s + v, 0);

  return (
    <div className="chart">
      <div className="chart__head">
        <p className="chart__title">{title}</p>
        <p className="chart__total">{total}</p>
      </div>
      <div
        className="chart__bars"
        role="img"
        aria-label={`${title} : ${total} au total`}
      >
        {data.map((d) => (
          <div key={d.label} className="chart__col">
            <span
              className="chart__bar"
              style={{ height: `${Math.max((d[dataKey] / max) * 100, 4)}%` }}
              title={`${d.label} : ${d[dataKey]}`}
            />
            <span className="chart__label">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
