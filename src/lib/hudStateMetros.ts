import { hudStateRents, type HudStateRent } from "@/lib/hudStateRents";

export type HudMetroFmr = {
  name: string;
  pop2024: number;
  fmr0: number;
  fmr1: number;
  fmr2: number;
  fmr3: number;
};

export type StateRentLandingData = {
  code: string;
  slug: string;
  routeSlug: string;
  name: string;
  totalMetros: number;
  totalCounties: number;
  metros: readonly HudMetroFmr[];
};

// Major HUD Metro FMR Areas for the 15 largest US rental states, extracted directly
// from official FY 2027 HUD Fair Market Rents (sorted by 2024 population, always
// including the state's highest-cost HUD metro area).
export const stateRentLandingPages: readonly StateRentLandingData[] = [
  {
    code: "CA",
    slug: "california",
    routeSlug: "income-needed-to-rent-in-california",
    name: "California",
    totalMetros: 30,
    totalCounties: 58,
    metros: [
      { name: "Santa Cruz-Watsonville, CA", pop2024: 264926, fmr0: 3230, fmr1: 3390, fmr2: 4254, fmr3: 5531 },
      { name: "San Francisco, CA", pop2024: 1830544, fmr0: 2574, fmr1: 3003, fmr2: 3697, fmr3: 4832 },
      { name: "San Jose-Sunnyvale-Santa Clara, CA", pop2024: 1902047, fmr0: 2458, fmr1: 2778, fmr2: 3272, fmr3: 4396 },
      { name: "Santa Ana-Anaheim-Irvine, CA", pop2024: 3165820, fmr0: 2580, fmr1: 2610, fmr2: 3057, fmr3: 4153 },
      { name: "Los Angeles-Long Beach-Glendale, CA", pop2024: 9808667, fmr0: 2151, fmr1: 2402, fmr2: 2964, fmr3: 3760 },
      { name: "San Diego-Chula Vista-Carlsbad, CA", pop2024: 3288774, fmr0: 2192, fmr1: 2335, fmr2: 2823, fmr3: 3743 },
      { name: "Oakland-Fremont, CA", pop2024: 2814485, fmr0: 2088, fmr1: 2290, fmr2: 2805, fmr3: 3592 },
      { name: "Oxnard-Thousand Oaks-Ventura, CA", pop2024: 837469, fmr0: 1827, fmr1: 2035, fmr2: 2424, fmr3: 3287 },
      { name: "Sacramento-Roseville-Arden-Arcade, CA", pop2024: 2205824, fmr0: 1742, fmr1: 1793, fmr2: 2201, fmr3: 2887 },
      { name: "Riverside-San Bernardino-Ontario, CA", pop2024: 4675704, fmr0: 1605, fmr1: 1705, fmr2: 2103, fmr3: 2771 },
      { name: "Stockton-Lodi, CA", pop2024: 797334, fmr0: 1525, fmr1: 1628, fmr2: 2015, fmr3: 2790 },
      { name: "Fresno, CA", pop2024: 1016725, fmr0: 1354, fmr1: 1363, fmr2: 1685, fmr3: 2333 },
      { name: "Bakersfield-Delano, CA", pop2024: 915075, fmr0: 1265, fmr1: 1273, fmr2: 1656, fmr3: 2293 },
    ],
  },
  {
    code: "TX",
    slug: "texas",
    routeSlug: "income-needed-to-rent-in-texas",
    name: "Texas",
    totalMetros: 47,
    totalCounties: 254,
    metros: [
      { name: "Dallas, TX", pop2024: 5382430, fmr0: 1491, fmr1: 1536, fmr2: 1807, fmr3: 2275 },
      { name: "Austin-Round Rock-San Marcos, TX", pop2024: 2426592, fmr0: 1447, fmr1: 1530, fmr2: 1817, fmr3: 2292 },
      { name: "Fort Worth-Arlington, TX", pop2024: 2528155, fmr0: 1461, fmr1: 1481, fmr2: 1745, fmr3: 2284 },
      { name: "Houston-The Woodlands-Sugar Land, TX", pop2024: 6991922, fmr0: 1233, fmr1: 1261, fmr2: 1497, fmr3: 2017 },
      { name: "Brazoria County, TX", pop2024: 391255, fmr0: 1021, fmr1: 1212, fmr2: 1319, fmr3: 1790 },
      { name: "San Antonio-New Braunfels, TX", pop2024: 2509611, fmr0: 1099, fmr1: 1196, fmr2: 1441, fmr3: 1864 },
      { name: "Corpus Christi, TX", pop2024: 423136, fmr0: 1066, fmr1: 1176, fmr2: 1421, fmr3: 1855 },
      { name: "Beaumont-Port Arthur, TX", pop2024: 396827, fmr0: 980, fmr1: 986, fmr2: 1218, fmr3: 1588 },
      { name: "El Paso, TX", pop2024: 870779, fmr0: 798, fmr1: 969, fmr2: 1146, fmr3: 1559 },
      { name: "Killeen-Temple, TX", pop2024: 471645, fmr0: 921, fmr1: 927, fmr2: 1138, fmr3: 1576 },
      { name: "Brownsville-Harlingen, TX", pop2024: 426120, fmr0: 827, fmr1: 884, fmr2: 1042, fmr3: 1393 },
      { name: "McAllen-Edinburg-Mission, TX", pop2024: 891977, fmr0: 801, fmr1: 806, fmr2: 1017, fmr3: 1305 },
    ],
  },
  {
    code: "FL",
    slug: "florida",
    routeSlug: "income-needed-to-rent-in-florida",
    name: "Florida",
    totalMetros: 30,
    totalCounties: 67,
    metros: [
      { name: "Miami-Miami Beach-Kendall, FL", pop2024: 2738356, fmr0: 1953, fmr1: 2121, fmr2: 2564, fmr3: 3277 },
      { name: "West Palm Beach-Boca Raton, FL", pop2024: 1533806, fmr0: 1907, fmr1: 2008, fmr2: 2349, fmr3: 3052 },
      { name: "Fort Lauderdale, FL", pop2024: 1977129, fmr0: 1759, fmr1: 1902, fmr2: 2321, fmr3: 3172 },
      { name: "North Port-Bradenton-Sarasota, FL", pop2024: 889339, fmr0: 1749, fmr1: 1876, fmr2: 2188, fmr3: 2775 },
      { name: "Orlando-Kissimmee-Sanford, FL", pop2024: 2793746, fmr0: 1658, fmr1: 1726, fmr2: 1959, fmr3: 2445 },
      { name: "Tampa-St. Petersburg-Clearwater, FL", pop2024: 3304691, fmr0: 1597, fmr1: 1648, fmr2: 1917, fmr3: 2448 },
      { name: "Cape Coral-Fort Myers, FL", pop2024: 817666, fmr0: 1555, fmr1: 1564, fmr2: 1835, fmr3: 2373 },
      { name: "Palm Bay-Melbourne-Titusville, FL", pop2024: 632780, fmr0: 1327, fmr1: 1525, fmr2: 1779, fmr3: 2382 },
      { name: "Jacksonville, FL", pop2024: 1655530, fmr0: 1401, fmr1: 1421, fmr2: 1694, fmr3: 2077 },
      { name: "Deltona-Daytona Beach-Ormond Beach, FL", pop2024: 579622, fmr0: 1258, fmr1: 1363, fmr2: 1673, fmr3: 2204 },
      { name: "Pensacola-Ferry Pass-Brent, FL", pop2024: 524395, fmr0: 1154, fmr1: 1359, fmr2: 1548, fmr3: 2034 },
      { name: "Lakeland-Winter Haven, FL", pop2024: 790694, fmr0: 1258, fmr1: 1338, fmr2: 1608, fmr3: 2212 },
    ],
  },
  {
    code: "NY",
    slug: "new-york",
    routeSlug: "income-needed-to-rent-in-new-york",
    name: "New York",
    totalMetros: 14,
    totalCounties: 62,
    metros: [
      { name: "New York, NY", pop2024: 9923511, fmr0: 2593, fmr1: 2729, fmr2: 2971, fmr3: 3760 },
      { name: "Nassau-Suffolk, NY", pop2024: 2919737, fmr0: 1964, fmr1: 2285, fmr2: 2689, fmr3: 3458 },
      { name: "Kiryas Joel-Poughkeepsie-Newburgh, NY", pop2024: 704836, fmr0: 1484, fmr1: 1659, fmr2: 2131, fmr3: 2685 },
      { name: "Kingston, NY", pop2024: 182601, fmr0: 1308, fmr1: 1436, fmr2: 1878, fmr3: 2282 },
      { name: "Albany-Schenectady-Troy, NY", pop2024: 906052, fmr0: 1238, fmr1: 1425, fmr2: 1711, fmr3: 2039 },
      { name: "Buffalo-Cheektowaga, NY", pop2024: 1161343, fmr0: 1178, fmr1: 1203, fmr2: 1423, fmr3: 1732 },
      { name: "Syracuse, NY", pop2024: 656410, fmr0: 1050, fmr1: 1196, fmr2: 1493, fmr3: 1808 },
      { name: "Rochester, NY", pop2024: 1058413, fmr0: 1005, fmr1: 1131, fmr2: 1416, fmr3: 1706 },
      { name: "Watertown-Fort Drum, NY", pop2024: 115040, fmr0: 1012, fmr1: 1111, fmr2: 1453, fmr3: 1995 },
      { name: "Glens Falls, NY", pop2024: 126039, fmr0: 1066, fmr1: 1073, fmr2: 1347, fmr3: 1745 },
      { name: "Binghamton, NY", pop2024: 245242, fmr0: 849, fmr1: 954, fmr2: 1219, fmr3: 1535 },
      { name: "Utica-Rome, NY", pop2024: 288881, fmr0: 857, fmr1: 946, fmr2: 1210, fmr3: 1442 },
    ],
  },
  {
    code: "PA",
    slug: "pennsylvania",
    routeSlug: "income-needed-to-rent-in-pennsylvania",
    name: "Pennsylvania",
    totalMetros: 18,
    totalCounties: 67,
    metros: [
      { name: "Philadelphia-Camden-Wilmington, PA-NJ-DE-MD", pop2024: 4221802, fmr0: 1438, fmr1: 1558, fmr2: 1860, fmr3: 2216 },
      { name: "Allentown-Bethlehem-Easton, PA", pop2024: 762754, fmr0: 1302, fmr1: 1519, fmr2: 1839, fmr3: 2306 },
      { name: "Harrisburg-Carlisle, PA", pop2024: 604155, fmr0: 1166, fmr1: 1285, fmr2: 1598, fmr3: 2055 },
      { name: "State College, PA", pop2024: 158576, fmr0: 1274, fmr1: 1282, fmr2: 1537, fmr3: 1977 },
      { name: "Lancaster, PA", pop2024: 557931, fmr0: 1152, fmr1: 1256, fmr2: 1553, fmr3: 1978 },
      { name: "Pittsburgh, PA", pop2024: 2290294, fmr0: 1075, fmr1: 1146, fmr2: 1389, fmr3: 1773 },
      { name: "Reading, PA", pop2024: 433015, fmr0: 978, fmr1: 1114, fmr2: 1418, fmr3: 1744 },
      { name: "Scranton-Wilkes-Barre, PA", pop2024: 569788, fmr0: 949, fmr1: 1106, fmr2: 1363, fmr3: 1786 },
      { name: "Chambersburg, PA", pop2024: 157379, fmr0: 923, fmr1: 1071, fmr2: 1325, fmr3: 1770 },
      { name: "Lebanon, PA", pop2024: 144186, fmr0: 991, fmr1: 1071, fmr2: 1353, fmr3: 1742 },
      { name: "York-Hanover, PA", pop2024: 462924, fmr0: 951, fmr1: 1042, fmr2: 1327, fmr3: 1757 },
      { name: "Erie, PA", pop2024: 269052, fmr0: 753, fmr1: 851, fmr2: 1091, fmr3: 1350 },
    ],
  },
  {
    code: "IL",
    slug: "illinois",
    routeSlug: "income-needed-to-rent-in-illinois",
    name: "Illinois",
    totalMetros: 18,
    totalCounties: 102,
    metros: [
      { name: "Kendall County, IL", pop2024: 137675, fmr0: 1778, fmr1: 1790, fmr2: 2341, fmr3: 3042 },
      { name: "Chicago-Joliet-Naperville, IL", pop2024: 8357645, fmr0: 1678, fmr1: 1780, fmr2: 2011, fmr3: 2586 },
      { name: "DeKalb County, IL", pop2024: 100703, fmr0: 1052, fmr1: 1155, fmr2: 1481, fmr3: 2006 },
      { name: "St. Louis, MO-IL", pop2024: 615526, fmr0: 1064, fmr1: 1104, fmr2: 1349, fmr3: 1731 },
      { name: "Kankakee, IL", pop2024: 106635, fmr0: 939, fmr1: 1031, fmr2: 1349, fmr3: 1775 },
      { name: "Champaign-Urbana, IL", pop2024: 225436, fmr0: 983, fmr1: 996, fmr2: 1173, fmr3: 1474 },
      { name: "Bloomington, IL", pop2024: 171556, fmr0: 941, fmr1: 996, fmr2: 1287, fmr3: 1685 },
      { name: "Springfield, IL", pop2024: 207042, fmr0: 861, fmr1: 977, fmr2: 1237, fmr3: 1631 },
      { name: "Peoria, IL", pop2024: 365202, fmr0: 915, fmr1: 961, fmr2: 1212, fmr3: 1557 },
      { name: "Rockford, IL", pop2024: 336522, fmr0: 816, fmr1: 896, fmr2: 1172, fmr3: 1542 },
      { name: "Decatur, IL", pop2024: 101849, fmr0: 851, fmr1: 857, fmr2: 1091, fmr3: 1407 },
      { name: "Davenport-Moline-Rock Island, IA-IL", pop2024: 206895, fmr0: 787, fmr1: 852, fmr2: 1056, fmr3: 1396 },
    ],
  },
  {
    code: "OH",
    slug: "ohio",
    routeSlug: "income-needed-to-rent-in-ohio",
    name: "Ohio",
    totalMetros: 21,
    totalCounties: 88,
    metros: [
      { name: "Columbus, OH", pop2024: 2045130, fmr0: 1258, fmr1: 1346, fmr2: 1602, fmr3: 1909 },
      { name: "Cincinnati, OH-KY-IN", pop2024: 1684839, fmr0: 1052, fmr1: 1128, fmr2: 1442, fmr3: 1897 },
      { name: "Cleveland, OH", pop2024: 2074359, fmr0: 924, fmr1: 1050, fmr2: 1274, fmr3: 1628 },
      { name: "Dayton-Kettering-Beavercreek, OH", pop2024: 816080, fmr0: 909, fmr1: 1008, fmr2: 1248, fmr3: 1623 },
      { name: "Akron, OH", pop2024: 699820, fmr0: 886, fmr1: 952, fmr2: 1231, fmr3: 1474 },
      { name: "Lima, OH", pop2024: 101348, fmr0: 895, fmr1: 901, fmr2: 1179, fmr3: 1418 },
      { name: "Springfield, OH", pop2024: 135158, fmr0: 808, fmr1: 887, fmr2: 1160, fmr3: 1434 },
      { name: "Toledo, OH", pop2024: 602322, fmr0: 822, fmr1: 875, fmr2: 1145, fmr3: 1461 },
      { name: "Canton-Massillon, OH", pop2024: 400372, fmr0: 734, fmr1: 827, fmr2: 1049, fmr3: 1327 },
      { name: "Mansfield, OH", pop2024: 125099, fmr0: 721, fmr1: 822, fmr2: 1035, fmr3: 1370 },
      { name: "Ashtabula County, OH", pop2024: 97167, fmr0: 698, fmr1: 810, fmr2: 1003, fmr3: 1225 },
      { name: "Youngstown-Warren, OH", pop2024: 427420, fmr0: 755, fmr1: 801, fmr2: 1003, fmr3: 1295 },
    ],
  },
  {
    code: "GA",
    slug: "georgia",
    routeSlug: "income-needed-to-rent-in-georgia",
    name: "Georgia",
    totalMetros: 27,
    totalCounties: 159,
    metros: [
      { name: "Atlanta-Sandy Springs-Roswell, GA", pop2024: 6122084, fmr0: 1554, fmr1: 1619, fmr2: 1762, fmr3: 2099 },
      { name: "Savannah, GA", pop2024: 418285, fmr0: 1481, fmr1: 1542, fmr2: 1679, fmr3: 2185 },
      { name: "Gainesville, GA", pop2024: 212705, fmr0: 1185, fmr1: 1417, fmr2: 1543, fmr3: 1860 },
      { name: "Warner Robins, GA", pop2024: 169649, fmr0: 1122, fmr1: 1248, fmr2: 1396, fmr3: 1860 },
      { name: "Chattanooga, TN-GA", pop2024: 153561, fmr0: 1181, fmr1: 1231, fmr2: 1340, fmr3: 1657 },
      { name: "Augusta-Richmond County, GA-SC", pop2024: 414691, fmr0: 997, fmr1: 1202, fmr2: 1329, fmr3: 1672 },
      { name: "Macon-Bibb County, GA", pop2024: 205279, fmr0: 1109, fmr1: 1162, fmr2: 1309, fmr3: 1560 },
      { name: "Brunswick-St. Simons, GA", pop2024: 115074, fmr0: 991, fmr1: 1114, fmr2: 1378, fmr3: 1642 },
      { name: "Athens-Clarke County, GA", pop2024: 220197, fmr0: 1097, fmr1: 1103, fmr2: 1285, fmr3: 1610 },
      { name: "Columbus, GA-AL", pop2024: 256193, fmr0: 1026, fmr1: 1053, fmr2: 1212, fmr3: 1611 },
      { name: "Albany, GA", pop2024: 146018, fmr0: 953, fmr1: 972, fmr2: 1103, fmr3: 1482 },
      { name: "Valdosta, GA", pop2024: 150188, fmr0: 898, fmr1: 904, fmr2: 1179, fmr3: 1575 },
    ],
  },
  {
    code: "NC",
    slug: "north-carolina",
    routeSlug: "income-needed-to-rent-in-north-carolina",
    name: "North Carolina",
    totalMetros: 28,
    totalCounties: 100,
    metros: [
      { name: "Asheville, NC", pop2024: 414711, fmr0: 1482, fmr1: 1714, fmr2: 1866, fmr3: 2223 },
      { name: "Charlotte-Concord-Gastonia, NC-SC", pop2024: 1876653, fmr0: 1574, fmr1: 1640, fmr2: 1785, fmr3: 2179 },
      { name: "Wilmington, NC", pop2024: 235229, fmr0: 1187, fmr1: 1566, fmr2: 1705, fmr3: 2238 },
      { name: "Durham-Chapel Hill, NC", pop2024: 562182, fmr0: 1498, fmr1: 1554, fmr2: 1745, fmr3: 2161 },
      { name: "Raleigh-Cary, NC", pop2024: 1487302, fmr0: 1489, fmr1: 1552, fmr2: 1689, fmr3: 2103 },
      { name: "Fayetteville, NC", pop2024: 338545, fmr0: 1302, fmr1: 1334, fmr2: 1476, fmr3: 1937 },
      { name: "Iredell County, NC", pop2024: 196544, fmr0: 1260, fmr1: 1313, fmr2: 1429, fmr3: 1897 },
      { name: "Winston-Salem, NC", pop2024: 516812, fmr0: 1079, fmr1: 1224, fmr2: 1332, fmr3: 1754 },
      { name: "Greensboro-High Point, NC", pop2024: 694288, fmr0: 1121, fmr1: 1168, fmr2: 1271, fmr3: 1644 },
      { name: "Jacksonville, NC", pop2024: 207906, fmr0: 1067, fmr1: 1073, fmr2: 1319, fmr3: 1826 },
      { name: "Greenville, NC", pop2024: 177193, fmr0: 961, fmr1: 967, fmr2: 1167, fmr3: 1518 },
      { name: "Hickory-Lenoir-Morganton, NC", pop2024: 368316, fmr0: 961, fmr1: 965, fmr2: 1147, fmr3: 1399 },
    ],
  },
  {
    code: "WA",
    slug: "washington",
    routeSlug: "income-needed-to-rent-in-washington",
    name: "Washington",
    totalMetros: 15,
    totalCounties: 39,
    metros: [
      { name: "Seattle-Bellevue, WA", pop2024: 3131601, fmr0: 2091, fmr1: 2180, fmr2: 2549, fmr3: 3324 },
      { name: "Tacoma, WA", pop2024: 930319, fmr0: 1491, fmr1: 1682, fmr2: 2064, fmr3: 2849 },
      { name: "Olympia-Lacey-Tumwater, WA", pop2024: 299067, fmr0: 1586, fmr1: 1656, fmr2: 1946, fmr3: 2541 },
      { name: "Portland-Vancouver-Hillsboro, OR-WA", pop2024: 529361, fmr0: 1527, fmr1: 1633, fmr2: 1878, fmr3: 2550 },
      { name: "Bremerton-Silverdale-Port Orchard, WA", pop2024: 277881, fmr0: 1370, fmr1: 1535, fmr2: 1967, fmr3: 2637 },
      { name: "Bellingham, WA", pop2024: 230503, fmr0: 1489, fmr1: 1529, fmr2: 1872, fmr3: 2545 },
      { name: "Mount Vernon-Anacortes, WA", pop2024: 131328, fmr0: 1162, fmr1: 1275, fmr2: 1668, fmr3: 2310 },
      { name: "Kennewick-Richland, WA", pop2024: 311807, fmr0: 1094, fmr1: 1230, fmr2: 1487, fmr3: 2051 },
      { name: "Spokane, WA", pop2024: 549056, fmr0: 1116, fmr1: 1173, fmr2: 1494, fmr3: 2047 },
      { name: "Longview-Kelso, WA", pop2024: 112360, fmr0: 974, fmr1: 1124, fmr2: 1398, fmr3: 1936 },
      { name: "Wenatchee-East Wenatchee, WA", pop2024: 124538, fmr0: 1048, fmr1: 1121, fmr2: 1467, fmr3: 1989 },
      { name: "Yakima, WA", pop2024: 257152, fmr0: 997, fmr1: 1004, fmr2: 1313, fmr3: 1818 },
    ],
  },
  {
    code: "MA",
    slug: "massachusetts",
    routeSlug: "income-needed-to-rent-in-massachusetts",
    name: "Massachusetts",
    totalMetros: 17,
    totalCounties: 14,
    metros: [
      { name: "Boston-Cambridge-Quincy, MA-NH", pop2024: 3595767, fmr0: 2440, fmr1: 2518, fmr2: 3008, fmr3: 3584 },
      { name: "Barnstable Town, MA", pop2024: 231668, fmr0: 1889, fmr1: 1902, fmr2: 2488, fmr3: 3121 },
      { name: "Brockton, MA", pop2024: 268716, fmr0: 1678, fmr1: 1842, fmr2: 2409, fmr3: 3015 },
      { name: "Lowell, MA", pop2024: 324365, fmr0: 1659, fmr1: 1831, fmr2: 2383, fmr3: 2878 },
      { name: "Lawrence, MA-NH", pop2024: 312849, fmr0: 1677, fmr1: 1809, fmr2: 2367, fmr3: 2820 },
      { name: "Taunton-Mansfield-Norton, MA", pop2024: 118626, fmr0: 1517, fmr1: 1666, fmr2: 2179, fmr3: 2596 },
      { name: "Amherst Town-Northampton, MA", pop2024: 162028, fmr0: 1416, fmr1: 1593, fmr2: 2034, fmr3: 2663 },
      { name: "Worcester, MA", pop2024: 587434, fmr0: 1577, fmr1: 1587, fmr2: 2043, fmr3: 2560 },
      { name: "Fitchburg-Leominster, MA", pop2024: 152238, fmr0: 1323, fmr1: 1571, fmr2: 1900, fmr3: 2419 },
      { name: "Providence-Fall River, RI-MA", pop2024: 252685, fmr0: 1423, fmr1: 1509, fmr2: 1879, fmr3: 2302 },
      { name: "Springfield, MA", pop2024: 462815, fmr0: 1264, fmr1: 1421, fmr2: 1800, fmr3: 2241 },
      { name: "New Bedford, MA", pop2024: 170138, fmr0: 1297, fmr1: 1305, fmr2: 1668, fmr3: 1987 },
    ],
  },
  {
    code: "NJ",
    slug: "new-jersey",
    routeSlug: "income-needed-to-rent-in-new-jersey",
    name: "New Jersey",
    totalMetros: 11,
    totalCounties: 21,
    metros: [
      { name: "Jersey City, NJ", pop2024: 718323, fmr0: 2462, fmr1: 2514, fmr2: 2792, fmr3: 3392 },
      { name: "Middlesex-Somerset-Hunterdon, NJ", pop2024: 1351296, fmr0: 1953, fmr1: 2103, fmr2: 2623, fmr3: 3125 },
      { name: "Bergen-Passaic, NJ", pop2024: 1483328, fmr0: 1772, fmr1: 1987, fmr2: 2282, fmr3: 2771 },
      { name: "Newark, NJ", pop2024: 2102627, fmr0: 1637, fmr1: 1850, fmr2: 2233, fmr3: 2785 },
      { name: "Monmouth-Ocean, NJ", pop2024: 1299715, fmr0: 1671, fmr1: 1847, fmr2: 2283, fmr3: 2927 },
      { name: "Trenton-Princeton, NJ", pop2024: 385864, fmr0: 1561, fmr1: 1764, fmr2: 2242, fmr3: 2741 },
      { name: "Warren County, NJ", pop2024: 110849, fmr0: 1614, fmr1: 1624, fmr2: 2021, fmr3: 2478 },
      { name: "Atlantic City-Hammonton, NJ", pop2024: 276270, fmr0: 1378, fmr1: 1567, fmr2: 1899, fmr3: 2578 },
      { name: "Philadelphia-Camden-Wilmington, PA-NJ-DE-MD", pop2024: 1367291, fmr0: 1438, fmr1: 1558, fmr2: 1860, fmr3: 2216 },
      { name: "Cape May County, NJ", pop2024: 94941, fmr0: 1512, fmr1: 1521, fmr2: 1857, fmr3: 2431 },
      { name: "Vineland, NJ", pop2024: 153305, fmr0: 1288, fmr1: 1420, fmr2: 1704, fmr3: 2360 },
    ],
  },
  {
    code: "VA",
    slug: "virginia",
    routeSlug: "income-needed-to-rent-in-virginia",
    name: "Virginia",
    totalMetros: 20,
    totalCounties: 133,
    metros: [
      { name: "Washington-Arlington-Alexandria, DC-VA-MD", pop2024: 2991190, fmr0: 2111, fmr1: 2204, fmr2: 2438, fmr3: 3107 },
      { name: "Richmond, VA", pop2024: 1334553, fmr0: 1456, fmr1: 1517, fmr2: 1651, fmr3: 2039 },
      { name: "Virginia Beach-Norfolk-Newport News, VA-NC", pop2024: 1728782, fmr0: 1470, fmr1: 1488, fmr2: 1667, fmr3: 2298 },
      { name: "Charlottesville, VA", pop2024: 224335, fmr0: 1279, fmr1: 1442, fmr2: 1642, fmr3: 1997 },
      { name: "Roanoke, VA", pop2024: 259856, fmr0: 1186, fmr1: 1250, fmr2: 1464, fmr3: 2022 },
      { name: "Winchester, VA-WV", pop2024: 122921, fmr0: 1066, fmr1: 1180, fmr2: 1505, fmr3: 1895 },
      { name: "Blacksburg-Christiansburg-Radford, VA", pop2024: 115827, fmr0: 1043, fmr1: 1050, fmr2: 1340, fmr3: 1783 },
      { name: "Staunton-Stuarts Draft, VA", pop2024: 126822, fmr0: 1041, fmr1: 1047, fmr2: 1199, fmr3: 1634 },
      { name: "Harrisonburg, VA", pop2024: 136992, fmr0: 1038, fmr1: 1044, fmr2: 1264, fmr3: 1728 },
      { name: "Franklin County, VA", pop2024: 55130, fmr0: 949, fmr1: 987, fmr2: 1080, fmr3: 1495 },
      { name: "Lynchburg, VA", pop2024: 263798, fmr0: 965, fmr1: 971, fmr2: 1117, fmr3: 1547 },
      { name: "Kingsport-Bristol, TN-VA", pop2024: 92254, fmr0: 760, fmr1: 845, fmr2: 1091, fmr3: 1375 },
    ],
  },
  {
    code: "CO",
    slug: "colorado",
    routeSlug: "income-needed-to-rent-in-colorado",
    name: "Colorado",
    totalMetros: 8,
    totalCounties: 64,
    metros: [
      { name: "Denver-Aurora-Centennial, CO", pop2024: 3002721, fmr0: 1751, fmr1: 1831, fmr2: 2169, fmr3: 2846 },
      { name: "Boulder, CO", pop2024: 328961, fmr0: 1520, fmr1: 1735, fmr2: 2033, fmr3: 2703 },
      { name: "Fort Collins-Loveland, CO", pop2024: 367368, fmr0: 1551, fmr1: 1589, fmr2: 1759, fmr3: 2379 },
      { name: "Colorado Springs, CO", pop2024: 742999, fmr0: 1129, fmr1: 1380, fmr2: 1621, fmr3: 2245 },
      { name: "Teller County, CO", pop2024: 24825, fmr0: 1026, fmr1: 1354, fmr2: 1474, fmr3: 2041 },
      { name: "Greeley, CO", pop2024: 350396, fmr0: 1240, fmr1: 1307, fmr2: 1647, fmr3: 2281 },
      { name: "Grand Junction, CO", pop2024: 158601, fmr0: 893, fmr1: 1017, fmr2: 1282, fmr3: 1775 },
      { name: "Pueblo, CO", pop2024: 169356, fmr0: 879, fmr1: 978, fmr2: 1263, fmr3: 1611 },
    ],
  },
  {
    code: "AZ",
    slug: "arizona",
    routeSlug: "income-needed-to-rent-in-arizona",
    name: "Arizona",
    totalMetros: 7,
    totalCounties: 15,
    metros: [
      { name: "Flagstaff, AZ", pop2024: 144508, fmr0: 1438, fmr1: 1555, fmr2: 1729, fmr3: 2109 },
      { name: "Phoenix-Mesa-Chandler, AZ", pop2024: 5028754, fmr0: 1390, fmr1: 1493, fmr2: 1734, fmr3: 2287 },
      { name: "Prescott Valley-Prescott, AZ", pop2024: 245480, fmr0: 1079, fmr1: 1242, fmr2: 1550, fmr3: 2146 },
      { name: "Tucson, AZ", pop2024: 1060490, fmr0: 978, fmr1: 1092, fmr2: 1405, fmr3: 1946 },
      { name: "Sierra Vista-Douglas, AZ", pop2024: 125566, fmr0: 836, fmr1: 1000, fmr2: 1153, fmr3: 1597 },
      { name: "Lake Havasu City-Kingman, AZ", pop2024: 220517, fmr0: 953, fmr1: 959, fmr2: 1229, fmr3: 1708 },
      { name: "Yuma, AZ", pop2024: 211741, fmr0: 942, fmr1: 948, fmr2: 1244, fmr3: 1703 },
    ],
  },
] as const;

export function getStateRentPageByRouteSlug(routeSlug: string): StateRentLandingData | undefined {
  return stateRentLandingPages.find((item) => item.routeSlug === routeSlug);
}

export function getStateRentPageByCode(code: string): StateRentLandingData | undefined {
  return stateRentLandingPages.find((item) => item.code === code.toUpperCase());
}

export function getStateSummaryForCode(code: string): HudStateRent {
  const found = hudStateRents.find((item) => item.code === code.toUpperCase());
  if (!found) {
    throw new Error(`Unknown HUD state code: ${code}`);
  }
  return found;
}
