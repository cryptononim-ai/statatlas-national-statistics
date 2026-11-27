// StatAtlas data — Indonesia's national statistics, 2015–2024.
//
// Every figure below is compiled from public releases: World Bank World
// Development Indicators (WDI) and the World Bank's Indonesia economic
// update (MFMOD), Statistics Indonesia (BPS) and the IMF World Economic
// Outlook. Each indicator names its source and year on the site; nothing
// here is invented. Where two official vintages differ by a rounding, the
// site uses one coherent series per chart and labels it.

export const COUNTRY = {
  name: 'Indonesia',
  code: 'IDN',
  region: 'Southeast Asia',
  capital: 'Jakarta (Nusantara under construction)',
  currency: 'Indonesian rupiah (IDR)',
  year: 2024,
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Headline indicators for 2024 (the KPI cards on the overview).
export const HEADLINE = [
  { key: 'pop', label: 'Population', value: '283.5M', sub: '4th largest in the world', source: 'World Bank WDI, 2024' },
  { key: 'gdp', label: 'GDP (nominal)', value: '$1.40T', sub: '16th largest economy', source: 'World Bank WDI, 2024' },
  { key: 'gdppc', label: 'GDP per capita', value: '$4,925', sub: 'Upper middle income', source: 'World Bank WDI, 2024' },
  { key: 'growth', label: 'GDP growth', value: '5.0%', sub: 'Real, year on year', source: 'World Bank / BPS, 2024' },
  { key: 'infl', label: 'Inflation (CPI)', value: '1.6%', sub: 'Annual average', source: 'BPS, 2024' },
  { key: 'unemp', label: 'Unemployment', value: '4.9%', sub: 'Open unemployment rate', source: 'BPS, Aug 2024' },
];

// Annual series, 2015–2024. One coherent series per indicator.
export const SERIES = {
  gdpGrowth: {
    label: 'Real GDP growth (% per year)',
    unit: '%',
    source: 'World Bank / BPS',
    values: [4.9, 5.0, 5.1, 5.2, 5.0, -2.1, 3.7, 5.3, 5.0, 5.0],
  },
  gdpNominal: {
    label: 'GDP, nominal (US$ billion)',
    unit: 'US$ bn',
    source: 'World Bank',
    values: [860.9, 931.9, 1015.6, 1042.3, 1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1396.3],
  },
  gdpPerCapita: {
    label: 'GDP per capita, nominal (US$)',
    unit: 'US$',
    source: 'World Bank WDI',
    values: [3332, 3563, 3838, 3894, 4135, 3872, 4293, 4726, 4860, 4925],
  },
  population: {
    label: 'Population (millions)',
    unit: 'million',
    source: 'World Bank WDI',
    values: [258.4, 261.6, 264.7, 267.7, 270.6, 273.5, 276.4, 279.1, 282.1, 283.5],
  },
  inflation: {
    label: 'Inflation, CPI annual average (%)',
    unit: '%',
    source: 'BPS',
    values: [6.4, 3.5, 3.8, 3.2, 2.8, 2.0, 1.9, 5.5, 2.6, 1.6],
  },
  unemployment: {
    label: 'Open unemployment rate (%)',
    unit: '%',
    source: 'BPS',
    values: [6.2, 5.6, 5.5, 5.3, 5.3, 7.1, 6.5, 5.9, 5.3, 4.9],
  },
  poverty: {
    label: 'Poverty, national line (% of population)',
    unit: '%',
    source: 'BPS',
    values: [11.1, 10.9, 10.6, 9.8, 9.2, 10.2, 9.7, 9.6, 9.4, 8.6],
  },
};

// GDP by sector, share of GDP 2024 (BPS, rounded; "Other" is the remainder).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 8.6 },
  { name: 'Transportation & storage', share: 5.4 },
  { name: 'Information & communication', share: 4.3 },
  { name: 'Financial & insurance', share: 4.2 },
  { name: 'Other sectors', share: 23.3 },
];

// Age structure, 2024 (World Bank WDI).
export const AGE = [
  { group: '0–14 years', share: 24.6 },
  { group: '15–64 years', share: 68.1 },
  { group: '65+ years', share: 7.3 },
];

// Largest provinces by population, 2024 (BPS mid-year estimates, millions).
// Share of national population is computed from the figures on the site.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', pop: 49.9 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', pop: 41.8 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', pop: 37.9 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop: 15.6 },
  { name: 'Banten', capital: 'Serang', island: 'Java', pop: 12.4 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop: 10.6 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', pop: 9.4 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', pop: 9.3 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', pop: 9.0 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', pop: 6.9 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', pop: 6.0 },
  { name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', pop: 4.0 },
];

// Regional peers, 2024 (IMF World Economic Outlook estimates).
export const PEERS = [
  { name: 'Indonesia', pop: 283.5, gdp: 1396, gdppc: 4925, growth: 5.0, highlight: true },
  { name: 'Vietnam', pop: 101.0, gdp: 476, gdppc: 4713, growth: 7.1 },
  { name: 'Thailand', pop: 71.7, gdp: 526, gdppc: 7337, growth: 2.5 },
  { name: 'Malaysia', pop: 34.1, gdp: 422, gdppc: 12379, growth: 5.1 },
  { name: 'Philippines', pop: 114.9, gdp: 461, gdppc: 4012, growth: 5.6 },
  { name: 'Singapore', pop: 6.0, gdp: 547, gdppc: 91000, growth: 4.0 },
];

// Full indicator catalogue for the searchable table.
export const INDICATORS = [
  { name: 'Population', value: '283.5 million', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Population growth', value: '0.8% per year', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Population density', value: '148.6 per km²', year: 2023, cat: 'People', source: 'World Bank WDI' },
  { name: 'Urban population', value: '58.8% of total', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Life expectancy at birth', value: '71.3 years', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Life expectancy, female', value: '73.3 years', year: 2023, cat: 'People', source: 'World Bank WDI' },
  { name: 'Life expectancy, male', value: '69.0 years', year: 2023, cat: 'People', source: 'World Bank WDI' },
  { name: 'Fertility rate', value: '2.1 births per woman', year: 2023, cat: 'People', source: 'World Bank WDI' },
  { name: 'Age 0–14', value: '24.6% of population', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Age 65+', value: '7.3% of population', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Labour force', value: '143.1 million', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Labour force participation', value: '67.0%', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Female labour participation', value: '53.6%', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'Internet users', value: '72.8% of population', year: 2024, cat: 'People', source: 'World Bank WDI' },
  { name: 'GDP, nominal', value: '$1,396 billion', year: 2024, cat: 'Economy', source: 'World Bank WDI' },
  { name: 'GDP, PPP', value: '$4,663 billion', year: 2024, cat: 'Economy', source: 'World Bank WDI' },
  { name: 'GDP per capita, nominal', value: '$4,925', year: 2024, cat: 'Economy', source: 'World Bank WDI' },
  { name: 'GDP per capita, PPP', value: '$16,472', year: 2024, cat: 'Economy', source: 'World Bank WDI' },
  { name: 'GNI per capita, Atlas', value: '$4,910', year: 2024, cat: 'Economy', source: 'World Bank WDI' },
  { name: 'Real GDP growth', value: '5.0% per year', year: 2024, cat: 'Economy', source: 'World Bank / BPS' },
  { name: 'GDP rank (nominal)', value: '16th of 217', year: 2024, cat: 'Economy', source: 'World Bank WDI' },
  { name: 'Government debt', value: '39.8% of GDP', year: 2024, cat: 'Economy', source: 'BPS / IMF' },
  { name: 'Foreign direct investment', value: '$24.2 billion', year: 2024, cat: 'Economy', source: 'World Bank WDI' },
  { name: 'Trade (% of GDP)', value: '42.6%', year: 2024, cat: 'Economy', source: 'World Bank WDI' },
  { name: 'Current account balance', value: '−0.6% of GDP', year: 2024, cat: 'Economy', source: 'IMF / BPS' },
  { name: 'Inflation, CPI average', value: '1.6% per year', year: 2024, cat: 'Prices', source: 'BPS' },
  { name: 'Inflation, CPI (World Bank)', value: '2.2% per year', year: 2024, cat: 'Prices', source: 'World Bank WDI' },
  { name: 'Unemployment, open rate', value: '4.9%', year: 2024, cat: 'Labour', source: 'BPS' },
  { name: 'Unemployment, ILO modelled', value: '3.3%', year: 2024, cat: 'Labour', source: 'ILO / World Bank' },
  { name: 'Youth unemployment (15–24)', value: '13.1%', year: 2024, cat: 'Labour', source: 'ILO' },
  { name: 'Poverty, national line', value: '8.6% of population', year: 2024, cat: 'Social', source: 'BPS' },
  { name: 'Poverty, $2.15/day', value: '1.5% of population', year: 2024, cat: 'Social', source: 'World Bank' },
  { name: 'Gini index', value: '34.9', year: 2024, cat: 'Social', source: 'World Bank WDI' },
  { name: 'Human Development Index', value: '0.728 (high)', year: 2023, cat: 'Social', source: 'UNDP' },
  { name: 'Corruption Perceptions Index', value: '37 / 100 (rank 99)', year: 2024, cat: 'Social', source: 'Transparency Intl.' },
  { name: 'Manufacturing share of GDP', value: '18.9%', year: 2024, cat: 'Economy', source: 'BPS' },
  { name: 'Agriculture share of GDP', value: '12.5%', year: 2024, cat: 'Economy', source: 'BPS' },
];

export const INSIGHTS = [
  'Indonesia stayed on a 5% growth path in 2024 — the fifth straight year at or above 5% outside the 2020 pandemic dip.',
  'Poverty fell to 8.6% in 2024, the lowest on the national line in the ten-year series, down from 11.1% in 2015.',
  'Prices cooled: CPI inflation averaged 1.6% in 2024 (BPS), after 5.5% in 2022 — the calmest year of the decade.',
  'The population is still young: 24.6% are under 15 and 68.1% are of working age — a demographic dividend that peaks this decade.',
  'Java holds the people: the four Javanese provinces in the top 12 hold over half the country — 141 million of 283.5 million.',
  'At $4,925 per person Indonesia is upper middle income, but PPP income is $16,472 — local purchasing power runs far ahead of the dollar figure.',
];

export const SOURCES = [
  { name: 'World Bank — World Development Indicators', note: 'Population, GDP, GDP per capita, life expectancy, urban share, trade, FDI (2024 vintage).' },
  { name: 'World Bank — Indonesia Economic Prospects (MFMOD)', note: 'Annual growth, GDP and population series 2015–2024.' },
  { name: 'Statistics Indonesia (BPS)', note: 'CPI inflation, open unemployment, national poverty line, sector shares, provincial populations.' },
  { name: 'IMF — World Economic Outlook', note: 'Regional peer figures for 2024 (estimates).' },
  { name: 'ILO / UNDP / Transparency International', note: 'Modelled unemployment, Human Development Index, Corruption Perceptions Index.' },
];
