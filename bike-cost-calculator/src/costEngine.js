export function calculateOwnership({
  bike,
  annualKm,
  years,
  cityFactor,
  ridingStyle,
  inclusivePlan,
  fuelPrice,
  loan
}) {
  const data = {
    G310GS: { interval: 10000, serviceCost: 10000, mileage: 30, insurance: 8000, price: 330000 },
    F450GS: { interval: 10000, serviceCost: 13000, mileage: 28, insurance: 12000, price: 470000 },
    KTM390: { interval: 5000, serviceCost: 6000, mileage: 28, insurance: 7000, price: 380000 },
    Himalayan450: { interval: 5000, serviceCost: 4000, mileage: 32, insurance: 6000, price: 300000 }
  };

  const wearRate = {
    G310GS: 1.5,
    F450GS: 1.8,
    KTM390: 1.3,
    Himalayan450: 1.1
  };

  const b = data[bike];

  const services = (annualKm / b.interval) * years;
  let serviceCost = services * b.serviceCost;

  let wearCost = annualKm * years * wearRate[bike];

  if (ridingStyle === "aggressive") wearCost *= 1.3;

  const fuelCost = (annualKm / b.mileage) * fuelPrice * years;
  const insuranceCost = b.insurance * years;

  let emiCost = 0;
  if (loan) emiCost = b.price * 0.25;

  let total = (serviceCost + wearCost) * cityFactor;

  if (inclusivePlan && (bike === "G310GS" || bike === "F450GS")) {
    total *= 0.75;
  }

  return {
    total: Math.round(total + fuelCost + insuranceCost + emiCost),
    breakdown: {
      service: Math.round(serviceCost),
      wear: Math.round(wearCost),
      fuel: Math.round(fuelCost),
      insurance: insuranceCost,
      emi: Math.round(emiCost)
    }
  };
}