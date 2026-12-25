import confirmIcon from "../assets/Icon.svg";
import orderDotIcon from "../assets/Background.svg";
import planAwardIcon from "../assets/award-icon.svg";
import downloadIcon from "../assets/download-icon.svg";

export default function ConfirmationView({
  selectedPlan,
  billingPeriod,
  selectedAddons,
  basePrice,
  addonsTotal,
  finalTotal,
  onBack,
}) {
  const isYearly = billingPeriod === "yearly";
  const suffix = isYearly ? "/yr" : "/mo";
  const planAmount =
    basePrice ??
    (isYearly ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice);

  return (
    <section className="confirmation-page">
      <p className="confirm-brand">RAFIQ SAAS</p>
      <header className="confirmation-header">
        <div className="confirm-badge" aria-hidden="true">
          <img src={confirmIcon} alt="" className="confirm-badge-icon" />
        </div>

        <h1>Subscription confirmed</h1>
        <p className="subtitle">
          Thank you for subscribing to Rafiq SaaS. Your plan is now active and a
          receipt has been sent to your email.
        </p>

        <div className="order-pill">
          <img
            src={orderDotIcon}
            alt=""
            className="order-dot-icon"
            aria-hidden="true"
          />
          <span>
            Order #RF-2026-0492 • {isYearly ? "Yearly" : "Monthly"} Billing •
            Active immediately
          </span>
        </div>
      </header>

      <div className="confirmation-card">
        <div className="confirm-plan-section">
          <p className="confirm-label">Selected Plan</p>
          <div className="confirm-plan-box">
            <div className="confirm-plan-left">
              <div className="confirm-plan-icon-box" aria-hidden="true">
                <img src={planAwardIcon} alt="" className="confirm-plan-icon" />
              </div>
              <div>
                <p className="confirm-plan-title">{selectedPlan.name} Plan</p>
                <p className="confirm-plan-period">
                  {isYearly ? "Yearly Billing" : "Monthly Billing"}
                </p>
              </div>
            </div>
            <div className="confirm-plan-price">
              ${planAmount}
              {suffix}
            </div>
          </div>
        </div>

        <div className="confirm-addons-section">
          <p className="confirm-label">
            Selected Add-ons ({selectedAddons.length})
          </p>
          {selectedAddons.length === 0 ? (
            <p className="confirm-empty">No add-ons selected</p>
          ) : (
            <ul className="confirm-addons-list">
              {selectedAddons.map((addon) => (
                <li key={addon.id} className="confirm-row confirm-addon-row">
                  <span className="confirm-addon-name">
                    <span className="addon-check" aria-hidden="true">
                      ✓
                    </span>
                    {addon.name}
                  </span>
                  <span className="confirm-amount">
                    ${isYearly ? addon.yearlyPrice : addon.monthlyPrice}
                    <span className="confirm-suffix">{suffix}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="confirm-totals">
          <div className="confirm-row">
            <span className="confirm-muted">Base plan</span>
            <span className="confirm-amount">
              ${basePrice}
              <span className="confirm-suffix">{suffix}</span>
            </span>
          </div>
          <div className="confirm-row">
            <span className="confirm-muted">Add-ons</span>
            <span className="confirm-amount">
              ${addonsTotal}
              <span className="confirm-suffix">{suffix}</span>
            </span>
          </div>
          <div className="confirm-row confirm-final-row">
            <span className="confirm-final-label">Final total</span>
            <strong className="confirm-final-total">
              ${finalTotal}
              <span className="confirm-final-period">{suffix}</span>
            </strong>
          </div>
        </div>
      </div>

      <div className="confirm-actions">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => window.print()}
        >
          <img
            src={downloadIcon}
            alt=""
            className="confirm-download-icon"
            aria-hidden="true"
          />
          <span>Download Invoice</span>
        </button>
      </div>
    </section>
  );
}
