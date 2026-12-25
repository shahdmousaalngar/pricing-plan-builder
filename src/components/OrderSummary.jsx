
export default function OrderSummary({
  selectedPlan,
  billingPeriod,
  selectedAddons,
  basePrice,
  addonsTotal,
  yearlySavings,
  finalTotal,
  onContinue,
}) {
  const isYearly = billingPeriod === "yearly";
  const suffix = isYearly ? "/yr" : "/mo";

  return (
    <aside className="summary-card">
      <h2>Order Summary</h2>

      <div className="summary-block">
        <p className="summary-label">SELECTED PLAN</p>

        <div className="summary-row summary-plan-row">
          <div className="summary-plan-info">
            <strong className="summary-plan-name">
              {selectedPlan.name} Plan
            </strong>

            <p className="summary-sub">
              Billing Period:{" "}
              <span>{isYearly ? "Yearly" : "Monthly"}</span>
            </p>
          </div>

          <strong className="summary-plan-price">
            ${basePrice}
            <span className="summary-plan-period">{suffix}</span>
          </strong>
        </div>
      </div>

      <div className="summary-block">
        <p className="summary-label">
          SELECTED ADD-ONS ({selectedAddons.length})
        </p>

        {selectedAddons.length === 0 ? (
          <p className="summary-empty">No add-ons selected</p>
        ) : (
          <ul className="summary-addons-list" aria-label="Selected add-ons">
            {selectedAddons.map((addon) => (
              <li key={addon.id} className="summary-row">
                <span>{addon.name}</span>
                <span className="summary-amount">
                  ${isYearly ? addon.yearlyPrice : addon.monthlyPrice}
                  {suffix}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="summary-bottom-row">
        <div className="summary-totals">
          <div className="summary-row">
            <span className="summary-muted">Base plan</span>
            <span className="summary-amount">
              ${basePrice}{suffix}
            </span>
          </div>

          <div className="summary-row">
            <span className="summary-muted">Add-ons</span>
            <span className="summary-amount">
              ${addonsTotal}{suffix}
            </span>
          </div>

          {isYearly && yearlySavings > 0 && (
            <div className="summary-row discount-row">
              <span>Yearly savings</span>
              <span>-${yearlySavings}/yr</span>
            </div>
          )}

          <div className="summary-row final-row">
            <span className="final-label">Final total</span>
            <strong className="final-total">
              ${finalTotal}
              <span className="final-total-period">{suffix}</span>
            </strong>
          </div>
        </div>

        <button
          type="button"
          className="continue-btn"
          onClick={onContinue}
        >
          <span>Continue with this plan</span>
          <svg
            className="continue-btn-icon"
            width="12"
            height="9.33"
            viewBox="0 0 12 9.33"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 4.665H11M11 4.665L7.25 1M11 4.665L7.25 8.33"
              stroke="currentColor"
              strokeWidth="1.67"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </aside>
  );
}
