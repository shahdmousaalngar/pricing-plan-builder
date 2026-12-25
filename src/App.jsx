import { useMemo, useState } from 'react';
import { PRICING_DATA } from './data/pricingData';
import BillingToggle from './components/BillingToggle';
import PlanCard from './components/PlanCard';
import AddonCard from './components/AddonCard';
import OrderSummary from './components/OrderSummary';
import ConfirmationView from './components/ConfirmationView';

export default function App() {
  const [billingPeriod, setBillingPeriod] = useState('yearly');
  const [selectedPlanId, setSelectedPlanId] = useState('professional');
  const [selectedAddonIds, setSelectedAddonIds] = useState([]);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedPlan = useMemo(
    () => PRICING_DATA.plans.find((p) => p.id === selectedPlanId) ?? PRICING_DATA.plans[0],
    [selectedPlanId]
  );

  const selectedAddons = useMemo(
    () => PRICING_DATA.addons.filter((a) => selectedAddonIds.includes(a.id)),
    [selectedAddonIds]
  );

  const handleToggleAddon = (addonId) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const basePrice =
    billingPeriod === 'yearly' ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice;

  const addonsTotal = selectedAddons.reduce(
    (sum, addon) => sum + (billingPeriod === 'yearly' ? addon.yearlyPrice : addon.monthlyPrice),
    0
  );

  const finalTotal = basePrice + addonsTotal;

  // خصم إرشادي مقارنة بـ 12 شهر (لو السنوي أقل من monthly * 12)
  const monthlyEquivalentTotal =
    selectedPlan.monthlyPrice * 12 +
    selectedAddons.reduce((sum, addon) => sum + addon.monthlyPrice * 12, 0);
  const yearlySavings = Math.max(0, monthlyEquivalentTotal - finalTotal);

  if (isConfirmed) {
    return (
      <main className="page">
        <ConfirmationView
          selectedPlan={selectedPlan}
          billingPeriod={billingPeriod}
          selectedAddons={selectedAddons}
          basePrice={basePrice}
          addonsTotal={addonsTotal}
          finalTotal={finalTotal}
          onBack={() => setIsConfirmed(false)}
        />
      </main>
    );
  }

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">RAFIQ SAAS</p>
        <h1>Choose your plan</h1>
        <p className="subtitle">
          Compare plans, select add-ons, and review your {billingPeriod} subscription.
        </p>
        <BillingToggle billingPeriod={billingPeriod} onChange={setBillingPeriod} />
      </header>

      <div className="builder-layout">
        <div className="configurator-col">
          <section aria-label="Plans">
            <h2 className="section-title">Plans</h2>
            <div className="plans-grid">
              {PRICING_DATA.plans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  billingPeriod={billingPeriod}
                  isSelected={plan.id === selectedPlanId}
                  onSelect={setSelectedPlanId}
                />
              ))}
            </div>
          </section>

          <section aria-label="Add-ons" className="addons-section">
            <div className="section-header-row">
              <h2 className="section-title">Available Add-ons</h2>
              <span className="selected-count">{selectedAddons.length} selected</span>
            </div>

            <div className="addons-grid">
              {PRICING_DATA.addons.map((addon) => (
                <AddonCard
                  key={addon.id}
                  addon={addon}
                  billingPeriod={billingPeriod}
                  isSelected={selectedAddonIds.includes(addon.id)}
                  onToggle={handleToggleAddon}
                />
              ))}
            </div>
          </section>
        </div>

        <div className="summary-col">
          <OrderSummary
            selectedPlan={selectedPlan}
            billingPeriod={billingPeriod}
            selectedAddons={selectedAddons}
            basePrice={basePrice}
            addonsTotal={addonsTotal}
            yearlySavings={yearlySavings}
            finalTotal={finalTotal}
            onContinue={() => setIsConfirmed(true)}
          />
        </div>
      </div>
    </main>
  );
}