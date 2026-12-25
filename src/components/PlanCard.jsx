export default function PlanCard({
  plan,
  billingPeriod,
  isSelected,
  onSelect,
}) {
  const isYearly = billingPeriod === "yearly";
  const mainPrice = isYearly
    ? Math.round(plan.yearlyPrice / 12)
    : plan.monthlyPrice;

  return (
    <article className={`plan-card ${isSelected ? "is-selected" : ""}`}>
      {plan.recommended && (
        <span className="recommended-badge">RECOMMENDED</span>
      )}

      <h3>{plan.name}</h3>
      <p className="plan-desc">{plan.description}</p>

      <div className="plan-price-row">
        <span className="plan-price">${mainPrice}</span>
        <span className="plan-period">/mo</span>
      </div>

      <p className={`plan-billing-note ${isSelected ? "is-selected" : ""}`}>
        {isYearly
          ? `Billed annually ($${plan.yearlyPrice}/yr)`
          : `Billed monthly ($${plan.monthlyPrice}/mo)`}
      </p>

      <div className="plan-features-block">
        <p className="features-title">INCLUDED FEATURES:</p>
        <ul className="plan-features-list">
          {plan.features.map((feature) => (
            <li key={feature} className="plan-feature-item">
              <svg
                className="feature-check"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.33 7.33L5.45 10.45L11.67 3.55"
                  stroke="currentColor"
                  strokeWidth="1.67"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        className={`select-plan-btn ${isSelected ? "is-selected" : ""}`}
        onClick={() => onSelect(plan.id)}
      >
        {isSelected ? "✓ Selected Plan" : `Select ${plan.name}`}
      </button>
    </article>
  );
}
