/**
 * MyCo2 Carbon Footprint Calculation Engine
 *
 * Documented emission factor assumptions (kg CO₂e):
 * - Transport (per km, passenger-km basis; DEFRA / India GHG Platform averages):
 *   - walk_cycle: 0.00 kg/km
 *   - bus_metro: 0.045 kg/km (urban bus/metro average ~0.03–0.06)
 *   - two_wheeler: 0.065 kg/km (petrol scooter/motorcycle ~40 km/L)
 *   - carpool: 0.095 kg/km (2-person shared petrol car)
 *   - car_solo: 0.19 kg/km (mid-size petrol passenger car ~0.17–0.21)
 * - Food (per meal / item; Poore & Nemecek / FAO & packaging estimates):
 *   - home_plant: 0.70 kg/meal (plant-forward home-cooked meal)
 *   - canteen_mixed: 1.40 kg/meal (mixed veg/dairy or mess meal)
 *   - delivery_packed: 2.20 kg/meal (restaurant/delivery incl. ~0.35 kg packaging & courier)
 *   - meat_heavy: 3.80 kg/meal (red-meat heavy meal)
 *   - packaged_drink: 0.15 kg/item (single-use bottle or lined cup)
 * - Electricity / Energy (India CEA grid average ~0.82 kg CO₂e / kWh):
 *   - grid_factor: 0.82 kg CO₂e/kWh
 *   - ac_kwh_per_hour: 1.50 kWh/hr (1.5-ton split AC average running load)
 *   - appliance_kwh_per_hour: 0.08 kWh/hr (fan/LED lighting/laptop average)
 *   - standby_savings_kwh: 0.43 kWh/day (~0.35 kg CO₂e saved when standby strips are off)
 * - Lifestyle / Shopping (daily amortized / order impact):
 *   - none_reused: 0.20 kg/day (baseline reused essentials)
 *   - local_groceries: 0.90 kg/day (fresh local / minimal-packaging groceries)
 *   - online_parcel: 2.60 kg/order (apparel/general parcel + packaging + delivery)
 *   - major_electronics: 8.50 kg/item (higher-impact discretionary purchase)
 */

export const EMISSION_FACTORS = {
  transportPerKm: {
    walk_cycle: 0,
    bus_metro: 0.045,
    two_wheeler: 0.065,
    carpool: 0.095,
    car_solo: 0.19,
  },
  foodPerMeal: {
    home_plant: 0.7,
    canteen_mixed: 1.4,
    delivery_packed: 2.2,
    meat_heavy: 3.8,
  },
  packagedDrinkKg: 0.15,
  electricityKgPerKwh: 0.82,
  acKwhPerHour: 1.5,
  applianceKwhPerHour: 0.08,
  standbySavingsKwh: 0.43,
  lifestylePerUnit: {
    none_reused: 0.2,
    local_groceries: 0.9,
    online_parcel: 2.6,
    major_electronics: 8.5,
  },
};

export const TRANSPORT_OPTIONS = [
  { id: 'walk_cycle', label: 'Walk / Cycle', rate: 0 },
  { id: 'bus_metro', label: 'Bus / Metro', rate: 0.045 },
  { id: 'two_wheeler', label: 'Two-wheeler', rate: 0.065 },
  { id: 'carpool', label: 'Carpool', rate: 0.095 },
  { id: 'car_solo', label: 'Car (solo)', rate: 0.19 },
];

export const FOOD_OPTIONS = [
  { id: 'home_plant', label: 'Home-cooked / Plant-based' },
  { id: 'canteen_mixed', label: 'Mess / Mixed veg & dairy' },
  { id: 'delivery_packed', label: 'Takeaway / Food delivery' },
  { id: 'meat_heavy', label: 'Meat-heavy meal' },
];

export const LIFESTYLE_PURCHASE_OPTIONS = [
  { id: 'none_reused', label: 'None / Reused items' },
  { id: 'local_groceries', label: 'Local unpackaged groceries' },
  { id: 'online_parcel', label: 'Online parcel / clothing' },
  { id: 'major_electronics', label: 'Gadgets / heavy shopping' },
];

export function getCalculatorDefaultsForAge(ageGroupId) {
  if (ageGroupId === 'young-explorers') {
    return {
      transportMode: 'bus_metro',
      commuteKm: '4',
      foodType: 'home_plant',
      mealsCount: '3',
      packagedDrinks: '1',
      energyInputMode: 'appliances',
      electricityKwh: '3.5',
      acHours: '1',
      screenHours: '4',
      standbyOff: true,
      lifestyleType: 'none_reused',
      shoppingCount: '1',
    };
  }

  if (ageGroupId === 'campus') {
    return {
      transportMode: 'walk_cycle',
      commuteKm: '5',
      foodType: 'canteen_mixed',
      mealsCount: '3',
      packagedDrinks: '1',
      energyInputMode: 'appliances',
      electricityKwh: '4.5',
      acHours: '2',
      screenHours: '6',
      standbyOff: false,
      lifestyleType: 'local_groceries',
      shoppingCount: '1',
    };
  }

  if (ageGroupId === 'working') {
    return {
      transportMode: 'car_solo',
      commuteKm: '12',
      foodType: 'canteen_mixed',
      mealsCount: '3',
      packagedDrinks: '1',
      energyInputMode: 'appliances',
      electricityKwh: '9.0',
      acHours: '4',
      screenHours: '8',
      standbyOff: false,
      lifestyleType: 'online_parcel',
      shoppingCount: '1',
    };
  }

  // everyday (46+)
  return {
    transportMode: 'bus_metro',
    commuteKm: '4',
    foodType: 'home_plant',
    mealsCount: '3',
    packagedDrinks: '0',
    energyInputMode: 'kwh',
    electricityKwh: '7.2',
    acHours: '2',
    screenHours: '5',
    standbyOff: true,
    lifestyleType: 'local_groceries',
    shoppingCount: '1',
  };
}

export function getCalculatorPromptsForAge(ageGroupId) {
  if (ageGroupId === 'young-explorers') {
    return {
      title: 'Today’s planet calculator',
      subtitle: 'Log school travel, tiffins, screens, and gear.',
      transportLabel: 'School & activity travel',
      foodLabel: 'Tiffin, meals & bottles',
      energyLabel: 'Room & screen power',
      lifestyleLabel: 'New gear or orders',
    };
  }

  if (ageGroupId === 'campus') {
    return {
      title: 'Campus carbon calculator',
      subtitle: 'Track daily rides, mess or delivery meals, and hostel energy.',
      transportLabel: 'Campus commute',
      foodLabel: 'Meals & coffee cups',
      energyLabel: 'Hostel / room electricity',
      lifestyleLabel: 'Shopping & campus buys',
    };
  }

  if (ageGroupId === 'working') {
    return {
      title: 'Daily routine calculator',
      subtitle: 'Estimate your workday commute, meals, energy, and orders.',
      transportLabel: 'Commute & errands',
      foodLabel: 'Workday meals & drinks',
      energyLabel: 'Home & desk electricity',
      lifestyleLabel: 'Shopping & deliveries',
    };
  }

  return {
    title: 'Household footprint calculator',
    subtitle: 'Check today’s home electricity, kitchen, errands, and buys.',
    transportLabel: 'Errands & local travel',
    foodLabel: 'Home kitchen & meals',
    energyLabel: 'Household electricity',
    lifestyleLabel: 'Household shopping',
  };
}

function parseBoundedNumber(raw, min, max, label) {
  if (raw === '' || raw === null || raw === undefined) {
    return { error: `Please enter ${label}.` };
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) {
    return { error: `${label} must be a valid number.` };
  }
  if (num < min || num > max) {
    return { error: `${label} must be between ${min} and ${max}.` };
  }
  return { value: num };
}

export function validateCalculatorInputs(inputs) {
  const errors = {};

  const km = parseBoundedNumber(inputs.commuteKm, 0, 500, 'Distance (km)');
  if (km.error) errors.commuteKm = km.error;

  const meals = parseBoundedNumber(inputs.mealsCount, 1, 10, 'Meals');
  if (meals.error) errors.mealsCount = meals.error;

  const drinks = parseBoundedNumber(
    inputs.packagedDrinks,
    0,
    15,
    'Disposable cups/bottles',
  );
  if (drinks.error) errors.packagedDrinks = drinks.error;

  if (inputs.energyInputMode === 'kwh') {
    const kwh = parseBoundedNumber(
      inputs.electricityKwh,
      0,
      200,
      'Electricity (kWh)',
    );
    if (kwh.error) errors.electricityKwh = kwh.error;
  } else {
    const ac = parseBoundedNumber(inputs.acHours, 0, 24, 'AC hours');
    if (ac.error) errors.acHours = ac.error;

    const screen = parseBoundedNumber(
      inputs.screenHours,
      0,
      24,
      'Fan/screen hours',
    );
    if (screen.error) errors.screenHours = screen.error;
  }

  const shop = parseBoundedNumber(
    inputs.shoppingCount,
    0,
    20,
    'Items / orders',
  );
  if (shop.error) errors.shoppingCount = shop.error;

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

export function buildPersonalizedSuggestions(inputs, categoryEmissions, ageGroupId) {
  const suggestions = [];

  // Transport suggestion
  const km = Number(inputs.commuteKm) || 0;
  if (inputs.transportMode === 'car_solo' && km > 0) {
    const metroSaved = round2(
      km *
        (EMISSION_FACTORS.transportPerKm.car_solo -
          EMISSION_FACTORS.transportPerKm.bus_metro),
    );
    const fuelSavedInr = Math.round(km * 9); // ~₹9/km petrol + parking estimate
    suggestions.push({
      id: 'sug-transport',
      title:
        ageGroupId === 'campus'
          ? 'Swap one solo drive for metro or cycling'
          : 'Try public transit or carpooling twice a week',
      description: `Replacing your ${km} km car trip cuts ~${metroSaved} kg CO₂e today.`,
      impact: `Save ~₹${fuelSavedInr}/day`,
    });
  } else if (inputs.transportMode === 'two_wheeler' && km > 2) {
    suggestions.push({
      id: 'sug-two-wheeler',
      title: 'Combine short errands into one ride',
      description: 'Short cold-engine trips burn more fuel per km.',
      impact: `Save ~0.3 kg CO₂e & ₹30`,
    });
  }

  // Food suggestion
  const packagedDrinks = Number(inputs.packagedDrinks) || 0;
  if (inputs.foodType === 'delivery_packed' || inputs.foodType === 'meat_heavy') {
    suggestions.push({
      id: 'sug-food',
      title:
        ageGroupId === 'young-explorers'
          ? 'Bring a home-packed tiffin tomorrow'
          : 'Swap one takeaway/heavy meal for home-cooked',
      description:
        'Skips single-use packaging and delivery emissions while trimming food costs.',
      impact:
        ageGroupId === 'campus'
          ? 'Save ~₹120 & 1.5 kg CO₂e'
          : 'Save ~₹180 & 1.5 kg CO₂e',
    });
  } else if (packagedDrinks > 0) {
    const savedInr = packagedDrinks * 30;
    suggestions.push({
      id: 'sug-drinks',
      title: 'Carry a reusable bottle or cup',
      description: `Refilling skips ${packagedDrinks} disposable bottle/cup${packagedDrinks > 1 ? 's' : ''} today.`,
      impact: `Save ~₹${savedInr}/day`,
    });
  }

  // Energy suggestion
  const acHours = Number(inputs.acHours) || 0;
  const kwh = Number(inputs.electricityKwh) || 0;
  if (inputs.energyInputMode !== 'kwh' && acHours >= 3) {
    suggestions.push({
      id: 'sug-ac',
      title: 'Set AC to 24°C–25°C with a ceiling fan',
      description: 'Trimming 1 hour of compressor load saves ~1.2 kg CO₂e.',
      impact: 'Save ~₹12–₹18/day',
    });
  } else if (!inputs.standbyOff) {
    suggestions.push({
      id: 'sug-standby',
      title: 'Switch off standby plugs at night',
      description: 'Turning off idle routers, monitors, and chargers trims ~0.35 kg CO₂e/day.',
      impact: 'Save ~₹150/month',
    });
  } else if (inputs.energyInputMode === 'kwh' && kwh > 8) {
    suggestions.push({
      id: 'sug-kwh',
      title: 'Shift heavy appliances to daylight hours',
      description: 'Full-load cold washes and sun-drying help bring electricity under 7 kWh.',
      impact: 'Save ~1.5 kg CO₂e/day',
    });
  }

  // Shopping / lifestyle suggestion
  if (
    inputs.lifestyleType === 'online_parcel' ||
    inputs.lifestyleType === 'major_electronics'
  ) {
    suggestions.push({
      id: 'sug-shopping',
      title: 'Batch orders or wait 48 hours on impulse buys',
      description: 'Combining deliveries cuts packaging and courier trips.',
      impact: 'Save ~1.5–2.0 kg CO₂e',
    });
  }

  // Always guarantee at least 2 practical suggestions
  if (suggestions.length < 2) {
    const topCategory = Object.entries(categoryEmissions).sort(
      (a, b) => b[1] - a[1],
    )[0]?.[0];

    if (topCategory === 'energy' && !suggestions.some((s) => s.id.startsWith('sug-ac') || s.id.startsWith('sug-standby'))) {
      suggestions.push({
        id: 'sug-energy-general',
        title: 'Use natural daylight before switching on lamps',
        description: 'Daylight and cross-ventilation keep home energy light.',
        impact: 'Save ~0.4 kg CO₂e/day',
      });
    } else if (!suggestions.some((s) => s.id === 'sug-food')) {
      suggestions.push({
        id: 'sug-food-general',
        title: 'Plan one plant-forward meal tomorrow',
        description: 'Lentils, grains, and seasonal veggies carry the lowest footprint.',
        impact: 'Save ~0.7–1.5 kg CO₂e',
      });
    }
  }

  return suggestions.slice(0, 3);
}

export function calculateDailyFootprint(inputs, previousLogs = [], ageGroupId = 'campus') {
  const km = Math.max(0, Number(inputs.commuteKm) || 0);
  const meals = Math.max(1, Number(inputs.mealsCount) || 1);
  const drinks = Math.max(0, Number(inputs.packagedDrinks) || 0);
  const shopUnits = Math.max(0, Number(inputs.shoppingCount) || 0);

  // 1. Transport
  const transportRate =
    EMISSION_FACTORS.transportPerKm[inputs.transportMode] ?? 0;
  const transport = round2(km * transportRate);

  // 2. Food
  const mealRate = EMISSION_FACTORS.foodPerMeal[inputs.foodType] ?? 1.4;
  const food = round2(
    meals * mealRate + drinks * EMISSION_FACTORS.packagedDrinkKg,
  );

  // 3. Electricity / Energy
  let estimatedKwh = 0;
  if (inputs.energyInputMode === 'kwh') {
    estimatedKwh = Math.max(0, Number(inputs.electricityKwh) || 0);
  } else {
    const acHrs = Math.max(0, Number(inputs.acHours) || 0);
    const screenHrs = Math.max(0, Number(inputs.screenHours) || 0);
    estimatedKwh =
      acHrs * EMISSION_FACTORS.acKwhPerHour +
      screenHrs * EMISSION_FACTORS.applianceKwhPerHour +
      1.2; // baseline shared fridge/lighting share
  }
  if (inputs.standbyOff) {
    estimatedKwh = Math.max(0.5, estimatedKwh - EMISSION_FACTORS.standbySavingsKwh);
  }
  estimatedKwh = round2(estimatedKwh);
  const energy = round2(estimatedKwh * EMISSION_FACTORS.electricityKgPerKwh);

  // 4. Lifestyle / Shopping
  const lifestyleRate =
    EMISSION_FACTORS.lifestylePerUnit[inputs.lifestyleType] ?? 0.2;
  const lifestyle = round2(
    inputs.lifestyleType === 'none_reused'
      ? lifestyleRate
      : Math.max(0, shopUnits) * lifestyleRate,
  );

  const categoryEmissions = {
    transport,
    food,
    energy,
    lifestyle,
  };

  const dailyTotalKg = round2(transport + food + energy + lifestyle);

  // Comparison against most recent previous record
  const prev = Array.isArray(previousLogs) && previousLogs.length > 0
    ? previousLogs[0]
    : null;

  let comparison = {
    hasPrevious: false,
    previousKg: null,
    deltaKg: 0,
    deltaPercent: 0,
    direction: 'same',
    label: 'First logged check-in — future logs will compare against today.',
  };

  if (prev && typeof prev.dailyTotalKg === 'number' && prev.dailyTotalKg > 0) {
    const deltaKg = round2(dailyTotalKg - prev.dailyTotalKg);
    const deltaPercent = Math.round((Math.abs(deltaKg) / prev.dailyTotalKg) * 100);
    const direction = deltaKg < -0.05 ? 'down' : deltaKg > 0.05 ? 'up' : 'same';
    const label =
      direction === 'down'
        ? `↘ ${deltaPercent}% lighter (${Math.abs(deltaKg)} kg less than your previous log of ${prev.dailyTotalKg} kg)`
        : direction === 'up'
          ? `↗ ${deltaPercent}% higher (+${deltaKg} kg vs your previous log of ${prev.dailyTotalKg} kg)`
          : `Same as your previous log (${prev.dailyTotalKg} kg CO₂e)`;

    comparison = {
      hasPrevious: true,
      previousKg: prev.dailyTotalKg,
      deltaKg,
      deltaPercent,
      direction,
      label,
    };
  }

  const suggestions = buildPersonalizedSuggestions(
    inputs,
    categoryEmissions,
    ageGroupId,
  );

  return {
    id: `calc_${Date.now()}`,
    createdAt: new Date().toISOString(),
    ageGroupId,
    inputs: { ...inputs },
    categoryEmissions,
    dailyTotalKg,
    estimatedKwh,
    weeklyProjectedKg: round2(dailyTotalKg * 7),
    monthlyProjectedKg: Math.round(dailyTotalKg * 30),
    comparison,
    suggestions,
  };
}
