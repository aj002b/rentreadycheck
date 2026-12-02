import { hourlyWageForAnnual } from "@/lib/incomeRent";

export type UsRegion = "Midwest" | "Northeast" | "South" | "West";
export type BedroomCount = 0 | 1 | 2 | 3 | 4;
export type AffordabilityRule = "3x" | "30%" | "2.5x";

export type HudStateRent = {
  code: string;
  name: string;
  region: UsRegion;
  pop2024: number;
  fmr0: number;
  fmr1: number;
  fmr2: number;
  fmr3: number;
  fmr4: number;
  highestAreaName: string;
  highestArea1Br: number;
  lowestAreaName: string;
  lowestArea1Br: number;
};

export const HUD_FMR_FISCAL_YEAR = "FY 2027";
export const HUD_FMR_TEMPORAL_COVERAGE = "2026-10/2027-09";
export const HUD_FMR_SOURCE_URL = "https://www.huduser.gov/portal/datasets/fmr.html";
export const HUD_FMR_CSV_PATH = "/data/us-hud-fy2027-rent-affordability-by-state.csv";

// Population-weighted (2024) US average across all 50 states + Washington, D.C.,
// calculated from official HUD FY 2027 county & HUD Metro FMR Area data.
export const usNationalHudFmr = {
  pop2024: 334922499,
  fmr0: 1379,
  fmr1: 1478,
  fmr2: 1761,
  fmr3: 2266,
  fmr4: 2607,
} as const;

// Population-weighted (pop2024) state Fair Market Rents for FY 2027.
// HUD Fair Market Rent represents the 40th-percentile gross rent (rent + basic utilities)
// for standard-quality units in each HUD area.
export const hudStateRents: readonly HudStateRent[] = [
  { code: "AL", name: "Alabama", region: "South", pop2024: 5086768, fmr0: 949, fmr1: 1010, fmr2: 1170, fmr3: 1500, fmr4: 1728, highestAreaName: "Daphne-Fairhope-Foley, AL", highestArea1Br: 1317, lowestAreaName: "DeKalb County, AL", lowestArea1Br: 704 },
  { code: "AK", name: "Alaska", region: "West", pop2024: 735706, fmr0: 1098, fmr1: 1187, fmr2: 1519, fmr3: 2070, fmr4: 2484, highestAreaName: "Aleutians West Census Area, AK", highestArea1Br: 1830, lowestAreaName: "Kusilvak Census Area", lowestArea1Br: 824 },
  { code: "AZ", name: "Arizona", region: "West", pop2024: 7378838, fmr0: 1261, fmr1: 1361, fmr2: 1616, fmr3: 2149, fmr4: 2397, highestAreaName: "Flagstaff, AZ", highestArea1Br: 1555, lowestAreaName: "La Paz County, AZ", lowestArea1Br: 792 },
  { code: "AR", name: "Arkansas", region: "South", pop2024: 3049391, fmr0: 818, fmr1: 873, fmr2: 1061, fmr3: 1414, fmr4: 1639, highestAreaName: "Memphis, TN-MS-AR", highestArea1Br: 1191, lowestAreaName: "Mississippi County, AR", lowestArea1Br: 695 },
  { code: "CA", name: "California", region: "West", pop2024: 39287377, fmr0: 1986, fmr1: 2151, fmr2: 2632, fmr3: 3457, fmr4: 3986, highestAreaName: "Santa Cruz-Watsonville, CA", highestArea1Br: 3390, lowestAreaName: "Modoc County, CA", lowestArea1Br: 856 },
  { code: "CO", name: "Colorado", region: "West", pop2024: 5862189, fmr0: 1497, fmr1: 1606, fmr2: 1916, fmr3: 2538, fmr4: 2884, highestAreaName: "Pitkin County, CO", highestArea1Br: 2169, lowestAreaName: "Baca County, CO", lowestArea1Br: 775 },
  { code: "CT", name: "Connecticut", region: "Northeast", pop2024: 3624508, fmr0: 1444, fmr1: 1670, fmr2: 2033, fmr3: 2480, fmr4: 2901, highestAreaName: "Bridgeport-Stamford-Danbury, CT", highestArea1Br: 2071, lowestAreaName: "Northeastern Connecticut Planning Region, CT", lowestArea1Br: 1262 },
  { code: "DE", name: "Delaware", region: "South", pop2024: 1021191, fmr0: 1335, fmr1: 1407, fmr2: 1727, fmr3: 2128, fmr4: 2416, highestAreaName: "Philadelphia-Camden-Wilmington, PA-NJ-DE-MD", highestArea1Br: 1558, lowestAreaName: "Sussex County, DE", lowestArea1Br: 1147 },
  { code: "DC", name: "District of Columbia", region: "South", pop2024: 681294, fmr0: 2111, fmr1: 2204, fmr2: 2438, fmr3: 3107, fmr4: 3658, highestAreaName: "Washington-Arlington-Alexandria, DC-VA-MD", highestArea1Br: 2204, lowestAreaName: "Washington-Arlington-Alexandria, DC-VA-MD", lowestArea1Br: 2204 },
  { code: "FL", name: "Florida", region: "South", pop2024: 22416077, fmr0: 1566, fmr1: 1665, fmr2: 1962, fmr3: 2532, fmr4: 2947, highestAreaName: "Miami-Miami Beach-Kendall, FL", highestArea1Br: 2121, lowestAreaName: "Jackson County, FL", lowestArea1Br: 733 },
  { code: "GA", name: "Georgia", region: "South", pop2024: 10940407, fmr0: 1305, fmr1: 1374, fmr2: 1528, fmr3: 1865, fmr4: 2203, highestAreaName: "Atlanta-Sandy Springs-Roswell, GA", highestArea1Br: 1619, lowestAreaName: "Colquitt County, GA", lowestArea1Br: 766 },
  { code: "HI", name: "Hawaii", region: "West", pop2024: 1445235, fmr0: 1793, fmr1: 1895, fmr2: 2467, fmr3: 3325, fmr4: 3980, highestAreaName: "Kahului-Wailuku-Lahaina, HI", highestArea1Br: 2030, lowestAreaName: "Kauai County, HI", lowestArea1Br: 1609 },
  { code: "ID", name: "Idaho", region: "West", pop2024: 1934262, fmr0: 1049, fmr1: 1132, fmr2: 1367, fmr3: 1888, fmr4: 2279, highestAreaName: "Boise City, ID", highestArea1Br: 1295, lowestAreaName: "Lewis County, ID", lowestArea1Br: 775 },
  { code: "IL", name: "Illinois", region: "Midwest", pop2024: 12694798, fmr0: 1401, fmr1: 1489, fmr2: 1724, fmr3: 2220, fmr4: 2524, highestAreaName: "Kendall County, IL", highestArea1Br: 1790, lowestAreaName: "Knox County, IL", lowestArea1Br: 711 },
  { code: "IN", name: "Indiana", region: "Midwest", pop2024: 6851073, fmr0: 1005, fmr1: 1082, fmr2: 1302, fmr3: 1642, fmr4: 1904, highestAreaName: "Indianapolis-Carmel, IN", highestArea1Br: 1336, lowestAreaName: "Wayne County, IN", lowestArea1Br: 775 },
  { code: "IA", name: "Iowa", region: "Midwest", pop2024: 3210507, fmr0: 846, fmr1: 902, fmr2: 1113, fmr3: 1475, fmr4: 1649, highestAreaName: "Omaha-Council Bluffs, NE-IA", highestArea1Br: 1219, lowestAreaName: "Clinton County, IA", lowestArea1Br: 709 },
  { code: "KS", name: "Kansas", region: "Midwest", pop2024: 2947197, fmr0: 934, fmr1: 1004, fmr2: 1212, fmr3: 1593, fmr4: 1879, highestAreaName: "Kansas City, MO-KS", highestArea1Br: 1366, lowestAreaName: "Cowley County, KS", lowestArea1Br: 735 },
  { code: "KY", name: "Kentucky", region: "South", pop2024: 4534824, fmr0: 854, fmr1: 946, fmr2: 1155, fmr3: 1500, fmr4: 1708, highestAreaName: "Lexington-Fayette, KY", highestArea1Br: 1205, lowestAreaName: "Whitley County, KY", lowestArea1Br: 695 },
  { code: "LA", name: "Louisiana", region: "South", pop2024: 4611961, fmr0: 895, fmr1: 973, fmr2: 1161, fmr3: 1485, fmr4: 1723, highestAreaName: "New Orleans-Metairie, LA", highestArea1Br: 1229, lowestAreaName: "St. Landry Parish, LA", lowestArea1Br: 682 },
  { code: "ME", name: "Maine", region: "Northeast", pop2024: 1387817, fmr0: 1260, fmr1: 1362, fmr2: 1714, fmr3: 2215, fmr4: 2485, highestAreaName: "Portland, ME", highestArea1Br: 1864, lowestAreaName: "Aroostook County, ME", lowestArea1Br: 898 },
  { code: "MD", name: "Maryland", region: "South", pop2024: 6206011, fmr0: 1704, fmr1: 1801, fmr2: 2103, fmr3: 2664, fmr4: 3052, highestAreaName: "Washington-Arlington-Alexandria, DC-VA-MD", highestArea1Br: 2204, lowestAreaName: "Garrett County, MD", lowestArea1Br: 877 },
  { code: "MA", name: "Massachusetts", region: "Northeast", pop2024: 7044056, fmr0: 1994, fmr1: 2087, fmr2: 2566, fmr3: 3111, fmr4: 3453, highestAreaName: "Nantucket County, MA", highestArea1Br: 2739, lowestAreaName: "Western Worcester County, MA", lowestArea1Br: 1288 },
  { code: "MI", name: "Michigan", region: "Midwest", pop2024: 10077761, fmr0: 1003, fmr1: 1101, fmr2: 1361, fmr3: 1697, fmr4: 1873, highestAreaName: "Ann Arbor, MI", highestArea1Br: 1503, lowestAreaName: "Sanilac County, MI", lowestArea1Br: 775 },
  { code: "MN", name: "Minnesota", region: "Midwest", pop2024: 5739445, fmr0: 1102, fmr1: 1231, fmr2: 1507, fmr3: 1980, fmr4: 2243, highestAreaName: "Minneapolis-St. Paul-Bloomington, MN-WI", highestArea1Br: 1427, lowestAreaName: "Cass County, MN", lowestArea1Br: 775 },
  { code: "MS", name: "Mississippi", region: "South", pop2024: 2946779, fmr0: 883, fmr1: 928, fmr2: 1087, fmr3: 1371, fmr4: 1518, highestAreaName: "Memphis, TN-MS-AR", highestArea1Br: 1191, lowestAreaName: "Lincoln County, MS", lowestArea1Br: 692 },
  { code: "MO", name: "Missouri", region: "Midwest", pop2024: 6191814, fmr0: 979, fmr1: 1035, fmr2: 1250, fmr3: 1631, fmr4: 1895, highestAreaName: "Kansas City, MO-KS", highestArea1Br: 1366, lowestAreaName: "Jefferson City, MO", lowestArea1Br: 735 },
  { code: "MT", name: "Montana", region: "West", pop2024: 1116875, fmr0: 1114, fmr1: 1223, fmr2: 1529, fmr3: 2086, fmr4: 2430, highestAreaName: "Bozeman, MT", highestArea1Br: 1612, lowestAreaName: "Powder River County, MT", lowestArea1Br: 807 },
  { code: "NE", name: "Nebraska", region: "Midwest", pop2024: 1978707, fmr0: 977, fmr1: 1036, fmr2: 1260, fmr3: 1659, fmr4: 1883, highestAreaName: "Omaha-Council Bluffs, NE-IA", highestArea1Br: 1219, lowestAreaName: "Red Willow County, NE", lowestArea1Br: 775 },
  { code: "NV", name: "Nevada", region: "West", pop2024: 3184612, fmr0: 1272, fmr1: 1397, fmr2: 1672, fmr3: 2284, fmr4: 2635, highestAreaName: "Reno, NV", highestArea1Br: 1460, lowestAreaName: "Pershing County, NV", lowestArea1Br: 855 },
  { code: "NH", name: "New Hampshire", region: "Northeast", pop2024: 1394868, fmr0: 1425, fmr1: 1556, fmr2: 2010, fmr3: 2534, fmr4: 2762, highestAreaName: "Boston-Cambridge-Quincy, MA-NH", highestArea1Br: 2518, lowestAreaName: "Coos County, NH", lowestArea1Br: 946 },
  { code: "NJ", name: "New Jersey", region: "Northeast", pop2024: 9343809, fmr0: 1725, fmr1: 1891, fmr2: 2268, fmr3: 2793, fmr4: 3206, highestAreaName: "Jersey City, NJ", highestArea1Br: 2514, lowestAreaName: "Vineland, NJ", lowestArea1Br: 1420 },
  { code: "NM", name: "New Mexico", region: "West", pop2024: 2120246, fmr0: 935, fmr1: 1051, fmr2: 1282, fmr3: 1716, fmr4: 1982, highestAreaName: "Los Alamos County, NM", highestArea1Br: 1433, lowestAreaName: "Guadalupe County, NM", lowestArea1Br: 775 },
  { code: "NY", name: "New York", region: "Northeast", pop2024: 19852366, fmr0: 1968, fmr1: 2120, fmr2: 2402, fmr3: 3028, fmr4: 3310, highestAreaName: "New York, NY", highestArea1Br: 2729, lowestAreaName: "Allegany County, NY", lowestArea1Br: 775 },
  { code: "NC", name: "North Carolina", region: "South", pop2024: 10730404, fmr0: 1215, fmr1: 1282, fmr2: 1441, fmr3: 1823, fmr4: 2256, highestAreaName: "Asheville, NC", highestArea1Br: 1714, lowestAreaName: "Rockingham County, NC", lowestArea1Br: 774 },
  { code: "ND", name: "North Dakota", region: "Midwest", pop2024: 784841, fmr0: 847, fmr1: 911, fmr2: 1102, fmr3: 1502, fmr4: 1789, highestAreaName: "Divide County, ND", highestArea1Br: 1461, lowestAreaName: "Richland County, ND", lowestArea1Br: 775 },
  { code: "OH", name: "Ohio", region: "Midwest", pop2024: 11810293, fmr0: 948, fmr1: 1027, fmr2: 1273, fmr3: 1603, fmr4: 1779, highestAreaName: "Columbus, OH", highestArea1Br: 1346, lowestAreaName: "Holmes County, OH", lowestArea1Br: 767 },
  { code: "OK", name: "Oklahoma", region: "South", pop2024: 4028634, fmr0: 857, fmr1: 914, fmr2: 1127, fmr3: 1499, fmr4: 1708, highestAreaName: "Oklahoma City, OK", highestArea1Br: 1040, lowestAreaName: "Le Flore County, OK", lowestArea1Br: 700 },
  { code: "OR", name: "Oregon", region: "West", pop2024: 4254293, fmr0: 1311, fmr1: 1397, fmr2: 1691, fmr3: 2315, fmr4: 2749, highestAreaName: "Portland-Vancouver-Hillsboro, OR-WA", highestArea1Br: 1633, lowestAreaName: "Morrow County, OR", lowestArea1Br: 775 },
  { code: "PA", name: "Pennsylvania", region: "Northeast", pop2024: 13018639, fmr0: 1149, fmr1: 1257, fmr2: 1528, fmr3: 1909, fmr4: 2082, highestAreaName: "Philadelphia-Camden-Wilmington, PA-NJ-DE-MD", highestArea1Br: 1558, lowestAreaName: "Venango County, PA", lowestArea1Br: 775 },
  { code: "RI", name: "Rhode Island", region: "Northeast", pop2024: 1101801, fmr0: 1448, fmr1: 1528, fmr2: 1911, fmr3: 2358, fmr4: 2693, highestAreaName: "Newport-Middleton-Portsmouth, RI", highestArea1Br: 1916, lowestAreaName: "Westerly-Hopkinton-New Shoreham, RI", lowestArea1Br: 1400 },
  { code: "SC", name: "South Carolina", region: "South", pop2024: 5296225, fmr0: 1168, fmr1: 1243, fmr2: 1391, fmr3: 1715, fmr4: 2003, highestAreaName: "Beaufort County, SC", highestArea1Br: 1844, lowestAreaName: "Chesterfield County, SC", lowestArea1Br: 677 },
  { code: "SD", name: "South Dakota", region: "Midwest", pop2024: 907428, fmr0: 862, fmr1: 958, fmr2: 1187, fmr3: 1579, fmr4: 1926, highestAreaName: "Rapid City, SD", highestArea1Br: 1093, lowestAreaName: "Brown County, SD", lowestArea1Br: 775 },
  { code: "TN", name: "Tennessee", region: "South", pop2024: 7066383, fmr0: 1141, fmr1: 1196, fmr2: 1381, fmr3: 1771, fmr4: 2054, highestAreaName: "Nashville-Davidson-Murfreesboro-Franklin, TN", highestArea1Br: 1650, lowestAreaName: "Gibson County, TN", lowestArea1Br: 761 },
  { code: "TX", name: "Texas", region: "South", pop2024: 30188424, fmr0: 1192, fmr1: 1247, fmr2: 1488, fmr3: 1939, fmr4: 2341, highestAreaName: "Dallas, TX", highestArea1Br: 1536, lowestAreaName: "Starr County, TX", lowestArea1Br: 775 },
  { code: "UT", name: "Utah", region: "West", pop2024: 3392331, fmr0: 1153, fmr1: 1231, fmr2: 1493, fmr3: 2004, fmr4: 2368, highestAreaName: "Summit County, UT", highestArea1Br: 1899, lowestAreaName: "San Juan County, UT", lowestArea1Br: 797 },
  { code: "VT", name: "Vermont", region: "Northeast", pop2024: 647106, fmr0: 1317, fmr1: 1431, fmr2: 1773, fmr3: 2247, fmr4: 2474, highestAreaName: "Burlington-South Burlington, VT", highestArea1Br: 1719, lowestAreaName: "Essex County, VT", lowestArea1Br: 1072 },
  { code: "VA", name: "Virginia", region: "South", pop2024: 8705170, fmr0: 1536, fmr1: 1596, fmr2: 1792, fmr3: 2326, fmr4: 2752, highestAreaName: "Washington-Arlington-Alexandria, DC-VA-MD", highestArea1Br: 2204, lowestAreaName: "Lee County, VA", lowestArea1Br: 721 },
  { code: "WA", name: "Washington", region: "West", pop2024: 7816116, fmr0: 1600, fmr1: 1701, fmr2: 2044, fmr3: 2728, fmr4: 3214, highestAreaName: "Seattle-Bellevue, WA", highestArea1Br: 2180, lowestAreaName: "Ferry County, WA", lowestArea1Br: 809 },
  { code: "WV", name: "West Virginia", region: "South", pop2024: 1778373, fmr0: 781, fmr1: 840, fmr2: 1039, fmr3: 1346, fmr4: 1522, highestAreaName: "Winchester, VA-WV", highestArea1Br: 1180, lowestAreaName: "Boone County, WV", lowestArea1Br: 722 },
  { code: "WI", name: "Wisconsin", region: "Midwest", pop2024: 5914872, fmr0: 941, fmr1: 1020, fmr2: 1251, fmr3: 1602, fmr4: 1759, highestAreaName: "Minneapolis-St. Paul-Bloomington, MN-WI", highestArea1Br: 1427, lowestAreaName: "Manitowoc County, WI", lowestArea1Br: 775 },
  { code: "WY", name: "Wyoming", region: "West", pop2024: 582397, fmr0: 810, fmr1: 865, fmr2: 1094, fmr3: 1478, fmr4: 1813, highestAreaName: "Teton County, WY", highestArea1Br: 1287, lowestAreaName: "Uinta County, WY", lowestArea1Br: 764 },
] as const;

export function getStateFmr(
  state: Pick<HudStateRent, "fmr0" | "fmr1" | "fmr2" | "fmr3" | "fmr4">,
  bedrooms: BedroomCount,
): number {
  switch (bedrooms) {
    case 0:
      return state.fmr0;
    case 1:
      return state.fmr1;
    case 2:
      return state.fmr2;
    case 3:
      return state.fmr3;
    case 4:
      return state.fmr4;
  }
}

export function bedroomLabel(bedrooms: BedroomCount): string {
  switch (bedrooms) {
    case 0:
      return "Studio";
    case 1:
      return "1-Bedroom";
    case 2:
      return "2-Bedroom";
    case 3:
      return "3-Bedroom";
    case 4:
      return "4-Bedroom";
  }
}

export function incomeNeededForFmr(monthlyRent: number, rule: AffordabilityRule = "3x") {
  const multiplier = rule === "30%" ? 1 / 0.3 : rule === "2.5x" ? 2.5 : 3;
  const monthly = monthlyRent * multiplier;
  const annual = monthly * 12;
  const hourly = hourlyWageForAnnual(annual);
  return { monthly, annual, hourly };
}

export function statesSortedByFmr(bedrooms: BedroomCount = 1): HudStateRent[] {
  return [...hudStateRents].sort((a, b) => getStateFmr(a, bedrooms) - getStateFmr(b, bedrooms));
}

export function affordableStatesForRentCap(
  monthlyRentCap: number,
  bedrooms: BedroomCount = 1,
) {
  const sorted = statesSortedByFmr(bedrooms);
  const affordable = sorted.filter((s) => getStateFmr(s, bedrooms) <= monthlyRentCap);
  const unaffordable = sorted.filter((s) => getStateFmr(s, bedrooms) > monthlyRentCap);
  return {
    affordable,
    unaffordable,
    cheapest: sorted[0],
    priciest: sorted[sorted.length - 1],
  };
}

export function statesNearRent(
  monthlyRent: number,
  bedrooms: BedroomCount = 1,
  limit = 4,
): HudStateRent[] {
  return [...hudStateRents]
    .sort((a, b) => Math.abs(getStateFmr(a, bedrooms) - monthlyRent) - Math.abs(getStateFmr(b, bedrooms) - monthlyRent))
    .slice(0, limit);
}
