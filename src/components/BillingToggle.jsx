export default function BillingToggle({ billingPeriod, onChange, discountLabel = 'Save 17%' }) {
  return (
    <div className="billing-toggle" role="group" aria-label="Billing period">
      <button
        type="button"
        className={`billing-btn ${billingPeriod === 'monthly' ? 'is-active' : ''}`}
        onClick={() => onChange('monthly')}
      >
        Monthly
      </button>

      <button
        type="button"
        className={`billing-btn ${billingPeriod === 'yearly' ? 'is-active' : ''}`}
        onClick={() => onChange('yearly')}
      >
        Yearly
        <span className="save-badge">{discountLabel}</span>
      </button>
    </div>
  );
}