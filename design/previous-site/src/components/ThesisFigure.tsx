// Accuracy from Thesis.pdf Tables 6.6–6.10: 2022 split, no artefact features, mean of 3 seeds.
const results = [
  { model: 'BERT', standard: 59.3, adversarial: 33.3 },
  { model: 'RoBERTa', standard: 67.0, adversarial: 50.0 },
  { model: 'LegalBERT', standard: 56.0, adversarial: 44.5 },
  { model: 'ELECTRA', standard: 64.2, adversarial: 55.6 },
  { model: 'DeBERTa V3', standard: 69.7, adversarial: 64.3 },
];

const MIN = 30;
const MAX = 75;
const TICKS = [30, 45, 60, 75];
const pos = (v: number) => `${((v - MIN) / (MAX - MIN)) * 100}%`;

export function ThesisFigure() {
  return (
    <figure className="chart">
      <div className="chart__legend" aria-hidden="true">
        <span className="chart__key">
          <span className="dot dot--standard" /> Standard test set
        </span>
        <span className="chart__key">
          <span className="dot dot--adversarial" /> Adversarial test set
        </span>
      </div>

      <table className="chart__table">
        <caption className="sr-only">
          Accuracy on standard and adversarial COLIEE 2022 test sets (mean of 3 seeds)
        </caption>
        <thead>
          <tr className="chart__axis-row">
            <th scope="col" className="chart__axis-label">
              Model
            </th>
            <th scope="col" className="chart__axis-cell" aria-hidden="true">
              <div className="axis">
                {TICKS.map((tick) => (
                  <span
                    key={tick}
                    className="axis__tick tabular-nums"
                    style={{ left: pos(tick) }}
                  >
                    {tick}%
                  </span>
                ))}
              </div>
            </th>
            <th scope="col" className="chart__delta-head">
              Drop
            </th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.model}>
              <th scope="row" className="chart__model">
                <span>{r.model}</span>
                <span className="chart__values tabular-nums">
                  {r.adversarial.toFixed(1)}% → {r.standard.toFixed(1)}%
                </span>
              </th>
              <td className="chart__track-cell">
                <span className="sr-only">
                  standard {r.standard}%, adversarial {r.adversarial}%
                </span>
                <span className="track" aria-hidden="true">
                  {TICKS.map((tick) => (
                    <span
                      key={tick}
                      className="track__grid"
                      style={{ left: pos(tick) }}
                    />
                  ))}
                  <span
                    className="track__gap"
                    style={{ left: pos(r.adversarial), right: `calc(100% - ${pos(r.standard)})` }}
                  />
                  <span className="dot dot--adversarial" style={{ left: pos(r.adversarial) }} />
                  <span className="dot dot--standard" style={{ left: pos(r.standard) }} />
                </span>
              </td>
              <td className="chart__delta tabular-nums">−{Math.round(r.standard - r.adversarial)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption>
        <strong>Figure 1.</strong> Accuracy drops when the shortcut is taken away. Points lost on the
        2022 COLIEE split without artefact features, mean of three seeds (thesis Tables 6.6–6.10).
        Axis runs from {MIN}% to {MAX}%.
      </figcaption>
    </figure>
  );
}
