import capitalGains from "../data/capitalGains.json";
import holdings from "../data/holdings.json";

export const getCapitalGains = () =>
  new Promise((resolve) =>
    setTimeout(() => resolve(capitalGains), 500)
  );

export const getHoldings = () =>
  new Promise((resolve) =>
    setTimeout(() => resolve(holdings), 500)
  );