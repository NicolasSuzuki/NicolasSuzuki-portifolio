import styles from "./workshop-chart.module.css";

export default function WorkshopChart({ locale }: { locale: "pt" | "en" }) {
  const pt = locale === "pt";
  const before = 712.8;
  const measurements = [
    { label: pt ? "Antes" : "Before", ms: before },
    { label: pt ? "Depois" : "After", ms: 36.8 },
  ];

  return (
    <figure className={styles.chart}>
      <figcaption>
        {pt ? "Filtro por grupo Â· P95 no desktop" : "Group filter Â· Desktop P95"}
        <small>
          {pt ? "Demo do workshop da B3 Â· 5.000 mÃºsicas" : "B3 workshop demo Â· 5,000 songs"}
        </small>
      </figcaption>
      <dl>
        {measurements.map(({ label, ms }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {ms.toLocaleString(pt ? "pt-BR" : "en-US")} ms
              <span aria-hidden="true" style={{ width: `${(ms / before) * 100}%` }} />
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
