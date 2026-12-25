export default function AddonCard({ addon, billingPeriod, isSelected, onToggle }) {
  const isYearly = billingPeriod === 'yearly';
  const price = isYearly ? addon.yearlyPrice : addon.monthlyPrice;
  const suffix = isYearly ? '/yr' : '/mo';

  return (
    <label className={`addon-card ${isSelected ? 'is-selected' : ''}`}>
      <div className="addon-left">
        <input
          type="checkbox"
          className="addon-checkbox"
          checked={isSelected}
          onChange={() => onToggle(addon.id)}
        />
        <div className="addon-info">
          <h4>{addon.name}</h4>
          <p>{addon.description}</p>
        </div>
      </div>

      <span className="addon-price">
        ${price}
        <small className="addon-suffix">{suffix}</small>
      </span>
    </label>
  );
}