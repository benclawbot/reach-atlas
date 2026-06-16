import type { AirportNode, Coordinate, StationNode } from "../lib/travelModel";

export type CityNode = Coordinate & {
  id: string;
  name: string;
  state: string;
  stateName: string;
  population: number;
};

export const cities: CityNode[] = [
  {
    "id": "new-york-ny",
    "name": "New York",
    "state": "NY",
    "stateName": "New York",
    "population": 8405837,
    "lat": 40.7127837,
    "lon": -74.00594129999999
  },
  {
    "id": "los-angeles-ca",
    "name": "Los Angeles",
    "state": "CA",
    "stateName": "California",
    "population": 3884307,
    "lat": 34.0522342,
    "lon": -118.24368490000002
  },
  {
    "id": "chicago-il",
    "name": "Chicago",
    "state": "IL",
    "stateName": "Illinois",
    "population": 2718782,
    "lat": 41.8781136,
    "lon": -87.62979820000001
  },
  {
    "id": "houston-tx",
    "name": "Houston",
    "state": "TX",
    "stateName": "Texas",
    "population": 2195914,
    "lat": 29.7604267,
    "lon": -95.36980279999999
  },
  {
    "id": "philadelphia-pa",
    "name": "Philadelphia",
    "state": "PA",
    "stateName": "Pennsylvania",
    "population": 1553165,
    "lat": 39.9525839,
    "lon": -75.1652215
  },
  {
    "id": "phoenix-az",
    "name": "Phoenix",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 1513367,
    "lat": 33.4483771,
    "lon": -112.07403729999999
  },
  {
    "id": "san-antonio-tx",
    "name": "San Antonio",
    "state": "TX",
    "stateName": "Texas",
    "population": 1409019,
    "lat": 29.4241219,
    "lon": -98.4936282
  },
  {
    "id": "san-diego-ca",
    "name": "San Diego",
    "state": "CA",
    "stateName": "California",
    "population": 1355896,
    "lat": 32.715738,
    "lon": -117.1610838
  },
  {
    "id": "dallas-tx",
    "name": "Dallas",
    "state": "TX",
    "stateName": "Texas",
    "population": 1257676,
    "lat": 32.7766642,
    "lon": -96.7969879
  },
  {
    "id": "san-jose-ca",
    "name": "San Jose",
    "state": "CA",
    "stateName": "California",
    "population": 998537,
    "lat": 37.338208200000004,
    "lon": -121.88632859999998
  },
  {
    "id": "austin-tx",
    "name": "Austin",
    "state": "TX",
    "stateName": "Texas",
    "population": 885400,
    "lat": 30.267153000000004,
    "lon": -97.7430608
  },
  {
    "id": "indianapolis-in",
    "name": "Indianapolis",
    "state": "IN",
    "stateName": "Indiana",
    "population": 843393,
    "lat": 39.768403,
    "lon": -86.158068
  },
  {
    "id": "jacksonville-fl",
    "name": "Jacksonville",
    "state": "FL",
    "stateName": "Florida",
    "population": 842583,
    "lat": 30.3321838,
    "lon": -81.655651
  },
  {
    "id": "san-francisco-ca",
    "name": "San Francisco",
    "state": "CA",
    "stateName": "California",
    "population": 837442,
    "lat": 37.7749295,
    "lon": -122.4194155
  },
  {
    "id": "columbus-oh",
    "name": "Columbus",
    "state": "OH",
    "stateName": "Ohio",
    "population": 822553,
    "lat": 39.9611755,
    "lon": -82.9987942
  },
  {
    "id": "charlotte-nc",
    "name": "Charlotte",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 792862,
    "lat": 35.2270869,
    "lon": -80.8431267
  },
  {
    "id": "fort-worth-tx",
    "name": "Fort Worth",
    "state": "TX",
    "stateName": "Texas",
    "population": 792727,
    "lat": 32.7554883,
    "lon": -97.3307658
  },
  {
    "id": "detroit-mi",
    "name": "Detroit",
    "state": "MI",
    "stateName": "Michigan",
    "population": 688701,
    "lat": 42.331427000000005,
    "lon": -83.0457538
  },
  {
    "id": "el-paso-tx",
    "name": "El Paso",
    "state": "TX",
    "stateName": "Texas",
    "population": 674433,
    "lat": 31.7775757,
    "lon": -106.44245590000001
  },
  {
    "id": "memphis-tn",
    "name": "Memphis",
    "state": "TN",
    "stateName": "Tennessee",
    "population": 653450,
    "lat": 35.1495343,
    "lon": -90.0489801
  },
  {
    "id": "seattle-wa",
    "name": "Seattle",
    "state": "WA",
    "stateName": "Washington",
    "population": 652405,
    "lat": 47.6062095,
    "lon": -122.33207079999998
  },
  {
    "id": "denver-co",
    "name": "Denver",
    "state": "CO",
    "stateName": "Colorado",
    "population": 649495,
    "lat": 39.739235799999996,
    "lon": -104.990251
  },
  {
    "id": "washington-dc",
    "name": "Washington",
    "state": "DC",
    "stateName": "District of Columbia",
    "population": 646449,
    "lat": 38.9071923,
    "lon": -77.03687070000001
  },
  {
    "id": "boston-ma",
    "name": "Boston",
    "state": "MA",
    "stateName": "Massachusetts",
    "population": 645966,
    "lat": 42.360082500000004,
    "lon": -71.0588801
  },
  {
    "id": "nashville-tn",
    "name": "Nashville",
    "state": "TN",
    "stateName": "Tennessee",
    "population": 634464,
    "lat": 36.1626638,
    "lon": -86.78160159999999
  },
  {
    "id": "baltimore-md",
    "name": "Baltimore",
    "state": "MD",
    "stateName": "Maryland",
    "population": 622104,
    "lat": 39.2903848,
    "lon": -76.6121893
  },
  {
    "id": "oklahoma-city-ok",
    "name": "Oklahoma City",
    "state": "OK",
    "stateName": "Oklahoma",
    "population": 610613,
    "lat": 35.4675602,
    "lon": -97.5164276
  },
  {
    "id": "louisville-ky",
    "name": "Louisville",
    "state": "KY",
    "stateName": "Kentucky",
    "population": 609893,
    "lat": 38.252664700000004,
    "lon": -85.7584557
  },
  {
    "id": "portland-or",
    "name": "Portland",
    "state": "OR",
    "stateName": "Oregon",
    "population": 609456,
    "lat": 45.523062200000005,
    "lon": -122.67648159999999
  },
  {
    "id": "las-vegas-nv",
    "name": "Las Vegas",
    "state": "NV",
    "stateName": "Nevada",
    "population": 603488,
    "lat": 36.169941200000004,
    "lon": -115.13982959999998
  },
  {
    "id": "milwaukee-wi",
    "name": "Milwaukee",
    "state": "WI",
    "stateName": "Wisconsin",
    "population": 599164,
    "lat": 43.0389025,
    "lon": -87.9064736
  },
  {
    "id": "albuquerque-nm",
    "name": "Albuquerque",
    "state": "NM",
    "stateName": "New Mexico",
    "population": 556495,
    "lat": 35.0853336,
    "lon": -106.6055534
  },
  {
    "id": "tucson-az",
    "name": "Tucson",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 526116,
    "lat": 32.2217429,
    "lon": -110.926479
  },
  {
    "id": "fresno-ca",
    "name": "Fresno",
    "state": "CA",
    "stateName": "California",
    "population": 509924,
    "lat": 36.7468422,
    "lon": -119.7725868
  },
  {
    "id": "sacramento-ca",
    "name": "Sacramento",
    "state": "CA",
    "stateName": "California",
    "population": 479686,
    "lat": 38.5815719,
    "lon": -121.49439960000001
  },
  {
    "id": "long-beach-ca",
    "name": "Long Beach",
    "state": "CA",
    "stateName": "California",
    "population": 469428,
    "lat": 33.770050399999995,
    "lon": -118.1937395
  },
  {
    "id": "kansas-city-mo",
    "name": "Kansas City",
    "state": "MO",
    "stateName": "Missouri",
    "population": 467007,
    "lat": 39.0997265,
    "lon": -94.5785667
  },
  {
    "id": "mesa-az",
    "name": "Mesa",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 457587,
    "lat": 33.4151843,
    "lon": -111.83147240000001
  },
  {
    "id": "virginia-beach-va",
    "name": "Virginia Beach",
    "state": "VA",
    "stateName": "Virginia",
    "population": 448479,
    "lat": 36.8529263,
    "lon": -75.977985
  },
  {
    "id": "atlanta-ga",
    "name": "Atlanta",
    "state": "GA",
    "stateName": "Georgia",
    "population": 447841,
    "lat": 33.7489954,
    "lon": -84.3879824
  },
  {
    "id": "colorado-springs-co",
    "name": "Colorado Springs",
    "state": "CO",
    "stateName": "Colorado",
    "population": 439886,
    "lat": 38.8338816,
    "lon": -104.82136340000001
  },
  {
    "id": "omaha-ne",
    "name": "Omaha",
    "state": "NE",
    "stateName": "Nebraska",
    "population": 434353,
    "lat": 41.25236339999999,
    "lon": -95.99798829999999
  },
  {
    "id": "raleigh-nc",
    "name": "Raleigh",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 431746,
    "lat": 35.7795897,
    "lon": -78.6381787
  },
  {
    "id": "miami-fl",
    "name": "Miami",
    "state": "FL",
    "stateName": "Florida",
    "population": 417650,
    "lat": 25.7616798,
    "lon": -80.1917902
  },
  {
    "id": "oakland-ca",
    "name": "Oakland",
    "state": "CA",
    "stateName": "California",
    "population": 406253,
    "lat": 37.8043637,
    "lon": -122.27111370000002
  },
  {
    "id": "minneapolis-mn",
    "name": "Minneapolis",
    "state": "MN",
    "stateName": "Minnesota",
    "population": 400070,
    "lat": 44.977753,
    "lon": -93.2650108
  },
  {
    "id": "tulsa-ok",
    "name": "Tulsa",
    "state": "OK",
    "stateName": "Oklahoma",
    "population": 398121,
    "lat": 36.1539816,
    "lon": -95.992775
  },
  {
    "id": "cleveland-oh",
    "name": "Cleveland",
    "state": "OH",
    "stateName": "Ohio",
    "population": 390113,
    "lat": 41.499320000000004,
    "lon": -81.6943605
  },
  {
    "id": "wichita-ks",
    "name": "Wichita",
    "state": "KS",
    "stateName": "Kansas",
    "population": 386552,
    "lat": 37.688889,
    "lon": -97.336111
  },
  {
    "id": "arlington-tx",
    "name": "Arlington",
    "state": "TX",
    "stateName": "Texas",
    "population": 379577,
    "lat": 32.735687,
    "lon": -97.10806559999999
  },
  {
    "id": "new-orleans-la",
    "name": "New Orleans",
    "state": "LA",
    "stateName": "Louisiana",
    "population": 378715,
    "lat": 29.9510658,
    "lon": -90.0715323
  },
  {
    "id": "bakersfield-ca",
    "name": "Bakersfield",
    "state": "CA",
    "stateName": "California",
    "population": 363630,
    "lat": 35.3732921,
    "lon": -119.0187125
  },
  {
    "id": "tampa-fl",
    "name": "Tampa",
    "state": "FL",
    "stateName": "Florida",
    "population": 352957,
    "lat": 27.950575,
    "lon": -82.4571776
  },
  {
    "id": "honolulu-hi",
    "name": "Honolulu",
    "state": "HI",
    "stateName": "Hawaii",
    "population": 347884,
    "lat": 21.3069444,
    "lon": -157.8583333
  },
  {
    "id": "aurora-co",
    "name": "Aurora",
    "state": "CO",
    "stateName": "Colorado",
    "population": 345803,
    "lat": 39.729431899999994,
    "lon": -104.8319195
  },
  {
    "id": "anaheim-ca",
    "name": "Anaheim",
    "state": "CA",
    "stateName": "California",
    "population": 345012,
    "lat": 33.8352932,
    "lon": -117.91450359999999
  },
  {
    "id": "santa-ana-ca",
    "name": "Santa Ana",
    "state": "CA",
    "stateName": "California",
    "population": 334227,
    "lat": 33.7455731,
    "lon": -117.8678338
  },
  {
    "id": "st-louis-mo",
    "name": "St. Louis",
    "state": "MO",
    "stateName": "Missouri",
    "population": 318416,
    "lat": 38.6270025,
    "lon": -90.1994042
  },
  {
    "id": "riverside-ca",
    "name": "Riverside",
    "state": "CA",
    "stateName": "California",
    "population": 316619,
    "lat": 33.9533487,
    "lon": -117.3961564
  },
  {
    "id": "corpus-christi-tx",
    "name": "Corpus Christi",
    "state": "TX",
    "stateName": "Texas",
    "population": 316381,
    "lat": 27.800582799999997,
    "lon": -97.396381
  },
  {
    "id": "lexington-fayette-ky",
    "name": "Lexington-Fayette",
    "state": "KY",
    "stateName": "Kentucky",
    "population": 308428,
    "lat": 38.040583700000006,
    "lon": -84.50371640000002
  },
  {
    "id": "pittsburgh-pa",
    "name": "Pittsburgh",
    "state": "PA",
    "stateName": "Pennsylvania",
    "population": 305841,
    "lat": 40.440624799999995,
    "lon": -79.9958864
  },
  {
    "id": "anchorage-ak",
    "name": "Anchorage",
    "state": "AK",
    "stateName": "Alaska",
    "population": 300950,
    "lat": 61.2180556,
    "lon": -149.90027780000003
  },
  {
    "id": "stockton-ca",
    "name": "Stockton",
    "state": "CA",
    "stateName": "California",
    "population": 298118,
    "lat": 37.9577016,
    "lon": -121.29077959999998
  },
  {
    "id": "cincinnati-oh",
    "name": "Cincinnati",
    "state": "OH",
    "stateName": "Ohio",
    "population": 297517,
    "lat": 39.103118200000004,
    "lon": -84.5120196
  },
  {
    "id": "st-paul-mn",
    "name": "St. Paul",
    "state": "MN",
    "stateName": "Minnesota",
    "population": 294873,
    "lat": 44.953702899999996,
    "lon": -93.0899578
  },
  {
    "id": "toledo-oh",
    "name": "Toledo",
    "state": "OH",
    "stateName": "Ohio",
    "population": 282313,
    "lat": 41.6639383,
    "lon": -83.555212
  },
  {
    "id": "greensboro-nc",
    "name": "Greensboro",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 279639,
    "lat": 36.072635399999996,
    "lon": -79.79197540000001
  },
  {
    "id": "newark-nj",
    "name": "Newark",
    "state": "NJ",
    "stateName": "New Jersey",
    "population": 278427,
    "lat": 40.735657,
    "lon": -74.1723667
  },
  {
    "id": "plano-tx",
    "name": "Plano",
    "state": "TX",
    "stateName": "Texas",
    "population": 274409,
    "lat": 33.0198431,
    "lon": -96.6988856
  },
  {
    "id": "henderson-nv",
    "name": "Henderson",
    "state": "NV",
    "stateName": "Nevada",
    "population": 270811,
    "lat": 36.0395247,
    "lon": -114.9817213
  },
  {
    "id": "lincoln-ne",
    "name": "Lincoln",
    "state": "NE",
    "stateName": "Nebraska",
    "population": 268738,
    "lat": 40.8257625,
    "lon": -96.6851982
  },
  {
    "id": "buffalo-ny",
    "name": "Buffalo",
    "state": "NY",
    "stateName": "New York",
    "population": 258959,
    "lat": 42.8864468,
    "lon": -78.8783689
  },
  {
    "id": "jersey-city-nj",
    "name": "Jersey City",
    "state": "NJ",
    "stateName": "New Jersey",
    "population": 257342,
    "lat": 40.7281575,
    "lon": -74.0776417
  },
  {
    "id": "chula-vista-ca",
    "name": "Chula Vista",
    "state": "CA",
    "stateName": "California",
    "population": 256780,
    "lat": 32.6400541,
    "lon": -117.0841955
  },
  {
    "id": "fort-wayne-in",
    "name": "Fort Wayne",
    "state": "IN",
    "stateName": "Indiana",
    "population": 256496,
    "lat": 41.079273,
    "lon": -85.13935129999999
  },
  {
    "id": "orlando-fl",
    "name": "Orlando",
    "state": "FL",
    "stateName": "Florida",
    "population": 255483,
    "lat": 28.5383355,
    "lon": -81.3792365
  },
  {
    "id": "st-petersburg-fl",
    "name": "St. Petersburg",
    "state": "FL",
    "stateName": "Florida",
    "population": 249688,
    "lat": 27.773056,
    "lon": -82.64
  },
  {
    "id": "chandler-az",
    "name": "Chandler",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 249146,
    "lat": 33.3061605,
    "lon": -111.8412502
  },
  {
    "id": "laredo-tx",
    "name": "Laredo",
    "state": "TX",
    "stateName": "Texas",
    "population": 248142,
    "lat": 27.530567100000003,
    "lon": -99.48032409999999
  },
  {
    "id": "norfolk-va",
    "name": "Norfolk",
    "state": "VA",
    "stateName": "Virginia",
    "population": 246139,
    "lat": 36.8507689,
    "lon": -76.28587259999999
  },
  {
    "id": "durham-nc",
    "name": "Durham",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 245475,
    "lat": 35.99403289999999,
    "lon": -78.898619
  },
  {
    "id": "madison-wi",
    "name": "Madison",
    "state": "WI",
    "stateName": "Wisconsin",
    "population": 243344,
    "lat": 43.07305170000001,
    "lon": -89.4012302
  },
  {
    "id": "lubbock-tx",
    "name": "Lubbock",
    "state": "TX",
    "stateName": "Texas",
    "population": 239538,
    "lat": 33.5778631,
    "lon": -101.85516650000001
  },
  {
    "id": "irvine-ca",
    "name": "Irvine",
    "state": "CA",
    "stateName": "California",
    "population": 236716,
    "lat": 33.6839473,
    "lon": -117.79469420000001
  },
  {
    "id": "winston-salem-nc",
    "name": "Winston-Salem",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 236441,
    "lat": 36.0998596,
    "lon": -80.24421600000001
  },
  {
    "id": "glendale-az",
    "name": "Glendale",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 234632,
    "lat": 33.538652299999995,
    "lon": -112.18598659999999
  },
  {
    "id": "garland-tx",
    "name": "Garland",
    "state": "TX",
    "stateName": "Texas",
    "population": 234566,
    "lat": 32.912624,
    "lon": -96.6388833
  },
  {
    "id": "hialeah-fl",
    "name": "Hialeah",
    "state": "FL",
    "stateName": "Florida",
    "population": 233394,
    "lat": 25.8575963,
    "lon": -80.2781057
  },
  {
    "id": "reno-nv",
    "name": "Reno",
    "state": "NV",
    "stateName": "Nevada",
    "population": 233294,
    "lat": 39.529632899999996,
    "lon": -119.8138027
  },
  {
    "id": "chesapeake-va",
    "name": "Chesapeake",
    "state": "VA",
    "stateName": "Virginia",
    "population": 230571,
    "lat": 36.7682088,
    "lon": -76.2874927
  },
  {
    "id": "gilbert-az",
    "name": "Gilbert",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 229972,
    "lat": 33.3528264,
    "lon": -111.789027
  },
  {
    "id": "baton-rouge-la",
    "name": "Baton Rouge",
    "state": "LA",
    "stateName": "Louisiana",
    "population": 229426,
    "lat": 30.458282899999997,
    "lon": -91.1403196
  },
  {
    "id": "irving-tx",
    "name": "Irving",
    "state": "TX",
    "stateName": "Texas",
    "population": 228653,
    "lat": 32.814017699999994,
    "lon": -96.9488945
  },
  {
    "id": "scottsdale-az",
    "name": "Scottsdale",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 226918,
    "lat": 33.494170399999994,
    "lon": -111.9260519
  },
  {
    "id": "north-las-vegas-nv",
    "name": "North Las Vegas",
    "state": "NV",
    "stateName": "Nevada",
    "population": 226877,
    "lat": 36.1988592,
    "lon": -115.1175013
  },
  {
    "id": "fremont-ca",
    "name": "Fremont",
    "state": "CA",
    "stateName": "California",
    "population": 224922,
    "lat": 37.548269700000006,
    "lon": -121.98857190000001
  },
  {
    "id": "boise-city-id",
    "name": "Boise City",
    "state": "ID",
    "stateName": "Idaho",
    "population": 214237,
    "lat": 43.6187102,
    "lon": -116.2146068
  },
  {
    "id": "richmond-va",
    "name": "Richmond",
    "state": "VA",
    "stateName": "Virginia",
    "population": 214114,
    "lat": 37.540724600000004,
    "lon": -77.4360481
  },
  {
    "id": "san-bernardino-ca",
    "name": "San Bernardino",
    "state": "CA",
    "stateName": "California",
    "population": 213708,
    "lat": 34.1083449,
    "lon": -117.2897652
  },
  {
    "id": "birmingham-al",
    "name": "Birmingham",
    "state": "AL",
    "stateName": "Alabama",
    "population": 212113,
    "lat": 33.5206608,
    "lon": -86.80249
  },
  {
    "id": "spokane-wa",
    "name": "Spokane",
    "state": "WA",
    "stateName": "Washington",
    "population": 210721,
    "lat": 47.6587802,
    "lon": -117.4260466
  },
  {
    "id": "rochester-ny",
    "name": "Rochester",
    "state": "NY",
    "stateName": "New York",
    "population": 210358,
    "lat": 43.16103,
    "lon": -77.61092190000001
  },
  {
    "id": "des-moines-ia",
    "name": "Des Moines",
    "state": "IA",
    "stateName": "Iowa",
    "population": 207510,
    "lat": 41.600544799999994,
    "lon": -93.6091064
  },
  {
    "id": "modesto-ca",
    "name": "Modesto",
    "state": "CA",
    "stateName": "California",
    "population": 204933,
    "lat": 37.6390972,
    "lon": -120.99687820000001
  },
  {
    "id": "fayetteville-nc",
    "name": "Fayetteville",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 204408,
    "lat": 35.0526641,
    "lon": -78.87835849999999
  },
  {
    "id": "tacoma-wa",
    "name": "Tacoma",
    "state": "WA",
    "stateName": "Washington",
    "population": 203446,
    "lat": 47.252876799999996,
    "lon": -122.4442906
  },
  {
    "id": "oxnard-ca",
    "name": "Oxnard",
    "state": "CA",
    "stateName": "California",
    "population": 203007,
    "lat": 34.1975048,
    "lon": -119.17705159999998
  },
  {
    "id": "fontana-ca",
    "name": "Fontana",
    "state": "CA",
    "stateName": "California",
    "population": 203003,
    "lat": 34.0922335,
    "lon": -117.435048
  },
  {
    "id": "columbus-ga",
    "name": "Columbus",
    "state": "GA",
    "stateName": "Georgia",
    "population": 202824,
    "lat": 32.4609764,
    "lon": -84.9877094
  },
  {
    "id": "montgomery-al",
    "name": "Montgomery",
    "state": "AL",
    "stateName": "Alabama",
    "population": 201332,
    "lat": 32.366805199999995,
    "lon": -86.2999689
  },
  {
    "id": "moreno-valley-ca",
    "name": "Moreno Valley",
    "state": "CA",
    "stateName": "California",
    "population": 201175,
    "lat": 33.9424658,
    "lon": -117.2296717
  },
  {
    "id": "shreveport-la",
    "name": "Shreveport",
    "state": "LA",
    "stateName": "Louisiana",
    "population": 200327,
    "lat": 32.5251516,
    "lon": -93.75017890000001
  },
  {
    "id": "aurora-il",
    "name": "Aurora",
    "state": "IL",
    "stateName": "Illinois",
    "population": 199963,
    "lat": 41.7605849,
    "lon": -88.3200715
  },
  {
    "id": "yonkers-ny",
    "name": "Yonkers",
    "state": "NY",
    "stateName": "New York",
    "population": 199766,
    "lat": 40.9312099,
    "lon": -73.8987469
  },
  {
    "id": "akron-oh",
    "name": "Akron",
    "state": "OH",
    "stateName": "Ohio",
    "population": 198100,
    "lat": 41.081444700000006,
    "lon": -81.51900529999999
  },
  {
    "id": "huntington-beach-ca",
    "name": "Huntington Beach",
    "state": "CA",
    "stateName": "California",
    "population": 197575,
    "lat": 33.660297,
    "lon": -117.99922649999999
  },
  {
    "id": "little-rock-ar",
    "name": "Little Rock",
    "state": "AR",
    "stateName": "Arkansas",
    "population": 197357,
    "lat": 34.7464809,
    "lon": -92.2895948
  },
  {
    "id": "augusta-richmond-county-ga",
    "name": "Augusta-Richmond County",
    "state": "GA",
    "stateName": "Georgia",
    "population": 197350,
    "lat": 33.4734978,
    "lon": -82.0105148
  },
  {
    "id": "amarillo-tx",
    "name": "Amarillo",
    "state": "TX",
    "stateName": "Texas",
    "population": 196429,
    "lat": 35.2219971,
    "lon": -101.8312969
  },
  {
    "id": "glendale-ca",
    "name": "Glendale",
    "state": "CA",
    "stateName": "California",
    "population": 196021,
    "lat": 34.1425078,
    "lon": -118.255075
  },
  {
    "id": "mobile-al",
    "name": "Mobile",
    "state": "AL",
    "stateName": "Alabama",
    "population": 194899,
    "lat": 30.6953657,
    "lon": -88.0398912
  },
  {
    "id": "grand-rapids-mi",
    "name": "Grand Rapids",
    "state": "MI",
    "stateName": "Michigan",
    "population": 192294,
    "lat": 42.9633599,
    "lon": -85.6680863
  },
  {
    "id": "salt-lake-city-ut",
    "name": "Salt Lake City",
    "state": "UT",
    "stateName": "Utah",
    "population": 191180,
    "lat": 40.760779299999996,
    "lon": -111.89104740000002
  },
  {
    "id": "tallahassee-fl",
    "name": "Tallahassee",
    "state": "FL",
    "stateName": "Florida",
    "population": 186411,
    "lat": 30.4382559,
    "lon": -84.2807329
  },
  {
    "id": "huntsville-al",
    "name": "Huntsville",
    "state": "AL",
    "stateName": "Alabama",
    "population": 186254,
    "lat": 34.730368799999994,
    "lon": -86.5861037
  },
  {
    "id": "grand-prairie-tx",
    "name": "Grand Prairie",
    "state": "TX",
    "stateName": "Texas",
    "population": 183372,
    "lat": 32.7459645,
    "lon": -96.99778459999999
  },
  {
    "id": "knoxville-tn",
    "name": "Knoxville",
    "state": "TN",
    "stateName": "Tennessee",
    "population": 183270,
    "lat": 35.96063839999999,
    "lon": -83.9207392
  },
  {
    "id": "worcester-ma",
    "name": "Worcester",
    "state": "MA",
    "stateName": "Massachusetts",
    "population": 182544,
    "lat": 42.262593200000005,
    "lon": -71.8022934
  },
  {
    "id": "newport-news-va",
    "name": "Newport News",
    "state": "VA",
    "stateName": "Virginia",
    "population": 182020,
    "lat": 37.087082099999996,
    "lon": -76.4730122
  },
  {
    "id": "brownsville-tx",
    "name": "Brownsville",
    "state": "TX",
    "stateName": "Texas",
    "population": 181860,
    "lat": 25.9017472,
    "lon": -97.4974838
  },
  {
    "id": "overland-park-ks",
    "name": "Overland Park",
    "state": "KS",
    "stateName": "Kansas",
    "population": 181260,
    "lat": 38.9822282,
    "lon": -94.6707917
  },
  {
    "id": "santa-clarita-ca",
    "name": "Santa Clarita",
    "state": "CA",
    "stateName": "California",
    "population": 179590,
    "lat": 34.3916641,
    "lon": -118.54258600000001
  },
  {
    "id": "providence-ri",
    "name": "Providence",
    "state": "RI",
    "stateName": "Rhode Island",
    "population": 177994,
    "lat": 41.8239891,
    "lon": -71.4128343
  },
  {
    "id": "garden-grove-ca",
    "name": "Garden Grove",
    "state": "CA",
    "stateName": "California",
    "population": 175140,
    "lat": 33.773905299999996,
    "lon": -117.9414477
  },
  {
    "id": "chattanooga-tn",
    "name": "Chattanooga",
    "state": "TN",
    "stateName": "Tennessee",
    "population": 173366,
    "lat": 35.0456297,
    "lon": -85.3096801
  },
  {
    "id": "oceanside-ca",
    "name": "Oceanside",
    "state": "CA",
    "stateName": "California",
    "population": 172794,
    "lat": 33.1958696,
    "lon": -117.3794834
  },
  {
    "id": "jackson-ms",
    "name": "Jackson",
    "state": "MS",
    "stateName": "Mississippi",
    "population": 172638,
    "lat": 32.298757300000005,
    "lon": -90.1848103
  },
  {
    "id": "fort-lauderdale-fl",
    "name": "Fort Lauderdale",
    "state": "FL",
    "stateName": "Florida",
    "population": 172389,
    "lat": 26.122438600000002,
    "lon": -80.13731740000001
  },
  {
    "id": "santa-rosa-ca",
    "name": "Santa Rosa",
    "state": "CA",
    "stateName": "California",
    "population": 171990,
    "lat": 38.440428999999995,
    "lon": -122.7140548
  },
  {
    "id": "rancho-cucamonga-ca",
    "name": "Rancho Cucamonga",
    "state": "CA",
    "stateName": "California",
    "population": 171386,
    "lat": 34.1063989,
    "lon": -117.5931084
  },
  {
    "id": "port-st-lucie-fl",
    "name": "Port St. Lucie",
    "state": "FL",
    "stateName": "Florida",
    "population": 171016,
    "lat": 27.273049199999996,
    "lon": -80.3582261
  },
  {
    "id": "tempe-az",
    "name": "Tempe",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 168228,
    "lat": 33.4255104,
    "lon": -111.9400054
  },
  {
    "id": "ontario-ca",
    "name": "Ontario",
    "state": "CA",
    "stateName": "California",
    "population": 167500,
    "lat": 34.0633443,
    "lon": -117.65088759999999
  },
  {
    "id": "vancouver-wa",
    "name": "Vancouver",
    "state": "WA",
    "stateName": "Washington",
    "population": 167405,
    "lat": 45.6387281,
    "lon": -122.6614861
  },
  {
    "id": "cape-coral-fl",
    "name": "Cape Coral",
    "state": "FL",
    "stateName": "Florida",
    "population": 165831,
    "lat": 26.5628537,
    "lon": -81.94953309999998
  },
  {
    "id": "sioux-falls-sd",
    "name": "Sioux Falls",
    "state": "SD",
    "stateName": "South Dakota",
    "population": 164676,
    "lat": 43.5445959,
    "lon": -96.73110340000001
  },
  {
    "id": "springfield-mo",
    "name": "Springfield",
    "state": "MO",
    "stateName": "Missouri",
    "population": 164122,
    "lat": 37.20895720000001,
    "lon": -93.2922989
  },
  {
    "id": "peoria-az",
    "name": "Peoria",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 162592,
    "lat": 33.5805955,
    "lon": -112.23737790000001
  },
  {
    "id": "pembroke-pines-fl",
    "name": "Pembroke Pines",
    "state": "FL",
    "stateName": "Florida",
    "population": 162329,
    "lat": 26.007765,
    "lon": -80.2962555
  },
  {
    "id": "elk-grove-ca",
    "name": "Elk Grove",
    "state": "CA",
    "stateName": "California",
    "population": 161007,
    "lat": 38.4087993,
    "lon": -121.37161780000001
  },
  {
    "id": "salem-or",
    "name": "Salem",
    "state": "OR",
    "stateName": "Oregon",
    "population": 160614,
    "lat": 44.9428975,
    "lon": -123.03509629999999
  },
  {
    "id": "lancaster-ca",
    "name": "Lancaster",
    "state": "CA",
    "stateName": "California",
    "population": 159523,
    "lat": 34.6867846,
    "lon": -118.1541632
  },
  {
    "id": "corona-ca",
    "name": "Corona",
    "state": "CA",
    "stateName": "California",
    "population": 159503,
    "lat": 33.8752935,
    "lon": -117.56643840000001
  },
  {
    "id": "eugene-or",
    "name": "Eugene",
    "state": "OR",
    "stateName": "Oregon",
    "population": 159190,
    "lat": 44.0520691,
    "lon": -123.08675359999998
  },
  {
    "id": "palmdale-ca",
    "name": "Palmdale",
    "state": "CA",
    "stateName": "California",
    "population": 157161,
    "lat": 34.5794343,
    "lon": -118.11646129999998
  },
  {
    "id": "salinas-ca",
    "name": "Salinas",
    "state": "CA",
    "stateName": "California",
    "population": 155662,
    "lat": 36.6777372,
    "lon": -121.6555013
  },
  {
    "id": "springfield-ma",
    "name": "Springfield",
    "state": "MA",
    "stateName": "Massachusetts",
    "population": 153703,
    "lat": 42.1014831,
    "lon": -72.589811
  },
  {
    "id": "pasadena-tx",
    "name": "Pasadena",
    "state": "TX",
    "stateName": "Texas",
    "population": 152735,
    "lat": 29.6910625,
    "lon": -95.2091006
  },
  {
    "id": "fort-collins-co",
    "name": "Fort Collins",
    "state": "CO",
    "stateName": "Colorado",
    "population": 152061,
    "lat": 40.5852602,
    "lon": -105.084423
  },
  {
    "id": "hayward-ca",
    "name": "Hayward",
    "state": "CA",
    "stateName": "California",
    "population": 151574,
    "lat": 37.6688205,
    "lon": -122.08079640000001
  },
  {
    "id": "pomona-ca",
    "name": "Pomona",
    "state": "CA",
    "stateName": "California",
    "population": 151348,
    "lat": 34.055103,
    "lon": -117.7499909
  },
  {
    "id": "cary-nc",
    "name": "Cary",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 151088,
    "lat": 35.791540000000005,
    "lon": -78.78111690000001
  },
  {
    "id": "rockford-il",
    "name": "Rockford",
    "state": "IL",
    "stateName": "Illinois",
    "population": 150251,
    "lat": 42.2711311,
    "lon": -89.09399520000001
  },
  {
    "id": "alexandria-va",
    "name": "Alexandria",
    "state": "VA",
    "stateName": "Virginia",
    "population": 148892,
    "lat": 38.804835499999996,
    "lon": -77.0469214
  },
  {
    "id": "escondido-ca",
    "name": "Escondido",
    "state": "CA",
    "stateName": "California",
    "population": 148738,
    "lat": 33.1192068,
    "lon": -117.086421
  },
  {
    "id": "mckinney-tx",
    "name": "McKinney",
    "state": "TX",
    "stateName": "Texas",
    "population": 148559,
    "lat": 33.197246500000006,
    "lon": -96.6397822
  },
  {
    "id": "kansas-city-ks",
    "name": "Kansas City",
    "state": "KS",
    "stateName": "Kansas",
    "population": 148483,
    "lat": 39.114053000000006,
    "lon": -94.6274636
  },
  {
    "id": "joliet-il",
    "name": "Joliet",
    "state": "IL",
    "stateName": "Illinois",
    "population": 147806,
    "lat": 41.525031,
    "lon": -88.0817251
  },
  {
    "id": "sunnyvale-ca",
    "name": "Sunnyvale",
    "state": "CA",
    "stateName": "California",
    "population": 147559,
    "lat": 37.368829999999996,
    "lon": -122.03634960000001
  },
  {
    "id": "torrance-ca",
    "name": "Torrance",
    "state": "CA",
    "stateName": "California",
    "population": 147478,
    "lat": 33.835849200000006,
    "lon": -118.34062879999999
  },
  {
    "id": "bridgeport-ct",
    "name": "Bridgeport",
    "state": "CT",
    "stateName": "Connecticut",
    "population": 147216,
    "lat": 41.18654779999999,
    "lon": -73.1951767
  },
  {
    "id": "lakewood-co",
    "name": "Lakewood",
    "state": "CO",
    "stateName": "Colorado",
    "population": 147214,
    "lat": 39.7047095,
    "lon": -105.08137340000002
  },
  {
    "id": "hollywood-fl",
    "name": "Hollywood",
    "state": "FL",
    "stateName": "Florida",
    "population": 146526,
    "lat": 26.0112014,
    "lon": -80.1494901
  },
  {
    "id": "paterson-nj",
    "name": "Paterson",
    "state": "NJ",
    "stateName": "New Jersey",
    "population": 145948,
    "lat": 40.916765399999996,
    "lon": -74.171811
  },
  {
    "id": "naperville-il",
    "name": "Naperville",
    "state": "IL",
    "stateName": "Illinois",
    "population": 144864,
    "lat": 41.7508391,
    "lon": -88.15353520000001
  },
  {
    "id": "syracuse-ny",
    "name": "Syracuse",
    "state": "NY",
    "stateName": "New York",
    "population": 144669,
    "lat": 43.0481221,
    "lon": -76.1474244
  },
  {
    "id": "mesquite-tx",
    "name": "Mesquite",
    "state": "TX",
    "stateName": "Texas",
    "population": 143484,
    "lat": 32.7667955,
    "lon": -96.5991593
  },
  {
    "id": "dayton-oh",
    "name": "Dayton",
    "state": "OH",
    "stateName": "Ohio",
    "population": 143355,
    "lat": 39.758947799999994,
    "lon": -84.1916069
  },
  {
    "id": "savannah-ga",
    "name": "Savannah",
    "state": "GA",
    "stateName": "Georgia",
    "population": 142772,
    "lat": 32.0835407,
    "lon": -81.0998342
  },
  {
    "id": "clarksville-tn",
    "name": "Clarksville",
    "state": "TN",
    "stateName": "Tennessee",
    "population": 142357,
    "lat": 36.5297706,
    "lon": -87.3594528
  },
  {
    "id": "orange-ca",
    "name": "Orange",
    "state": "CA",
    "stateName": "California",
    "population": 139969,
    "lat": 33.787794399999996,
    "lon": -117.8531119
  },
  {
    "id": "pasadena-ca",
    "name": "Pasadena",
    "state": "CA",
    "stateName": "California",
    "population": 139731,
    "lat": 34.1477849,
    "lon": -118.1445155
  },
  {
    "id": "fullerton-ca",
    "name": "Fullerton",
    "state": "CA",
    "stateName": "California",
    "population": 138981,
    "lat": 33.8703596,
    "lon": -117.9242966
  },
  {
    "id": "killeen-tx",
    "name": "Killeen",
    "state": "TX",
    "stateName": "Texas",
    "population": 137147,
    "lat": 31.117119399999996,
    "lon": -97.7277959
  },
  {
    "id": "frisco-tx",
    "name": "Frisco",
    "state": "TX",
    "stateName": "Texas",
    "population": 136791,
    "lat": 33.1506744,
    "lon": -96.82361159999999
  },
  {
    "id": "hampton-va",
    "name": "Hampton",
    "state": "VA",
    "stateName": "Virginia",
    "population": 136699,
    "lat": 37.0298687,
    "lon": -76.3452218
  },
  {
    "id": "mcallen-tx",
    "name": "McAllen",
    "state": "TX",
    "stateName": "Texas",
    "population": 136639,
    "lat": 26.203407100000003,
    "lon": -98.2300124
  },
  {
    "id": "warren-mi",
    "name": "Warren",
    "state": "MI",
    "stateName": "Michigan",
    "population": 134873,
    "lat": 42.5144566,
    "lon": -83.01465259999999
  },
  {
    "id": "bellevue-wa",
    "name": "Bellevue",
    "state": "WA",
    "stateName": "Washington",
    "population": 133992,
    "lat": 47.610377,
    "lon": -122.20067859999999
  },
  {
    "id": "west-valley-city-ut",
    "name": "West Valley City",
    "state": "UT",
    "stateName": "Utah",
    "population": 133579,
    "lat": 40.691613200000006,
    "lon": -112.00105009999999
  },
  {
    "id": "columbia-sc",
    "name": "Columbia",
    "state": "SC",
    "stateName": "South Carolina",
    "population": 133358,
    "lat": 34.0007104,
    "lon": -81.0348144
  },
  {
    "id": "olathe-ks",
    "name": "Olathe",
    "state": "KS",
    "stateName": "Kansas",
    "population": 131885,
    "lat": 38.8813958,
    "lon": -94.8191285
  },
  {
    "id": "sterling-heights-mi",
    "name": "Sterling Heights",
    "state": "MI",
    "stateName": "Michigan",
    "population": 131224,
    "lat": 42.5803122,
    "lon": -83.0302033
  },
  {
    "id": "new-haven-ct",
    "name": "New Haven",
    "state": "CT",
    "stateName": "Connecticut",
    "population": 130660,
    "lat": 41.308274,
    "lon": -72.9278835
  },
  {
    "id": "miramar-fl",
    "name": "Miramar",
    "state": "FL",
    "stateName": "Florida",
    "population": 130288,
    "lat": 25.9860762,
    "lon": -80.3035602
  },
  {
    "id": "waco-tx",
    "name": "Waco",
    "state": "TX",
    "stateName": "Texas",
    "population": 129030,
    "lat": 31.549333,
    "lon": -97.1466695
  },
  {
    "id": "thousand-oaks-ca",
    "name": "Thousand Oaks",
    "state": "CA",
    "stateName": "California",
    "population": 128731,
    "lat": 34.1705609,
    "lon": -118.83759369999999
  },
  {
    "id": "cedar-rapids-ia",
    "name": "Cedar Rapids",
    "state": "IA",
    "stateName": "Iowa",
    "population": 128429,
    "lat": 41.9778795,
    "lon": -91.66562320000001
  },
  {
    "id": "charleston-sc",
    "name": "Charleston",
    "state": "SC",
    "stateName": "South Carolina",
    "population": 127999,
    "lat": 32.776474900000004,
    "lon": -79.9310512
  },
  {
    "id": "visalia-ca",
    "name": "Visalia",
    "state": "CA",
    "stateName": "California",
    "population": 127763,
    "lat": 36.330228399999996,
    "lon": -119.2920585
  },
  {
    "id": "topeka-ks",
    "name": "Topeka",
    "state": "KS",
    "stateName": "Kansas",
    "population": 127679,
    "lat": 39.055823499999995,
    "lon": -95.6890185
  },
  {
    "id": "elizabeth-nj",
    "name": "Elizabeth",
    "state": "NJ",
    "stateName": "New Jersey",
    "population": 127558,
    "lat": 40.6639916,
    "lon": -74.2107006
  },
  {
    "id": "gainesville-fl",
    "name": "Gainesville",
    "state": "FL",
    "stateName": "Florida",
    "population": 127488,
    "lat": 29.6516344,
    "lon": -82.3248262
  },
  {
    "id": "thornton-co",
    "name": "Thornton",
    "state": "CO",
    "stateName": "Colorado",
    "population": 127359,
    "lat": 39.8680412,
    "lon": -104.9719243
  },
  {
    "id": "roseville-ca",
    "name": "Roseville",
    "state": "CA",
    "stateName": "California",
    "population": 127035,
    "lat": 38.752123499999996,
    "lon": -121.28800590000002
  },
  {
    "id": "carrollton-tx",
    "name": "Carrollton",
    "state": "TX",
    "stateName": "Texas",
    "population": 126700,
    "lat": 32.975641499999995,
    "lon": -96.88996359999999
  },
  {
    "id": "coral-springs-fl",
    "name": "Coral Springs",
    "state": "FL",
    "stateName": "Florida",
    "population": 126604,
    "lat": 26.271192,
    "lon": -80.27060440000001
  },
  {
    "id": "stamford-ct",
    "name": "Stamford",
    "state": "CT",
    "stateName": "Connecticut",
    "population": 126456,
    "lat": 41.0534302,
    "lon": -73.53873409999999
  },
  {
    "id": "simi-valley-ca",
    "name": "Simi Valley",
    "state": "CA",
    "stateName": "California",
    "population": 126181,
    "lat": 34.2694474,
    "lon": -118.78148200000001
  },
  {
    "id": "concord-ca",
    "name": "Concord",
    "state": "CA",
    "stateName": "California",
    "population": 125880,
    "lat": 37.9779776,
    "lon": -122.0310733
  },
  {
    "id": "hartford-ct",
    "name": "Hartford",
    "state": "CT",
    "stateName": "Connecticut",
    "population": 125017,
    "lat": 41.7637111,
    "lon": -72.6850932
  },
  {
    "id": "kent-wa",
    "name": "Kent",
    "state": "WA",
    "stateName": "Washington",
    "population": 124435,
    "lat": 47.380933500000005,
    "lon": -122.23484309999999
  },
  {
    "id": "lafayette-la",
    "name": "Lafayette",
    "state": "LA",
    "stateName": "Louisiana",
    "population": 124276,
    "lat": 30.2240897,
    "lon": -92.0198427
  },
  {
    "id": "midland-tx",
    "name": "Midland",
    "state": "TX",
    "stateName": "Texas",
    "population": 123933,
    "lat": 31.9973456,
    "lon": -102.0779146
  },
  {
    "id": "surprise-az",
    "name": "Surprise",
    "state": "AZ",
    "stateName": "Arizona",
    "population": 123546,
    "lat": 33.62923370000001,
    "lon": -112.36792790000001
  },
  {
    "id": "denton-tx",
    "name": "Denton",
    "state": "TX",
    "stateName": "Texas",
    "population": 123099,
    "lat": 33.2148412,
    "lon": -97.13306829999999
  },
  {
    "id": "victorville-ca",
    "name": "Victorville",
    "state": "CA",
    "stateName": "California",
    "population": 121096,
    "lat": 34.5362184,
    "lon": -117.29276409999999
  },
  {
    "id": "evansville-in",
    "name": "Evansville",
    "state": "IN",
    "stateName": "Indiana",
    "population": 120310,
    "lat": 37.9715592,
    "lon": -87.5710898
  },
  {
    "id": "santa-clara-ca",
    "name": "Santa Clara",
    "state": "CA",
    "stateName": "California",
    "population": 120245,
    "lat": 37.354107899999995,
    "lon": -121.9552356
  },
  {
    "id": "abilene-tx",
    "name": "Abilene",
    "state": "TX",
    "stateName": "Texas",
    "population": 120099,
    "lat": 32.4487364,
    "lon": -99.7331439
  },
  {
    "id": "athens-clarke-county-ga",
    "name": "Athens-Clarke County",
    "state": "GA",
    "stateName": "Georgia",
    "population": 119980,
    "lat": 33.9519347,
    "lon": -83.357567
  },
  {
    "id": "vallejo-ca",
    "name": "Vallejo",
    "state": "CA",
    "stateName": "California",
    "population": 118837,
    "lat": 38.1040864,
    "lon": -122.25663670000002
  },
  {
    "id": "allentown-pa",
    "name": "Allentown",
    "state": "PA",
    "stateName": "Pennsylvania",
    "population": 118577,
    "lat": 40.6084305,
    "lon": -75.4901833
  },
  {
    "id": "norman-ok",
    "name": "Norman",
    "state": "OK",
    "stateName": "Oklahoma",
    "population": 118197,
    "lat": 35.222566799999996,
    "lon": -97.4394777
  },
  {
    "id": "beaumont-tx",
    "name": "Beaumont",
    "state": "TX",
    "stateName": "Texas",
    "population": 117796,
    "lat": 30.080174,
    "lon": -94.12655620000001
  },
  {
    "id": "independence-mo",
    "name": "Independence",
    "state": "MO",
    "stateName": "Missouri",
    "population": 117240,
    "lat": 39.0911161,
    "lon": -94.4155068
  },
  {
    "id": "murfreesboro-tn",
    "name": "Murfreesboro",
    "state": "TN",
    "stateName": "Tennessee",
    "population": 117044,
    "lat": 35.8456213,
    "lon": -86.39027
  },
  {
    "id": "ann-arbor-mi",
    "name": "Ann Arbor",
    "state": "MI",
    "stateName": "Michigan",
    "population": 117025,
    "lat": 42.2808256,
    "lon": -83.7430378
  },
  {
    "id": "springfield-il",
    "name": "Springfield",
    "state": "IL",
    "stateName": "Illinois",
    "population": 117006,
    "lat": 39.7817213,
    "lon": -89.6501481
  },
  {
    "id": "berkeley-ca",
    "name": "Berkeley",
    "state": "CA",
    "stateName": "California",
    "population": 116768,
    "lat": 37.87159260000001,
    "lon": -122.272747
  },
  {
    "id": "peoria-il",
    "name": "Peoria",
    "state": "IL",
    "stateName": "Illinois",
    "population": 116513,
    "lat": 40.6936488,
    "lon": -89.58898640000001
  },
  {
    "id": "provo-ut",
    "name": "Provo",
    "state": "UT",
    "stateName": "Utah",
    "population": 116288,
    "lat": 40.233843799999995,
    "lon": -111.6585337
  },
  {
    "id": "el-monte-ca",
    "name": "El Monte",
    "state": "CA",
    "stateName": "California",
    "population": 115708,
    "lat": 34.0686206,
    "lon": -118.02756670000001
  },
  {
    "id": "columbia-mo",
    "name": "Columbia",
    "state": "MO",
    "stateName": "Missouri",
    "population": 115276,
    "lat": 38.95170529999999,
    "lon": -92.33407240000001
  },
  {
    "id": "lansing-mi",
    "name": "Lansing",
    "state": "MI",
    "stateName": "Michigan",
    "population": 113972,
    "lat": 42.732535,
    "lon": -84.55553470000001
  },
  {
    "id": "fargo-nd",
    "name": "Fargo",
    "state": "ND",
    "stateName": "North Dakota",
    "population": 113658,
    "lat": 46.8771863,
    "lon": -96.78980340000001
  },
  {
    "id": "downey-ca",
    "name": "Downey",
    "state": "CA",
    "stateName": "California",
    "population": 113242,
    "lat": 33.9401088,
    "lon": -118.13315929999999
  },
  {
    "id": "costa-mesa-ca",
    "name": "Costa Mesa",
    "state": "CA",
    "stateName": "California",
    "population": 112174,
    "lat": 33.6411316,
    "lon": -117.9186689
  },
  {
    "id": "wilmington-nc",
    "name": "Wilmington",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 112067,
    "lat": 34.2257255,
    "lon": -77.9447102
  },
  {
    "id": "arvada-co",
    "name": "Arvada",
    "state": "CO",
    "stateName": "Colorado",
    "population": 111707,
    "lat": 39.802764399999994,
    "lon": -105.08748419999999
  },
  {
    "id": "inglewood-ca",
    "name": "Inglewood",
    "state": "CA",
    "stateName": "California",
    "population": 111542,
    "lat": 33.9616801,
    "lon": -118.3531311
  },
  {
    "id": "miami-gardens-fl",
    "name": "Miami Gardens",
    "state": "FL",
    "stateName": "Florida",
    "population": 111378,
    "lat": 25.942037699999997,
    "lon": -80.2456045
  },
  {
    "id": "carlsbad-ca",
    "name": "Carlsbad",
    "state": "CA",
    "stateName": "California",
    "population": 110972,
    "lat": 33.158093300000004,
    "lon": -117.3505939
  },
  {
    "id": "westminster-co",
    "name": "Westminster",
    "state": "CO",
    "stateName": "Colorado",
    "population": 110945,
    "lat": 39.836652799999996,
    "lon": -105.03720459999998
  },
  {
    "id": "rochester-mn",
    "name": "Rochester",
    "state": "MN",
    "stateName": "Minnesota",
    "population": 110742,
    "lat": 44.0121221,
    "lon": -92.4801989
  },
  {
    "id": "odessa-tx",
    "name": "Odessa",
    "state": "TX",
    "stateName": "Texas",
    "population": 110720,
    "lat": 31.8456816,
    "lon": -102.3676431
  },
  {
    "id": "manchester-nh",
    "name": "Manchester",
    "state": "NH",
    "stateName": "New Hampshire",
    "population": 110378,
    "lat": 42.995639700000005,
    "lon": -71.4547891
  },
  {
    "id": "elgin-il",
    "name": "Elgin",
    "state": "IL",
    "stateName": "Illinois",
    "population": 110145,
    "lat": 42.035408399999994,
    "lon": -88.2825668
  },
  {
    "id": "west-jordan-ut",
    "name": "West Jordan",
    "state": "UT",
    "stateName": "Utah",
    "population": 110077,
    "lat": 40.6096698,
    "lon": -111.9391031
  },
  {
    "id": "round-rock-tx",
    "name": "Round Rock",
    "state": "TX",
    "stateName": "Texas",
    "population": 109821,
    "lat": 30.508255100000003,
    "lon": -97.678896
  },
  {
    "id": "clearwater-fl",
    "name": "Clearwater",
    "state": "FL",
    "stateName": "Florida",
    "population": 109703,
    "lat": 27.9658533,
    "lon": -82.8001026
  },
  {
    "id": "waterbury-ct",
    "name": "Waterbury",
    "state": "CT",
    "stateName": "Connecticut",
    "population": 109676,
    "lat": 41.558152500000006,
    "lon": -73.0514965
  },
  {
    "id": "gresham-or",
    "name": "Gresham",
    "state": "OR",
    "stateName": "Oregon",
    "population": 109397,
    "lat": 45.5001357,
    "lon": -122.43020130000001
  },
  {
    "id": "fairfield-ca",
    "name": "Fairfield",
    "state": "CA",
    "stateName": "California",
    "population": 109320,
    "lat": 38.2493581,
    "lon": -122.03996629999999
  },
  {
    "id": "billings-mt",
    "name": "Billings",
    "state": "MT",
    "stateName": "Montana",
    "population": 109059,
    "lat": 45.783285600000006,
    "lon": -108.50069040000001
  },
  {
    "id": "lowell-ma",
    "name": "Lowell",
    "state": "MA",
    "stateName": "Massachusetts",
    "population": 108861,
    "lat": 42.633424700000006,
    "lon": -71.3161718
  },
  {
    "id": "san-buenaventura-ventura-ca",
    "name": "San Buenaventura (Ventura)",
    "state": "CA",
    "stateName": "California",
    "population": 108817,
    "lat": 34.274646000000004,
    "lon": -119.22903159999998
  },
  {
    "id": "pueblo-co",
    "name": "Pueblo",
    "state": "CO",
    "stateName": "Colorado",
    "population": 108249,
    "lat": 38.2544472,
    "lon": -104.60914090000001
  },
  {
    "id": "high-point-nc",
    "name": "High Point",
    "state": "NC",
    "stateName": "North Carolina",
    "population": 107741,
    "lat": 35.955692299999995,
    "lon": -80.0053176
  },
  {
    "id": "west-covina-ca",
    "name": "West Covina",
    "state": "CA",
    "stateName": "California",
    "population": 107740,
    "lat": 34.0686208,
    "lon": -117.93895259999998
  },
  {
    "id": "richmond-ca",
    "name": "Richmond",
    "state": "CA",
    "stateName": "California",
    "population": 107571,
    "lat": 37.9357576,
    "lon": -122.3477486
  },
  {
    "id": "murrieta-ca",
    "name": "Murrieta",
    "state": "CA",
    "stateName": "California",
    "population": 107479,
    "lat": 33.553914299999995,
    "lon": -117.21392320000001
  },
  {
    "id": "cambridge-ma",
    "name": "Cambridge",
    "state": "MA",
    "stateName": "Massachusetts",
    "population": 107289,
    "lat": 42.373615799999996,
    "lon": -71.10973349999999
  },
  {
    "id": "antioch-ca",
    "name": "Antioch",
    "state": "CA",
    "stateName": "California",
    "population": 107100,
    "lat": 38.0049214,
    "lon": -121.80578899999999
  },
  {
    "id": "temecula-ca",
    "name": "Temecula",
    "state": "CA",
    "stateName": "California",
    "population": 106780,
    "lat": 33.4936391,
    "lon": -117.14836480000001
  },
  {
    "id": "norwalk-ca",
    "name": "Norwalk",
    "state": "CA",
    "stateName": "California",
    "population": 106589,
    "lat": 33.9022367,
    "lon": -118.08173300000001
  },
  {
    "id": "centennial-co",
    "name": "Centennial",
    "state": "CO",
    "stateName": "Colorado",
    "population": 106114,
    "lat": 39.5807452,
    "lon": -104.87717260000001
  },
  {
    "id": "everett-wa",
    "name": "Everett",
    "state": "WA",
    "stateName": "Washington",
    "population": 105370,
    "lat": 47.9789848,
    "lon": -122.2020794
  },
  {
    "id": "wichita-falls-tx",
    "name": "Wichita Falls",
    "state": "TX",
    "stateName": "Texas",
    "population": 104898,
    "lat": 33.913708500000006,
    "lon": -98.49338730000001
  },
  {
    "id": "palm-bay-fl",
    "name": "Palm Bay",
    "state": "FL",
    "stateName": "Florida",
    "population": 104898,
    "lat": 28.034462100000006,
    "lon": -80.5886646
  },
  {
    "id": "green-bay-wi",
    "name": "Green Bay",
    "state": "WI",
    "stateName": "Wisconsin",
    "population": 104779,
    "lat": 44.519159,
    "lon": -88.019826
  },
  {
    "id": "daly-city-ca",
    "name": "Daly City",
    "state": "CA",
    "stateName": "California",
    "population": 104739,
    "lat": 37.687924100000004,
    "lon": -122.47020790000002
  },
  {
    "id": "burbank-ca",
    "name": "Burbank",
    "state": "CA",
    "stateName": "California",
    "population": 104709,
    "lat": 34.18083920000001,
    "lon": -118.30896609999998
  },
  {
    "id": "richardson-tx",
    "name": "Richardson",
    "state": "TX",
    "stateName": "Texas",
    "population": 104475,
    "lat": 32.948333500000004,
    "lon": -96.72985190000001
  },
  {
    "id": "pompano-beach-fl",
    "name": "Pompano Beach",
    "state": "FL",
    "stateName": "Florida",
    "population": 104410,
    "lat": 26.2378597,
    "lon": -80.1247667
  },
  {
    "id": "north-charleston-sc",
    "name": "North Charleston",
    "state": "SC",
    "stateName": "South Carolina",
    "population": 104054,
    "lat": 32.8546197,
    "lon": -79.9748103
  },
  {
    "id": "broken-arrow-ok",
    "name": "Broken Arrow",
    "state": "OK",
    "stateName": "Oklahoma",
    "population": 103500,
    "lat": 36.060949,
    "lon": -95.7974526
  },
  {
    "id": "boulder-co",
    "name": "Boulder",
    "state": "CO",
    "stateName": "Colorado",
    "population": 103166,
    "lat": 40.0149856,
    "lon": -105.2705456
  },
  {
    "id": "west-palm-beach-fl",
    "name": "West Palm Beach",
    "state": "FL",
    "stateName": "Florida",
    "population": 102436,
    "lat": 26.7153424,
    "lon": -80.0533746
  },
  {
    "id": "santa-maria-ca",
    "name": "Santa Maria",
    "state": "CA",
    "stateName": "California",
    "population": 102216,
    "lat": 34.953033700000006,
    "lon": -120.43571909999999
  },
  {
    "id": "el-cajon-ca",
    "name": "El Cajon",
    "state": "CA",
    "stateName": "California",
    "population": 102211,
    "lat": 32.7947731,
    "lon": -116.96252690000001
  },
  {
    "id": "davenport-ia",
    "name": "Davenport",
    "state": "IA",
    "stateName": "Iowa",
    "population": 102157,
    "lat": 41.5236437,
    "lon": -90.57763670000001
  },
  {
    "id": "rialto-ca",
    "name": "Rialto",
    "state": "CA",
    "stateName": "California",
    "population": 101910,
    "lat": 34.1064001,
    "lon": -117.37032350000001
  },
  {
    "id": "las-cruces-nm",
    "name": "Las Cruces",
    "state": "NM",
    "stateName": "New Mexico",
    "population": 101324,
    "lat": 32.3199396,
    "lon": -106.7636538
  },
  {
    "id": "san-mateo-ca",
    "name": "San Mateo",
    "state": "CA",
    "stateName": "California",
    "population": 101128,
    "lat": 37.562991700000005,
    "lon": -122.32552539999999
  },
  {
    "id": "lewisville-tx",
    "name": "Lewisville",
    "state": "TX",
    "stateName": "Texas",
    "population": 101074,
    "lat": 33.046233,
    "lon": -96.994174
  },
  {
    "id": "south-bend-in",
    "name": "South Bend",
    "state": "IN",
    "stateName": "Indiana",
    "population": 100886,
    "lat": 41.676354499999995,
    "lon": -86.25198979999999
  },
  {
    "id": "lakeland-fl",
    "name": "Lakeland",
    "state": "FL",
    "stateName": "Florida",
    "population": 100710,
    "lat": 28.039465399999997,
    "lon": -81.9498042
  },
  {
    "id": "erie-pa",
    "name": "Erie",
    "state": "PA",
    "stateName": "Pennsylvania",
    "population": 100671,
    "lat": 42.1292241,
    "lon": -80.085059
  },
  {
    "id": "tyler-tx",
    "name": "Tyler",
    "state": "TX",
    "stateName": "Texas",
    "population": 100223,
    "lat": 32.351260100000005,
    "lon": -95.3010624
  },
  {
    "id": "pearland-tx",
    "name": "Pearland",
    "state": "TX",
    "stateName": "Texas",
    "population": 100065,
    "lat": 29.5635666,
    "lon": -95.2860474
  },
  {
    "id": "college-station-tx",
    "name": "College Station",
    "state": "TX",
    "stateName": "Texas",
    "population": 100050,
    "lat": 30.627977,
    "lon": -96.3344068
  },
  {
    "id": "kenosha-wi",
    "name": "Kenosha",
    "state": "WI",
    "stateName": "Wisconsin",
    "population": 99889,
    "lat": 42.5847425,
    "lon": -87.8211854
  },
  {
    "id": "sandy-springs-ga",
    "name": "Sandy Springs",
    "state": "GA",
    "stateName": "Georgia",
    "population": 99770,
    "lat": 33.9304352,
    "lon": -84.3733147
  },
  {
    "id": "clovis-ca",
    "name": "Clovis",
    "state": "CA",
    "stateName": "California",
    "population": 99769,
    "lat": 36.8252277,
    "lon": -119.70291940000001
  },
  {
    "id": "flint-mi",
    "name": "Flint",
    "state": "MI",
    "stateName": "Michigan",
    "population": 99763,
    "lat": 43.012527399999996,
    "lon": -83.6874562
  },
  {
    "id": "roanoke-va",
    "name": "Roanoke",
    "state": "VA",
    "stateName": "Virginia",
    "population": 98465,
    "lat": 37.270970399999996,
    "lon": -79.9414266
  },
  {
    "id": "albany-ny",
    "name": "Albany",
    "state": "NY",
    "stateName": "New York",
    "population": 98424,
    "lat": 42.65257929999999,
    "lon": -73.7562317
  },
  {
    "id": "jurupa-valley-ca",
    "name": "Jurupa Valley",
    "state": "CA",
    "stateName": "California",
    "population": 98030,
    "lat": 33.9971974,
    "lon": -117.48548020000001
  }
];

export const airports: AirportNode[] = [
  {
    "id": "ABQ",
    "name": "Albuquerque Intl Sunport",
    "city": "Albuquerque",
    "state": "NM",
    "lat": 35.03893155,
    "lon": -106.60826216,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "ALB",
    "name": "Albany Intl",
    "city": "Albany",
    "state": "NY",
    "lat": 42.74911611,
    "lon": -73.80198,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "ANC",
    "name": "Ted Stevens Anchorage Intl",
    "city": "Anchorage",
    "state": "AK",
    "lat": 61.17408472,
    "lon": -149.9981375,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "ATL",
    "name": "Hartsfield/Jackson Atlanta Intl",
    "city": "Atlanta",
    "state": "GA",
    "lat": 33.63669961,
    "lon": -84.427864,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "AUS",
    "name": "Austin-Bergstrom Intl",
    "city": "Austin",
    "state": "TX",
    "lat": 30.19452722,
    "lon": -97.66987611,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "BDL",
    "name": "Bradley Intl",
    "city": "Windsor Locks",
    "state": "CT",
    "lat": 41.93903222,
    "lon": -72.68431583,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "BNA",
    "name": "Nashville Intl",
    "city": "Nashville",
    "state": "TN",
    "lat": 36.124475,
    "lon": -86.67818055,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "BOI",
    "name": "Boise Air Trml/Gowen Fld",
    "city": "Boise",
    "state": "ID",
    "lat": 43.56436111,
    "lon": -116.22286111,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "BOS",
    "name": "General Edward Lawrence Logan Intl",
    "city": "Boston",
    "state": "MA",
    "lat": 42.36294444,
    "lon": -71.00638888,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "BUF",
    "name": "Buffalo Niagara Intl",
    "city": "Buffalo",
    "state": "NY",
    "lat": 42.94042722,
    "lon": -78.73056972,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "BWI",
    "name": "Baltimore/Washington Intl Thurgood Marshall",
    "city": "Baltimore",
    "state": "MD",
    "lat": 39.17572833,
    "lon": -76.66899111,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "CHS",
    "name": "Charleston Afb/Intl",
    "city": "Charleston",
    "state": "SC",
    "lat": 32.89863888,
    "lon": -80.04052777,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "CLE",
    "name": "Cleveland-Hopkins Intl",
    "city": "Cleveland",
    "state": "OH",
    "lat": 41.40940694,
    "lon": -81.85469111,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "CLT",
    "name": "Charlotte/Douglas Intl",
    "city": "Charlotte",
    "state": "NC",
    "lat": 35.21318694,
    "lon": -80.95137916,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "CMH",
    "name": "John Glenn Columbus Intl",
    "city": "Columbus",
    "state": "OH",
    "lat": 39.99694666,
    "lon": -82.89215916,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "CVG",
    "name": "Cincinnati/Northern Kentucky Intl",
    "city": "Covington",
    "state": "KY",
    "lat": 39.0488375,
    "lon": -84.66782083,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "DAL",
    "name": "Dallas Love Fld",
    "city": "Dallas",
    "state": "TX",
    "lat": 32.84594472,
    "lon": -96.85087666,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "DCA",
    "name": "Ronald Reagan Washington Natl",
    "city": "Washington",
    "state": "DC",
    "lat": 38.85144027,
    "lon": -77.03772138,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "DEN",
    "name": "Denver Intl",
    "city": "Denver",
    "state": "CO",
    "lat": 39.86166666,
    "lon": -104.67316666,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "DFW",
    "name": "Dallas-Fort Worth Intl",
    "city": "Dallas-Fort Worth",
    "state": "TX",
    "lat": 32.89723305,
    "lon": -97.03769472,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "DTW",
    "name": "Detroit Metro Wayne County",
    "city": "Detroit",
    "state": "MI",
    "lat": 42.21243111,
    "lon": -83.35339333,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "ELP",
    "name": "El Paso Intl",
    "city": "El Paso",
    "state": "TX",
    "lat": 31.80733333,
    "lon": -106.37636111,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "EWR",
    "name": "Newark Liberty Intl",
    "city": "Newark",
    "state": "NJ",
    "lat": 40.69248055,
    "lon": -74.16868777,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "FLL",
    "name": "Fort Lauderdale/Hollywood Intl",
    "city": "Fort Lauderdale",
    "state": "FL",
    "lat": 26.07166666,
    "lon": -80.14969444,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "GEG",
    "name": "Spokane Intl",
    "city": "Spokane",
    "state": "WA",
    "lat": 47.61902777,
    "lon": -117.53522222,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "GSO",
    "name": "Piedmont Triad Intl",
    "city": "Greensboro",
    "state": "NC",
    "lat": 36.10132666,
    "lon": -79.94112277,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "HNL",
    "name": "Daniel K Inouye Intl",
    "city": "Honolulu",
    "state": "HI",
    "lat": 21.31782472,
    "lon": -157.92025027,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "HOU",
    "name": "William P Hobby",
    "city": "Houston",
    "state": "TX",
    "lat": 29.64579983,
    "lon": -95.27723158,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "IAD",
    "name": "Washington Dulles Intl",
    "city": "Washington",
    "state": "DC",
    "lat": 38.94745638,
    "lon": -77.45992861,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "IAH",
    "name": "George Bush Intcntl/Houston",
    "city": "Houston",
    "state": "TX",
    "lat": 29.98443527,
    "lon": -95.3414425,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "IND",
    "name": "Indianapolis Intl",
    "city": "Indianapolis",
    "state": "IN",
    "lat": 39.71730555,
    "lon": -86.29463888,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "JAX",
    "name": "Jacksonville Intl",
    "city": "Jacksonville",
    "state": "FL",
    "lat": 30.49404555,
    "lon": -81.68784666,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "JFK",
    "name": "John F Kennedy Intl",
    "city": "New York",
    "state": "NY",
    "lat": 40.63992805,
    "lon": -73.77869222,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "LAS",
    "name": "Harry Reid Intl",
    "city": "Las Vegas",
    "state": "NV",
    "lat": 36.08034277,
    "lon": -115.15244861,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "LAX",
    "name": "Los Angeles Intl",
    "city": "Los Angeles",
    "state": "CA",
    "lat": 33.94249638,
    "lon": -118.40804861,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "LGA",
    "name": "Laguardia",
    "city": "New York",
    "state": "NY",
    "lat": 40.77724222,
    "lon": -73.87260555,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "LIT",
    "name": "Bill And Hillary Clinton Natl/Adams Fld",
    "city": "Little Rock",
    "state": "AR",
    "lat": 34.72944138,
    "lon": -92.22477722,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "MCI",
    "name": "Kansas City Intl",
    "city": "Kansas City",
    "state": "MO",
    "lat": 39.29761111,
    "lon": -94.71388888,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "MCO",
    "name": "Orlando Intl",
    "city": "Orlando",
    "state": "FL",
    "lat": 28.42938888,
    "lon": -81.309,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "MDW",
    "name": "Chicago Midway Intl",
    "city": "Chicago",
    "state": "IL",
    "lat": 41.78564313,
    "lon": -87.75272861,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "MEM",
    "name": "Frederick W Smith Intl/Memphis",
    "city": "Memphis",
    "state": "TN",
    "lat": 35.04241138,
    "lon": -89.97667916,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "MIA",
    "name": "Miami Intl",
    "city": "Miami",
    "state": "FL",
    "lat": 25.79536111,
    "lon": -80.29011583,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "MSP",
    "name": "Minneapolis-St Paul Intl/Wold-Chamberlain",
    "city": "Minneapolis",
    "state": "MN",
    "lat": 44.88197222,
    "lon": -93.22177777,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "MSY",
    "name": "Louis Armstrong New Orleans Intl",
    "city": "New Orleans",
    "state": "LA",
    "lat": 29.99327222,
    "lon": -90.2590275,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "OAK",
    "name": "Oakland San Francisco Bay",
    "city": "Oakland",
    "state": "CA",
    "lat": 37.72126138,
    "lon": -122.22115055,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "OKC",
    "name": "Okc Will Rogers Intl",
    "city": "Oklahoma City",
    "state": "OK",
    "lat": 35.39307277,
    "lon": -97.60076555,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "OMA",
    "name": "Eppley Airfield",
    "city": "Omaha",
    "state": "NE",
    "lat": 41.30316666,
    "lon": -95.89405555,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "ORD",
    "name": "Chicago O'Hare Intl",
    "city": "Chicago",
    "state": "IL",
    "lat": 41.97694027,
    "lon": -87.90814972,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "ORF",
    "name": "Norfolk Intl",
    "city": "Norfolk",
    "state": "VA",
    "lat": 36.89460416,
    "lon": -76.20122916,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "PDX",
    "name": "Portland Intl",
    "city": "Portland",
    "state": "OR",
    "lat": 45.58870886,
    "lon": -122.59686941,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "PHL",
    "name": "Philadelphia Intl",
    "city": "Philadelphia",
    "state": "PA",
    "lat": 39.87208388,
    "lon": -75.24066305,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "PHX",
    "name": "Phoenix Sky Harbor Intl",
    "city": "Phoenix",
    "state": "AZ",
    "lat": 33.43427777,
    "lon": -112.01158333,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "PIT",
    "name": "Pittsburgh Intl",
    "city": "Pittsburgh",
    "state": "PA",
    "lat": 40.49141666,
    "lon": -80.23269444,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "PVD",
    "name": "Rhode Island Tf Green Intl",
    "city": "Providence",
    "state": "RI",
    "lat": 41.72233333,
    "lon": -71.42772222,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "PWM",
    "name": "Portland Intl Jetport",
    "city": "Portland",
    "state": "ME",
    "lat": 43.6456435,
    "lon": -70.30861636,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "RDU",
    "name": "Raleigh-Durham Intl",
    "city": "Raleigh/Durham",
    "state": "NC",
    "lat": 35.87763888,
    "lon": -78.78747222,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "RIC",
    "name": "Richmond Intl",
    "city": "Richmond",
    "state": "VA",
    "lat": 37.50518111,
    "lon": -77.31973861,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "ROC",
    "name": "Frederick Douglass/Greater Rochester Intl",
    "city": "Rochester",
    "state": "NY",
    "lat": 43.11914361,
    "lon": -77.67186888,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "SAN",
    "name": "San Diego Intl",
    "city": "San Diego",
    "state": "CA",
    "lat": 32.73356277,
    "lon": -117.18966333,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "SAT",
    "name": "San Antonio Intl",
    "city": "San Antonio",
    "state": "TX",
    "lat": 29.53395833,
    "lon": -98.46905694,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "SAV",
    "name": "Savannah/Hilton Head Intl",
    "city": "Savannah",
    "state": "GA",
    "lat": 32.12758333,
    "lon": -81.20213888,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "SEA",
    "name": "Seattle-Tacoma Intl",
    "city": "Seattle",
    "state": "WA",
    "lat": 47.44988888,
    "lon": -122.31177777,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "SFO",
    "name": "San Francisco Intl",
    "city": "San Francisco",
    "state": "CA",
    "lat": 37.61880555,
    "lon": -122.37541666,
    "tier": "mega",
    "accessMinutes": 72
  },
  {
    "id": "SJC",
    "name": "Norman Y Mineta San Jose Intl",
    "city": "San Jose",
    "state": "CA",
    "lat": 37.36299472,
    "lon": -121.92862055,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "SJU",
    "name": "Luis Munoz Marin Intl",
    "city": "San Juan",
    "state": "PR",
    "lat": 18.43939916,
    "lon": -66.00213333,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "SLC",
    "name": "Salt Lake City Intl",
    "city": "Salt Lake City",
    "state": "UT",
    "lat": 40.78839333,
    "lon": -111.97777333,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "SMF",
    "name": "Sacramento Intl",
    "city": "Sacramento",
    "state": "CA",
    "lat": 38.69544444,
    "lon": -121.59077777,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "SNA",
    "name": "John Wayne/Orange County",
    "city": "Santa Ana",
    "state": "CA",
    "lat": 33.67566194,
    "lon": -117.86823305,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "STL",
    "name": "St Louis Lambert Intl",
    "city": "St Louis",
    "state": "MO",
    "lat": 38.74869822,
    "lon": -90.37002572,
    "tier": "medium",
    "accessMinutes": 48
  },
  {
    "id": "SYR",
    "name": "Syracuse Hancock Intl",
    "city": "Syracuse",
    "state": "NY",
    "lat": 43.11118138,
    "lon": -76.10632055,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "TPA",
    "name": "Tampa Intl",
    "city": "Tampa",
    "state": "FL",
    "lat": 27.97546944,
    "lon": -82.5332475,
    "tier": "large",
    "accessMinutes": 58
  },
  {
    "id": "TUL",
    "name": "Tulsa Intl",
    "city": "Tulsa",
    "state": "OK",
    "lat": 36.19839333,
    "lon": -95.88810527,
    "tier": "regional",
    "accessMinutes": 38
  },
  {
    "id": "TUS",
    "name": "Tucson Intl",
    "city": "Tucson",
    "state": "AZ",
    "lat": 32.11707027,
    "lon": -110.9414625,
    "tier": "medium",
    "accessMinutes": 48
  }
];

export const stations: StationNode[] = [
  {
    "id": "ABE",
    "name": "Aberdeen, MD",
    "city": "Aberdeen",
    "state": "MD",
    "lat": 39.508447,
    "lon": -76.16326
  },
  {
    "id": "ABN",
    "name": "Absecon, NJ",
    "city": "Absecon",
    "state": "NJ",
    "lat": 39.424041,
    "lon": -74.501475
  },
  {
    "id": "ABQ",
    "name": "Albuquerque, NM",
    "city": "Albuquerque",
    "state": "NM",
    "lat": 35.082061,
    "lon": -106.647975
  },
  {
    "id": "ACA",
    "name": "Antioch-Pittsburg, CA",
    "city": "Antioch",
    "state": "CA",
    "lat": 38.0177,
    "lon": -121.816024
  },
  {
    "id": "ACD",
    "name": "Arcadia, MO",
    "city": "Arcadia",
    "state": "MO",
    "lat": 37.592161,
    "lon": -90.624403
  },
  {
    "id": "ACY",
    "name": "Atlantic City, NJ",
    "city": "Atlantic City",
    "state": "NJ",
    "lat": 39.362689,
    "lon": -74.439903
  },
  {
    "id": "ADM",
    "name": "Ardmore, OK",
    "city": "Ardmore",
    "state": "OK",
    "lat": 34.172465,
    "lon": -97.12551
  },
  {
    "id": "AIR",
    "name": "Atwater, CA",
    "city": "Atwater",
    "state": "CA",
    "lat": 37.364226,
    "lon": -120.578288
  },
  {
    "id": "AKY",
    "name": "Ashland, KY",
    "city": "Ashland",
    "state": "KY",
    "lat": 38.480875,
    "lon": -82.639603
  },
  {
    "id": "ALB",
    "name": "Albany-Rensselaer, NY",
    "city": "Rensselaer",
    "state": "NY",
    "lat": 42.641029,
    "lon": -73.741147
  },
  {
    "id": "ALC",
    "name": "Alliance, OH",
    "city": "Alliance",
    "state": "OH",
    "lat": 40.921275,
    "lon": -81.092904
  },
  {
    "id": "ALD",
    "name": "Alderson, WV",
    "city": "Alderson",
    "state": "WV",
    "lat": 37.724277,
    "lon": -80.644856
  },
  {
    "id": "ALI",
    "name": "Albion, MI",
    "city": "Albion",
    "state": "MI",
    "lat": 42.247196,
    "lon": -84.755814
  },
  {
    "id": "ALN",
    "name": "Alton, IL",
    "city": "Alton",
    "state": "IL",
    "lat": 38.921007,
    "lon": -90.157298
  },
  {
    "id": "ALP",
    "name": "Alpine, TX",
    "city": "Alpine",
    "state": "TX",
    "lat": 30.357302,
    "lon": -103.661513
  },
  {
    "id": "ALT",
    "name": "Altoona, PA",
    "city": "Altoona",
    "state": "PA",
    "lat": 40.514475,
    "lon": -78.40162
  },
  {
    "id": "ALX",
    "name": "Alexandria, VA",
    "city": "Alexandria",
    "state": "VA",
    "lat": 38.806503,
    "lon": -77.06233
  },
  {
    "id": "ALY",
    "name": "Albany, OR",
    "city": "Albany",
    "state": "OR",
    "lat": 44.630464,
    "lon": -123.102774
  },
  {
    "id": "AMS",
    "name": "Amsterdam, NY",
    "city": "Amsterdam",
    "state": "NY",
    "lat": 42.953719,
    "lon": -74.2195
  },
  {
    "id": "ANA",
    "name": "Anaheim, CA",
    "city": "Anaheim",
    "state": "CA",
    "lat": 33.803803,
    "lon": -117.877308
  },
  {
    "id": "ARB",
    "name": "Ann Arbor, MI",
    "city": "Ann Arbor",
    "state": "MI",
    "lat": 42.287692,
    "lon": -83.743154
  },
  {
    "id": "ARD",
    "name": "Ardmore, PA",
    "city": "Ardmore",
    "state": "PA",
    "lat": 40.008278,
    "lon": -75.290399
  },
  {
    "id": "ARK",
    "name": "Arkadelphia, AR",
    "city": "Arkadelphia",
    "state": "AR",
    "lat": 34.113919,
    "lon": -93.053284
  },
  {
    "id": "ARN",
    "name": "Auburn, CA",
    "city": "Auburn",
    "state": "CA",
    "lat": 38.903638,
    "lon": -121.083187
  },
  {
    "id": "ASD",
    "name": "Ashland, VA",
    "city": "Ashland",
    "state": "VA",
    "lat": 37.759596,
    "lon": -77.481304
  },
  {
    "id": "AST",
    "name": "Aldershot, ON",
    "city": "Aldershot",
    "state": "ON",
    "lat": 43.313413,
    "lon": -79.855712
  },
  {
    "id": "ATL",
    "name": "Atlanta, GA",
    "city": "Atlanta",
    "state": "GA",
    "lat": 33.799445,
    "lon": -84.392477
  },
  {
    "id": "ATN",
    "name": "Anniston, AL",
    "city": "Anniston",
    "state": "AL",
    "lat": 33.649112,
    "lon": -85.832145
  },
  {
    "id": "ATO",
    "name": "Atco, NJ",
    "city": "Atco",
    "state": "NJ",
    "lat": 39.783504,
    "lon": -74.907893
  },
  {
    "id": "AUS",
    "name": "Austin, TX",
    "city": "Austin",
    "state": "TX",
    "lat": 30.269449,
    "lon": -97.75694
  },
  {
    "id": "BAL",
    "name": "Baltimore, MD",
    "city": "Baltimore",
    "state": "MD",
    "lat": 39.307302,
    "lon": -76.615688
  },
  {
    "id": "BAM",
    "name": "Bangor, MI",
    "city": "Bangor",
    "state": "MI",
    "lat": 42.314519,
    "lon": -86.111646
  },
  {
    "id": "BAR",
    "name": "Barstow, CA",
    "city": "Barstow",
    "state": "CA",
    "lat": 34.90482,
    "lon": -117.025435
  },
  {
    "id": "BAS",
    "name": "Bay Saint Louis, MS",
    "city": "Bay St. Louis",
    "state": "MS",
    "lat": 30.308734,
    "lon": -89.334
  },
  {
    "id": "BBK",
    "name": "Burbank, CA",
    "city": "Burbank",
    "state": "CA",
    "lat": 34.171299,
    "lon": -118.2999
  },
  {
    "id": "BBY",
    "name": "Boston, MA",
    "city": "Boston",
    "state": "MA",
    "lat": 42.347317,
    "lon": -71.075828
  },
  {
    "id": "BCV",
    "name": "Burke Centre, VA",
    "city": "Burke",
    "state": "VA",
    "lat": 38.797271,
    "lon": -77.29879
  },
  {
    "id": "BEL",
    "name": "Bellingham, WA",
    "city": "Bellingham",
    "state": "WA",
    "lat": 48.720263,
    "lon": -122.511255
  },
  {
    "id": "BEN",
    "name": "Benson, AZ",
    "city": "Benson",
    "state": "AZ",
    "lat": 31.968758,
    "lon": -110.296904
  },
  {
    "id": "BER",
    "name": "Berlin, CT",
    "city": "Berlin",
    "state": "CT",
    "lat": 41.635595,
    "lon": -72.765274
  },
  {
    "id": "BFD",
    "name": "Bakersfield, CA",
    "city": "Bakersfield",
    "state": "CA",
    "lat": 35.37214,
    "lon": -119.00821
  },
  {
    "id": "BFX",
    "name": "Buffalo, NY",
    "city": "Buffalo",
    "state": "NY",
    "lat": 42.878449,
    "lon": -78.873748
  },
  {
    "id": "BHM",
    "name": "Birmingham, AL",
    "city": "Birmingham",
    "state": "AL",
    "lat": 33.512937,
    "lon": -86.807023
  },
  {
    "id": "BIX",
    "name": "Biloxi, MS",
    "city": "Biloxi",
    "state": "MS",
    "lat": 30.39899,
    "lon": -88.891134
  },
  {
    "id": "BKY",
    "name": "Berkeley, CA",
    "city": "Berkeley",
    "state": "CA",
    "lat": 37.867254,
    "lon": -122.300707
  },
  {
    "id": "BLF",
    "name": "Bellows Falls, VT",
    "city": "Bellows Falls",
    "state": "VT",
    "lat": 43.13654,
    "lon": -72.444597
  },
  {
    "id": "BMT",
    "name": "Beaumont, TX",
    "city": "Beaumont",
    "state": "TX",
    "lat": 30.076458,
    "lon": -94.127367
  },
  {
    "id": "BNC",
    "name": "Burlington, NC",
    "city": "Burlington",
    "state": "NC",
    "lat": 36.094225,
    "lon": -79.434531
  },
  {
    "id": "BNF",
    "name": "Branford, CT",
    "city": "Branford",
    "state": "CT",
    "lat": 41.274677,
    "lon": -72.81635
  },
  {
    "id": "BNG",
    "name": "Bingen-White Salmon, WA",
    "city": "Bingen",
    "state": "WA",
    "lat": 45.71502,
    "lon": -121.46873
  },
  {
    "id": "BNL",
    "name": "Bloomington-Normal, IL",
    "city": "Normal",
    "state": "IL",
    "lat": 40.50901,
    "lon": -88.984306
  },
  {
    "id": "BON",
    "name": "Boston, MA",
    "city": "Boston",
    "state": "MA",
    "lat": 42.366235,
    "lon": -71.061122
  },
  {
    "id": "BOS",
    "name": "Boston, MA",
    "city": "Boston",
    "state": "MA",
    "lat": 42.352311,
    "lon": -71.055304
  },
  {
    "id": "BRA",
    "name": "Brattleboro, VT",
    "city": "Brattleboro",
    "state": "VT",
    "lat": 42.850849,
    "lon": -72.556497
  },
  {
    "id": "BRH",
    "name": "Brookhaven, MS",
    "city": "Brookhaven",
    "state": "MS",
    "lat": 31.582961,
    "lon": -90.44107
  },
  {
    "id": "BRK",
    "name": "Brunswick, ME",
    "city": "Brunswick",
    "state": "ME",
    "lat": 43.911388,
    "lon": -69.965541
  },
  {
    "id": "BRL",
    "name": "Burlington, IA",
    "city": "Burlington",
    "state": "IA",
    "lat": 40.805788,
    "lon": -91.101951
  },
  {
    "id": "BRO",
    "name": "Browning, MT",
    "city": "Browning",
    "state": "MT",
    "lat": 48.534067,
    "lon": -113.013151
  },
  {
    "id": "BRP",
    "name": "Bridgeport, CT",
    "city": "Bridgeport",
    "state": "CT",
    "lat": 41.178006,
    "lon": -73.187539
  },
  {
    "id": "BTL",
    "name": "Battle Creek, MI",
    "city": "Battle Creek",
    "state": "MI",
    "lat": 42.318453,
    "lon": -85.187825
  },
  {
    "id": "BTN",
    "name": "Burlington, VT",
    "city": "Burlington",
    "state": "VT",
    "lat": 44.4757,
    "lon": -73.21927
  },
  {
    "id": "BUF",
    "name": "Buffalo, NY",
    "city": "Depew",
    "state": "NY",
    "lat": 42.907017,
    "lon": -78.726584
  },
  {
    "id": "BUR",
    "name": "Burbank, CA",
    "city": "Burbank",
    "state": "CA",
    "lat": 34.193072,
    "lon": -118.353767
  },
  {
    "id": "BWI",
    "name": "BWI Marshall Airport, MD",
    "city": "Baltimore",
    "state": "MD",
    "lat": 39.192362,
    "lon": -76.6943
  },
  {
    "id": "BYN",
    "name": "Bryan, OH",
    "city": "Bryan",
    "state": "OH",
    "lat": 41.480319,
    "lon": -84.551799
  },
  {
    "id": "CAM",
    "name": "Camden, SC",
    "city": "Camden",
    "state": "SC",
    "lat": 34.248157,
    "lon": -80.62519
  },
  {
    "id": "CBR",
    "name": "Cleburne, TX",
    "city": "Cleburne",
    "state": "TX",
    "lat": 32.349743,
    "lon": -97.382333
  },
  {
    "id": "CBS",
    "name": "Columbus, WI",
    "city": "Columbus",
    "state": "WI",
    "lat": 43.340611,
    "lon": -89.012609
  },
  {
    "id": "CDL",
    "name": "Carbondale, IL",
    "city": "Carbondale",
    "state": "IL",
    "lat": 37.724581,
    "lon": -89.216325
  },
  {
    "id": "CEN",
    "name": "Centralia, IL",
    "city": "Centralia",
    "state": "IL",
    "lat": 38.527531,
    "lon": -89.136118
  },
  {
    "id": "CHI",
    "name": "Chicago, IL",
    "city": "Chicago",
    "state": "IL",
    "lat": 41.878992,
    "lon": -87.641015
  },
  {
    "id": "CHM",
    "name": "Champaign-Urbana, IL",
    "city": "Champaign",
    "state": "IL",
    "lat": 40.115843,
    "lon": -88.241366
  },
  {
    "id": "CHS",
    "name": "Charleston, SC",
    "city": "North Charleston",
    "state": "SC",
    "lat": 32.875473,
    "lon": -79.998048
  },
  {
    "id": "CHW",
    "name": "Charleston, WV",
    "city": "Charleston",
    "state": "WV",
    "lat": 38.346368,
    "lon": -81.638494
  },
  {
    "id": "CIC",
    "name": "Chico, CA",
    "city": "Chico",
    "state": "CA",
    "lat": 39.723259,
    "lon": -121.845861
  },
  {
    "id": "CIN",
    "name": "Cincinnati, OH",
    "city": "Cincinnati",
    "state": "OH",
    "lat": 39.109927,
    "lon": -84.537061
  },
  {
    "id": "CLA",
    "name": "Claremont, NH",
    "city": "Claremont",
    "state": "NH",
    "lat": 43.36833,
    "lon": -72.377644
  },
  {
    "id": "CLB",
    "name": "Columbia, SC",
    "city": "Columbia",
    "state": "SC",
    "lat": 33.994297,
    "lon": -81.04049
  },
  {
    "id": "CLE",
    "name": "Cleveland, OH",
    "city": "Cleveland",
    "state": "OH",
    "lat": 41.505787,
    "lon": -81.696172
  },
  {
    "id": "CLF",
    "name": "Clifton Forge, VA",
    "city": "Clifton Forge",
    "state": "VA",
    "lat": 37.814521,
    "lon": -79.827363
  },
  {
    "id": "CLN",
    "name": "Clinton, CT",
    "city": "Clinton",
    "state": "CT",
    "lat": 41.280743,
    "lon": -72.52929
  },
  {
    "id": "CLP",
    "name": "Culpeper, VA",
    "city": "Culpeper",
    "state": "VA",
    "lat": 38.47236,
    "lon": -77.993421
  },
  {
    "id": "CLT",
    "name": "Charlotte, NC",
    "city": "Charlotte",
    "state": "NC",
    "lat": 35.241403,
    "lon": -80.822812
  },
  {
    "id": "CML",
    "name": "Camarillo, CA",
    "city": "Camarillo",
    "state": "CA",
    "lat": 34.215933,
    "lon": -119.034114
  },
  {
    "id": "CMO",
    "name": "Chemult, OR",
    "city": "Chemult",
    "state": "OR",
    "lat": 43.216784,
    "lon": -121.781594
  },
  {
    "id": "CNL",
    "name": "Col Allensworth State Park, CA",
    "city": "Allensworth",
    "state": "CA",
    "lat": 35.864338,
    "lon": -119.385865
  },
  {
    "id": "CNV",
    "name": "Castleton, VT",
    "city": "Castleton",
    "state": "VT",
    "lat": 43.613382,
    "lon": -73.171337
  },
  {
    "id": "COC",
    "name": "Corcoran, CA",
    "city": "Corcoran",
    "state": "CA",
    "lat": 36.098516,
    "lon": -119.55705
  },
  {
    "id": "COI",
    "name": "Connersville, IN",
    "city": "Connersville",
    "state": "IN",
    "lat": 39.645969,
    "lon": -85.13338
  },
  {
    "id": "COT",
    "name": "Coatesville, PA",
    "city": "Coatesville",
    "state": "PA",
    "lat": 39.985688,
    "lon": -75.820929
  },
  {
    "id": "COV",
    "name": "Connellsville, PA",
    "city": "Connellsville",
    "state": "PA",
    "lat": 40.020282,
    "lon": -79.592813
  },
  {
    "id": "COX",
    "name": "Colfax, CA",
    "city": "Colfax",
    "state": "CA",
    "lat": 39.099172,
    "lon": -120.953075
  },
  {
    "id": "CPN",
    "name": "Carpinteria, CA",
    "city": "Carpinteria",
    "state": "CA",
    "lat": 34.39678,
    "lon": -119.522975
  },
  {
    "id": "CRF",
    "name": "Crawfordsville, IN",
    "city": "Crawfordsville",
    "state": "IN",
    "lat": 40.044705,
    "lon": -86.899187
  },
  {
    "id": "CRH",
    "name": "Cherry Hill, NJ",
    "city": "Cherry Hill",
    "state": "NJ",
    "lat": 39.928946,
    "lon": -75.041824
  },
  {
    "id": "CRN",
    "name": "Creston, IA",
    "city": "Creston",
    "state": "IA",
    "lat": 41.05692,
    "lon": -94.361617
  },
  {
    "id": "CRT",
    "name": "Croton-Harmon, NY",
    "city": "Croton-on-Hudson",
    "state": "NY",
    "lat": 41.189903,
    "lon": -73.882394
  },
  {
    "id": "CRV",
    "name": "Carlinville, IL",
    "city": "Carlinville",
    "state": "IL",
    "lat": 39.279295,
    "lon": -89.889276
  },
  {
    "id": "CSN",
    "name": "Clemson, SC",
    "city": "Clemson",
    "state": "SC",
    "lat": 34.691115,
    "lon": -82.832501
  },
  {
    "id": "CTL",
    "name": "Centralia, WA",
    "city": "Centralia",
    "state": "WA",
    "lat": 46.71747,
    "lon": -122.953062
  },
  {
    "id": "CUM",
    "name": "Cumberland, MD",
    "city": "Cumberland",
    "state": "MD",
    "lat": 39.650628,
    "lon": -78.758
  },
  {
    "id": "CUT",
    "name": "Cut Bank, MT",
    "city": "Cut Bank",
    "state": "MT",
    "lat": 48.638364,
    "lon": -112.331584
  },
  {
    "id": "CVS",
    "name": "Charlottesville, VA",
    "city": "Charlottesville",
    "state": "VA",
    "lat": 38.031484,
    "lon": -78.491684
  },
  {
    "id": "CWH",
    "name": "Cornwells Heights, PA",
    "city": "Cornwells Heights",
    "state": "PA",
    "lat": 40.071663,
    "lon": -74.952187
  },
  {
    "id": "CWT",
    "name": "Chatsworth, CA",
    "city": "Chatsworth",
    "state": "CA",
    "lat": 34.253205,
    "lon": -118.599417
  },
  {
    "id": "CYN",
    "name": "Cary, NC",
    "city": "Cary",
    "state": "NC",
    "lat": 35.788294,
    "lon": -78.782246
  },
  {
    "id": "DAL",
    "name": "Dallas, TX",
    "city": "Dallas",
    "state": "TX",
    "lat": 32.776094,
    "lon": -96.807235
  },
  {
    "id": "DAN",
    "name": "Danville, VA",
    "city": "Danville",
    "state": "VA",
    "lat": 36.58409,
    "lon": -79.383968
  },
  {
    "id": "DAV",
    "name": "Davis, CA",
    "city": "Davis",
    "state": "CA",
    "lat": 38.543562,
    "lon": -121.737707
  },
  {
    "id": "DDG",
    "name": "Dodge City, KS",
    "city": "Dodge City",
    "state": "KS",
    "lat": 37.752306,
    "lon": -100.016961
  },
  {
    "id": "DEM",
    "name": "Deming, NM",
    "city": "Deming",
    "state": "NM",
    "lat": 32.27177,
    "lon": -107.754346
  },
  {
    "id": "DEN",
    "name": "Denver, CO",
    "city": "Denver",
    "state": "CO",
    "lat": 39.752959,
    "lon": -104.999929
  },
  {
    "id": "DER",
    "name": "Dearborn, MI",
    "city": "Dearborn",
    "state": "MI",
    "lat": 42.307167,
    "lon": -83.235311
  },
  {
    "id": "DET",
    "name": "Detroit, MI",
    "city": "Detroit",
    "state": "MI",
    "lat": 42.368097,
    "lon": -83.072397
  },
  {
    "id": "DFB",
    "name": "Deerfield Beach, FL",
    "city": "Deerfield Beach",
    "state": "FL",
    "lat": 26.317069,
    "lon": -80.122147
  },
  {
    "id": "DHM",
    "name": "Durham, NH",
    "city": "Durham",
    "state": "NH",
    "lat": 43.139328,
    "lon": -70.936013
  },
  {
    "id": "DIL",
    "name": "Dillon, SC",
    "city": "Dillon",
    "state": "SC",
    "lat": 34.417647,
    "lon": -79.372301
  },
  {
    "id": "DLB",
    "name": "Delray Beach, FL",
    "city": "Delray Beach",
    "state": "FL",
    "lat": 26.454021,
    "lon": -80.091154
  },
  {
    "id": "DLD",
    "name": "DeLand, FL",
    "city": "DeLand",
    "state": "FL",
    "lat": 29.017849,
    "lon": -81.352477
  },
  {
    "id": "DLK",
    "name": "Detroit Lakes, MN",
    "city": "Detroit Lakes",
    "state": "MN",
    "lat": 46.819692,
    "lon": -95.845998
  },
  {
    "id": "DNC",
    "name": "Durham, NC",
    "city": "Durham",
    "state": "NC",
    "lat": 35.997347,
    "lon": -78.906299
  },
  {
    "id": "DNK",
    "name": "Denmark, SC",
    "city": "Denmark",
    "state": "SC",
    "lat": 33.326184,
    "lon": -81.143635
  },
  {
    "id": "DOA",
    "name": "Dowagiac, MI",
    "city": "Dowagiac",
    "state": "MI",
    "lat": 41.980941,
    "lon": -86.109041
  },
  {
    "id": "DOV",
    "name": "Dover, NH",
    "city": "Dover",
    "state": "NH",
    "lat": 43.197968,
    "lon": -70.878361
  },
  {
    "id": "DOW",
    "name": "Downingtown, PA",
    "city": "Downingtown",
    "state": "PA",
    "lat": 40.002193,
    "lon": -75.710775
  },
  {
    "id": "DQN",
    "name": "Du Quoin, IL",
    "city": "Du Quoin",
    "state": "IL",
    "lat": 38.012328,
    "lon": -89.240254
  },
  {
    "id": "DRD",
    "name": "Durand, MI",
    "city": "Durand",
    "state": "MI",
    "lat": 42.909495,
    "lon": -83.98232
  },
  {
    "id": "DRT",
    "name": "Del Rio, TX",
    "city": "Del Rio",
    "state": "TX",
    "lat": 29.362202,
    "lon": -100.902662
  },
  {
    "id": "DUN",
    "name": "Dunsmuir, CA",
    "city": "Dunsmuir",
    "state": "CA",
    "lat": 41.211127,
    "lon": -122.270587
  },
  {
    "id": "DVL",
    "name": "Devils Lake, ND",
    "city": "Devils Lake",
    "state": "ND",
    "lat": 48.110468,
    "lon": -98.861372
  },
  {
    "id": "DWT",
    "name": "Dwight, IL",
    "city": "Dwight",
    "state": "IL",
    "lat": 41.089854,
    "lon": -88.430707
  },
  {
    "id": "DYE",
    "name": "Dyer, IN",
    "city": "Dyer",
    "state": "IN",
    "lat": 41.515413,
    "lon": -87.518076
  },
  {
    "id": "EDM",
    "name": "Edmonds, WA",
    "city": "Edmonds",
    "state": "WA",
    "lat": 47.811081,
    "lon": -122.384141
  },
  {
    "id": "EFG",
    "name": "Effingham, IL",
    "city": "Effingham",
    "state": "IL",
    "lat": 39.117059,
    "lon": -88.54711
  },
  {
    "id": "EGH",
    "name": "Egg Harbor City, NJ",
    "city": "Egg Harbor City",
    "state": "NJ",
    "lat": 39.526494,
    "lon": -74.64802
  },
  {
    "id": "EKH",
    "name": "Elkhart, IN",
    "city": "Elkhart",
    "state": "IN",
    "lat": 41.680748,
    "lon": -85.971848
  },
  {
    "id": "ELK",
    "name": "Elko, NV",
    "city": "Elko",
    "state": "NV",
    "lat": 40.836483,
    "lon": -115.75053
  },
  {
    "id": "ELP",
    "name": "El Paso, TX",
    "city": "El Paso",
    "state": "TX",
    "lat": 31.757346,
    "lon": -106.495644
  },
  {
    "id": "ELT",
    "name": "Elizabethtown, PA",
    "city": "Elizabethtown",
    "state": "PA",
    "lat": 40.147028,
    "lon": -76.612234
  },
  {
    "id": "ELY",
    "name": "Elyria, OH",
    "city": "Elyria",
    "state": "OH",
    "lat": 41.370033,
    "lon": -82.096685
  },
  {
    "id": "EMY",
    "name": "Emeryville, CA",
    "city": "Emeryville",
    "state": "CA",
    "lat": 37.840474,
    "lon": -122.291615
  },
  {
    "id": "EPH",
    "name": "Ephrata, WA",
    "city": "Ephrata",
    "state": "WA",
    "lat": 47.320948,
    "lon": -119.549267
  },
  {
    "id": "ERI",
    "name": "Erie, PA",
    "city": "Erie",
    "state": "PA",
    "lat": 42.120847,
    "lon": -80.082444
  },
  {
    "id": "ESM",
    "name": "Essex, MT",
    "city": "Essex",
    "state": "MT",
    "lat": 48.275543,
    "lon": -113.610942
  },
  {
    "id": "ESX",
    "name": "Essex Junction, VT",
    "city": "Essex Junction",
    "state": "VT",
    "lat": 44.492466,
    "lon": -73.110277
  },
  {
    "id": "EUG",
    "name": "Eugene, OR",
    "city": "Eugene",
    "state": "OR",
    "lat": 44.055043,
    "lon": -123.092361
  },
  {
    "id": "EVR",
    "name": "Everett, WA",
    "city": "Everett",
    "state": "WA",
    "lat": 47.975401,
    "lon": -122.197858
  },
  {
    "id": "EWR",
    "name": "Newark, NJ",
    "city": "Newark",
    "state": "NJ",
    "lat": 40.696618,
    "lon": -74.18229
  },
  {
    "id": "EXR",
    "name": "Exeter, NH",
    "city": "Exeter",
    "state": "NH",
    "lat": 42.98102,
    "lon": -70.9587
  },
  {
    "id": "EXT",
    "name": "Exton, PA",
    "city": "Exton",
    "state": "PA",
    "lat": 40.019291,
    "lon": -75.621713
  },
  {
    "id": "FAR",
    "name": "Fargo, ND",
    "city": "Fargo",
    "state": "ND",
    "lat": 46.880982,
    "lon": -96.785372
  },
  {
    "id": "FAY",
    "name": "Fayetteville, NC",
    "city": "Fayetteville",
    "state": "NC",
    "lat": 35.054993,
    "lon": -78.884788
  },
  {
    "id": "FBG",
    "name": "Fredericksburg, VA",
    "city": "Fredericksburg",
    "state": "VA",
    "lat": 38.29808,
    "lon": -77.457707
  },
  {
    "id": "FED",
    "name": "Fort Edward-Glens Falls, NY",
    "city": "Fort Edward",
    "state": "NY",
    "lat": 43.269603,
    "lon": -73.58055
  },
  {
    "id": "FFV",
    "name": "Fairfield-Vacaville, CA",
    "city": "Fairfield",
    "state": "CA",
    "lat": 38.285626,
    "lon": -121.967926
  },
  {
    "id": "FLG",
    "name": "Flagstaff, AZ",
    "city": "Flagstaff",
    "state": "AZ",
    "lat": 35.197374,
    "lon": -111.648871
  },
  {
    "id": "FLN",
    "name": "Flint, MI",
    "city": "Flint",
    "state": "MI",
    "lat": 43.015425,
    "lon": -83.651728
  },
  {
    "id": "FLO",
    "name": "Florence, SC",
    "city": "Florence",
    "state": "SC",
    "lat": 34.199157,
    "lon": -79.757056
  },
  {
    "id": "FMD",
    "name": "Fort Madison, IA",
    "city": "Fort Madison",
    "state": "IA",
    "lat": 40.629558,
    "lon": -91.313529
  },
  {
    "id": "FMG",
    "name": "Fort Morgan, CO",
    "city": "Fort Morgan",
    "state": "CO",
    "lat": 40.247169,
    "lon": -103.802818
  },
  {
    "id": "FMT",
    "name": "Fremont, CA",
    "city": "Fremont",
    "state": "CA",
    "lat": 37.559093,
    "lon": -122.007496
  },
  {
    "id": "FNO",
    "name": "Fresno, CA",
    "city": "Fresno",
    "state": "CA",
    "lat": 36.738457,
    "lon": -119.782926
  },
  {
    "id": "FRA",
    "name": "Framingham, MA",
    "city": "Framingham",
    "state": "MA",
    "lat": 42.275993,
    "lon": -71.420033
  },
  {
    "id": "FRE",
    "name": "Freeport, ME",
    "city": "Freeport",
    "state": "ME",
    "lat": 43.855035,
    "lon": -70.102358
  },
  {
    "id": "FTC",
    "name": "Ticonderoga, NY",
    "city": "Ticonderoga",
    "state": "NY",
    "lat": 43.853788,
    "lon": -73.389681
  },
  {
    "id": "FTL",
    "name": "Fort Lauderdale, FL",
    "city": "Fort Lauderdale",
    "state": "FL",
    "lat": 26.119256,
    "lon": -80.17
  },
  {
    "id": "FTN",
    "name": "Fulton, KY",
    "city": "Fulton",
    "state": "KY",
    "lat": 36.525704,
    "lon": -88.888772
  },
  {
    "id": "FTW",
    "name": "Fort Worth, TX",
    "city": "Fort Worth",
    "state": "TX",
    "lat": 32.752563,
    "lon": -97.326673
  },
  {
    "id": "FUL",
    "name": "Fullerton, CA",
    "city": "Fullerton",
    "state": "CA",
    "lat": 33.868969,
    "lon": -117.922849
  },
  {
    "id": "GAC",
    "name": "Santa Clara, CA",
    "city": "Santa Clara",
    "state": "CA",
    "lat": 37.406778,
    "lon": -121.967003
  },
  {
    "id": "GAS",
    "name": "Gastonia, NC",
    "city": "Gastonia",
    "state": "NC",
    "lat": 35.269186,
    "lon": -81.162366
  },
  {
    "id": "GBB",
    "name": "Galesburg, IL",
    "city": "Galesburg",
    "state": "IL",
    "lat": 40.944678,
    "lon": -90.364106
  },
  {
    "id": "GCK",
    "name": "Garden City, KS",
    "city": "Garden City",
    "state": "KS",
    "lat": 37.964365,
    "lon": -100.873256
  },
  {
    "id": "GDL",
    "name": "Glendale, CA",
    "city": "Glendale",
    "state": "CA",
    "lat": 34.123706,
    "lon": -118.258868
  },
  {
    "id": "GFD",
    "name": "Greenfield, MA",
    "city": "Greenfield",
    "state": "MA",
    "lat": 42.585458,
    "lon": -72.600765
  },
  {
    "id": "GFK",
    "name": "Grand Forks, ND",
    "city": "Grand Forks",
    "state": "ND",
    "lat": 47.917522,
    "lon": -97.110835
  },
  {
    "id": "GGW",
    "name": "Glasgow, MT",
    "city": "Glasgow",
    "state": "MT",
    "lat": 48.194854,
    "lon": -106.636188
  },
  {
    "id": "GJT",
    "name": "Grand Junction, CO",
    "city": "Grand Junction",
    "state": "CO",
    "lat": 39.064375,
    "lon": -108.569929
  },
  {
    "id": "GLE",
    "name": "Gainesville, TX",
    "city": "Gainesville",
    "state": "TX",
    "lat": 33.625159,
    "lon": -97.140896
  },
  {
    "id": "GLM",
    "name": "Gilman, IL",
    "city": "Gilman",
    "state": "IL",
    "lat": 40.752547,
    "lon": -87.998055
  },
  {
    "id": "GLN",
    "name": "Glenview, IL",
    "city": "Glenview",
    "state": "IL",
    "lat": 42.075038,
    "lon": -87.805562
  },
  {
    "id": "GLP",
    "name": "Gallup, NM",
    "city": "Gallup",
    "state": "NM",
    "lat": 35.529176,
    "lon": -108.740548
  },
  {
    "id": "GMS",
    "name": "Grimsby, ON",
    "city": "Grimsby",
    "state": "ON",
    "lat": 43.195949,
    "lon": -79.557945
  },
  {
    "id": "GNB",
    "name": "Greensburg, PA",
    "city": "Greensburg",
    "state": "PA",
    "lat": 40.304986,
    "lon": -79.546893
  },
  {
    "id": "GNS",
    "name": "Gainesville, GA",
    "city": "Gainesville",
    "state": "GA",
    "lat": 34.288897,
    "lon": -83.819694
  },
  {
    "id": "GPK",
    "name": "East Glacier Park, MT",
    "city": "East Glacier Park",
    "state": "MT",
    "lat": 48.442333,
    "lon": -113.219523
  },
  {
    "id": "GRA",
    "name": "Granby, CO",
    "city": "Granby",
    "state": "CO",
    "lat": 40.084188,
    "lon": -105.935503
  },
  {
    "id": "GRI",
    "name": "Green River, UT",
    "city": "Green River",
    "state": "UT",
    "lat": 38.992039,
    "lon": -110.165228
  },
  {
    "id": "GRO",
    "name": "Greensboro, NC",
    "city": "Greensboro",
    "state": "NC",
    "lat": 36.069797,
    "lon": -79.78708
  },
  {
    "id": "GRR",
    "name": "Grand Rapids, MI",
    "city": "Grand Rapids",
    "state": "MI",
    "lat": 42.955788,
    "lon": -85.672447
  },
  {
    "id": "GRV",
    "name": "Greenville, SC",
    "city": "Greenville",
    "state": "SC",
    "lat": 34.858256,
    "lon": -82.413486
  },
  {
    "id": "GSC",
    "name": "Glenwood Springs, CO",
    "city": "Glenwood Springs",
    "state": "CO",
    "lat": 39.547903,
    "lon": -107.323218
  },
  {
    "id": "GTA",
    "name": "Goleta, CA",
    "city": "Goleta",
    "state": "CA",
    "lat": 34.437729,
    "lon": -119.843092
  },
  {
    "id": "GUA",
    "name": "Guadalupe, CA",
    "city": "Guadalupe",
    "state": "CA",
    "lat": 34.962927,
    "lon": -120.57341
  },
  {
    "id": "GUF",
    "name": "Gulfport, MS",
    "city": "Gulfport",
    "state": "MS",
    "lat": 30.369036,
    "lon": -89.09478
  },
  {
    "id": "GUI",
    "name": "Guilford, CT",
    "city": "Guilford",
    "state": "CT",
    "lat": 41.275369,
    "lon": -72.67361
  },
  {
    "id": "GVB",
    "name": "Grover Beach, CA",
    "city": "Grover Beach",
    "state": "CA",
    "lat": 35.12126,
    "lon": -120.629266
  },
  {
    "id": "GWD",
    "name": "Greenwood, MS",
    "city": "Greenwood",
    "state": "MS",
    "lat": 33.517159,
    "lon": -90.176454
  },
  {
    "id": "HAM",
    "name": "Hamlet, NC",
    "city": "Hamlet",
    "state": "NC",
    "lat": 34.883663,
    "lon": -79.699218
  },
  {
    "id": "HAR",
    "name": "Harrisburg, PA",
    "city": "Harrisburg",
    "state": "PA",
    "lat": 40.26205,
    "lon": -76.878256
  },
  {
    "id": "HAS",
    "name": "Hastings, NE",
    "city": "Hastings",
    "state": "NE",
    "lat": 40.584276,
    "lon": -98.387534
  },
  {
    "id": "HAV",
    "name": "Havre, MT",
    "city": "Havre",
    "state": "MT",
    "lat": 48.554465,
    "lon": -109.678352
  },
  {
    "id": "HAY",
    "name": "Hayward, CA",
    "city": "Hayward",
    "state": "CA",
    "lat": 37.665997,
    "lon": -122.099277
  },
  {
    "id": "HAZ",
    "name": "Hazlehurst, MS",
    "city": "Hazlehurst",
    "state": "MS",
    "lat": 31.86132,
    "lon": -90.394347
  },
  {
    "id": "HBG",
    "name": "Hattiesburg, MS",
    "city": "Hattiesburg",
    "state": "MS",
    "lat": 31.326921,
    "lon": -89.286463
  },
  {
    "id": "HEM",
    "name": "Hermann, MO",
    "city": "Hermann",
    "state": "MO",
    "lat": 38.707283,
    "lon": -91.432558
  },
  {
    "id": "HER",
    "name": "Helper, UT",
    "city": "Helper",
    "state": "UT",
    "lat": 39.684036,
    "lon": -110.853894
  },
  {
    "id": "HFD",
    "name": "Hartford, CT",
    "city": "Hartford",
    "state": "CT",
    "lat": 41.768761,
    "lon": -72.681314
  },
  {
    "id": "HFY",
    "name": "Harpers Ferry, WV",
    "city": "Harpers Ferry",
    "state": "WV",
    "lat": 39.324452,
    "lon": -77.731078
  },
  {
    "id": "HGD",
    "name": "Huntingdon, PA",
    "city": "Huntingdon",
    "state": "PA",
    "lat": 40.483665,
    "lon": -78.01178
  },
  {
    "id": "HHL",
    "name": "Haverhill, MA",
    "city": "Haverhill",
    "state": "MA",
    "lat": 42.773297,
    "lon": -71.086375
  },
  {
    "id": "HIN",
    "name": "Hinton, WV",
    "city": "Hinton",
    "state": "WV",
    "lat": 37.675037,
    "lon": -80.892232
  },
  {
    "id": "HLD",
    "name": "Holdrege, NE",
    "city": "Holdrege",
    "state": "NE",
    "lat": 40.436013,
    "lon": -99.370077
  },
  {
    "id": "HLK",
    "name": "Holyoke, MA",
    "city": "Holyoke",
    "state": "MA",
    "lat": 42.204156,
    "lon": -72.602309
  },
  {
    "id": "HMD",
    "name": "Hammond, LA",
    "city": "Hammond",
    "state": "LA",
    "lat": 30.50718,
    "lon": -90.462169
  },
  {
    "id": "HMI",
    "name": "Hammond-Whiting, IN",
    "city": "Hammond",
    "state": "IN",
    "lat": 41.691155,
    "lon": -87.506511
  },
  {
    "id": "HMW",
    "name": "Homewood, IL",
    "city": "Homewood",
    "state": "IL",
    "lat": 41.562446,
    "lon": -87.668685
  },
  {
    "id": "HNF",
    "name": "Hanford, CA",
    "city": "Hanford",
    "state": "CA",
    "lat": 36.326078,
    "lon": -119.651816
  },
  {
    "id": "HOL",
    "name": "Hollywood, FL",
    "city": "Hollywood",
    "state": "FL",
    "lat": 26.011641,
    "lon": -80.167884
  },
  {
    "id": "HOM",
    "name": "Holland, MI",
    "city": "Holland",
    "state": "MI",
    "lat": 42.791096,
    "lon": -86.096553
  },
  {
    "id": "HOP",
    "name": "Hope, AR",
    "city": "Hope",
    "state": "AR",
    "lat": 33.668913,
    "lon": -93.592247
  },
  {
    "id": "HOS",
    "name": "Houston, TX",
    "city": "Houston",
    "state": "TX",
    "lat": 29.767245,
    "lon": -95.367526
  },
  {
    "id": "HPT",
    "name": "High Point, NC",
    "city": "High Point",
    "state": "NC",
    "lat": 35.957128,
    "lon": -80.006097
  },
  {
    "id": "HTN",
    "name": "Hammonton, NJ",
    "city": "Hammonton",
    "state": "NJ",
    "lat": 39.631317,
    "lon": -74.79934
  },
  {
    "id": "HUD",
    "name": "Hudson, NY",
    "city": "Hudson",
    "state": "NY",
    "lat": 42.253891,
    "lon": -73.797729
  },
  {
    "id": "HUN",
    "name": "Huntington, WV",
    "city": "Huntington",
    "state": "WV",
    "lat": 38.41582,
    "lon": -82.439735
  },
  {
    "id": "HUT",
    "name": "Hutchinson, KS",
    "city": "Hutchinson",
    "state": "KS",
    "lat": 38.055712,
    "lon": -97.931522
  },
  {
    "id": "IDP",
    "name": "Independence, MO",
    "city": "Independence",
    "state": "MO",
    "lat": 39.086917,
    "lon": -94.429711
  },
  {
    "id": "IND",
    "name": "Indianapolis, IN",
    "city": "Indianapolis",
    "state": "IN",
    "lat": 39.761984,
    "lon": -86.160423
  },
  {
    "id": "IRV",
    "name": "Irvine, CA",
    "city": "Irvine",
    "state": "CA",
    "lat": 33.656771,
    "lon": -117.733695
  },
  {
    "id": "JAN",
    "name": "Jackson, MS",
    "city": "Jackson",
    "state": "MS",
    "lat": 32.300808,
    "lon": -90.190936
  },
  {
    "id": "JAX",
    "name": "Jacksonville, FL",
    "city": "Jacksonville",
    "state": "FL",
    "lat": 30.365601,
    "lon": -81.723893
  },
  {
    "id": "JEF",
    "name": "Jefferson City, MO",
    "city": "Jefferson City",
    "state": "MO",
    "lat": 38.57887,
    "lon": -92.169906
  },
  {
    "id": "JOL",
    "name": "Joliet, IL",
    "city": "Joliet",
    "state": "IL",
    "lat": 41.524647,
    "lon": -88.078731
  },
  {
    "id": "JSP",
    "name": "Jesup, GA",
    "city": "Jesup",
    "state": "GA",
    "lat": 31.605589,
    "lon": -81.882173
  },
  {
    "id": "JST",
    "name": "Johnstown, PA",
    "city": "Johnstown",
    "state": "PA",
    "lat": 40.329689,
    "lon": -78.921996
  },
  {
    "id": "JXN",
    "name": "Jackson, MI",
    "city": "Jackson",
    "state": "MI",
    "lat": 42.248113,
    "lon": -84.39967
  },
  {
    "id": "KAL",
    "name": "Kalamazoo, MI",
    "city": "Kalamazoo",
    "state": "MI",
    "lat": 42.295255,
    "lon": -85.584018
  },
  {
    "id": "KAN",
    "name": "Kannapolis, NC",
    "city": "Kannapolis",
    "state": "NC",
    "lat": 35.496172,
    "lon": -80.624928
  },
  {
    "id": "KCY",
    "name": "Kansas City, MO",
    "city": "Kansas City",
    "state": "MO",
    "lat": 39.084576,
    "lon": -94.585129
  },
  {
    "id": "KEE",
    "name": "Kewanee, IL",
    "city": "Kewanee",
    "state": "IL",
    "lat": 41.245765,
    "lon": -89.927544
  },
  {
    "id": "KEL",
    "name": "Kelso-Longview, WA",
    "city": "Kelso",
    "state": "WA",
    "lat": 46.142264,
    "lon": -122.913016
  },
  {
    "id": "KFS",
    "name": "Klamath Falls, OR",
    "city": "Klamath Falls",
    "state": "OR",
    "lat": 42.225509,
    "lon": -121.771952
  },
  {
    "id": "KIN",
    "name": "Kingston, RI",
    "city": "West Kingston",
    "state": "RI",
    "lat": 41.483959,
    "lon": -71.560597
  },
  {
    "id": "KIS",
    "name": "Kissimmee, FL",
    "city": "Kissimmee",
    "state": "FL",
    "lat": 28.293835,
    "lon": -81.404234
  },
  {
    "id": "KKI",
    "name": "Kankakee, IL",
    "city": "Kankakee",
    "state": "IL",
    "lat": 41.119259,
    "lon": -87.86543
  },
  {
    "id": "KNG",
    "name": "Kingman, AZ",
    "city": "Kingman",
    "state": "AZ",
    "lat": 35.188279,
    "lon": -114.052816
  },
  {
    "id": "KTR",
    "name": "Kingstree, SC",
    "city": "Kingstree",
    "state": "SC",
    "lat": 33.663882,
    "lon": -79.829026
  },
  {
    "id": "KWD",
    "name": "Kirkwood, MO",
    "city": "Kirkwood",
    "state": "MO",
    "lat": 38.581067,
    "lon": -90.406761
  },
  {
    "id": "LAB",
    "name": "Latrobe, PA",
    "city": "Latrobe",
    "state": "PA",
    "lat": 40.317405,
    "lon": -79.385083
  },
  {
    "id": "LAF",
    "name": "Lafayette, IN",
    "city": "Lafayette",
    "state": "IN",
    "lat": 40.419347,
    "lon": -86.895901
  },
  {
    "id": "LAG",
    "name": "La Grange, IL",
    "city": "La Grange",
    "state": "IL",
    "lat": 41.815634,
    "lon": -87.871545
  },
  {
    "id": "LAJ",
    "name": "La Junta, CO",
    "city": "La Junta",
    "state": "CO",
    "lat": 37.988249,
    "lon": -103.543576
  },
  {
    "id": "LAK",
    "name": "Lakeland, FL",
    "city": "Lakeland",
    "state": "FL",
    "lat": 28.045603,
    "lon": -81.951874
  },
  {
    "id": "LAP",
    "name": "La Plata, MO",
    "city": "La Plata",
    "state": "MO",
    "lat": 40.02922,
    "lon": -92.493384
  },
  {
    "id": "LAU",
    "name": "Laurel, MS",
    "city": "Laurel",
    "state": "MS",
    "lat": 31.692168,
    "lon": -89.127933
  },
  {
    "id": "LAX",
    "name": "Los Angeles, CA",
    "city": "Los Angeles",
    "state": "CA",
    "lat": 34.056177,
    "lon": -118.236778
  },
  {
    "id": "LCH",
    "name": "Lake Charles, LA",
    "city": "Lake Charles",
    "state": "LA",
    "lat": 30.238126,
    "lon": -93.217037
  },
  {
    "id": "LCN",
    "name": "Lincoln, IL",
    "city": "Lincoln",
    "state": "IL",
    "lat": 40.148199,
    "lon": -89.363051
  },
  {
    "id": "LDB",
    "name": "Lordsburg, NM",
    "city": "Lordsburg",
    "state": "NM",
    "lat": 32.35007,
    "lon": -108.707025
  },
  {
    "id": "LDW",
    "name": "Lindenwold, NJ",
    "city": "Somerdale",
    "state": "NJ",
    "lat": 39.83383,
    "lon": -75.000759
  },
  {
    "id": "LEE",
    "name": "Lee's Summit, MO",
    "city": "Lee's Summit",
    "state": "MO",
    "lat": 38.912623,
    "lon": -94.377972
  },
  {
    "id": "LEW",
    "name": "Lewistown, PA",
    "city": "Lewistown",
    "state": "PA",
    "lat": 40.588309,
    "lon": -77.580047
  },
  {
    "id": "LEX",
    "name": "Lexington Barbeque Festival, NC",
    "city": "Lexington",
    "state": "NC",
    "lat": 35.820856,
    "lon": -80.251565
  },
  {
    "id": "LFT",
    "name": "Lafayette, LA",
    "city": "Lafayette",
    "state": "LA",
    "lat": 30.226548,
    "lon": -92.014519
  },
  {
    "id": "LIB",
    "name": "Libby, MT",
    "city": "Libby",
    "state": "MT",
    "lat": 48.394842,
    "lon": -115.54889
  },
  {
    "id": "LKL",
    "name": "Lakeland, FL",
    "city": "Lakeland",
    "state": "FL",
    "lat": 28.045603,
    "lon": -81.951874
  },
  {
    "id": "LMR",
    "name": "Lamar, CO",
    "city": "Lamar",
    "state": "CO",
    "lat": 38.089623,
    "lon": -102.618574
  },
  {
    "id": "LMY",
    "name": "Lamy, NM",
    "city": "Lamy",
    "state": "NM",
    "lat": 35.480973,
    "lon": -105.879968
  },
  {
    "id": "LNC",
    "name": "Lancaster, PA",
    "city": "Lancaster",
    "state": "PA",
    "lat": 40.054181,
    "lon": -76.307714
  },
  {
    "id": "LNK",
    "name": "Lincoln, NE",
    "city": "Lincoln",
    "state": "NE",
    "lat": 40.815871,
    "lon": -96.71317
  },
  {
    "id": "LNS",
    "name": "East Lansing, MI",
    "city": "East Lansing",
    "state": "MI",
    "lat": 42.718731,
    "lon": -84.495962
  },
  {
    "id": "LOD",
    "name": "Lodi, CA",
    "city": "Lodi",
    "state": "CA",
    "lat": 38.133201,
    "lon": -121.271887
  },
  {
    "id": "LOR",
    "name": "Lorton, VA",
    "city": "Lorton",
    "state": "VA",
    "lat": 38.708143,
    "lon": -77.220942
  },
  {
    "id": "LPE",
    "name": "Lapeer, MI",
    "city": "Lapeer",
    "state": "MI",
    "lat": 43.04952,
    "lon": -83.306154
  },
  {
    "id": "LPS",
    "name": "Lompoc-Surf, CA",
    "city": "Surf",
    "state": "CA",
    "lat": 34.682704,
    "lon": -120.605001
  },
  {
    "id": "LRC",
    "name": "Lawrence, KS",
    "city": "Lawrence",
    "state": "KS",
    "lat": 38.971166,
    "lon": -95.230539
  },
  {
    "id": "LRK",
    "name": "Little Rock, AR",
    "city": "Little Rock",
    "state": "AR",
    "lat": 34.750298,
    "lon": -92.286785
  },
  {
    "id": "LSE",
    "name": "La Crosse, WI",
    "city": "La Crosse",
    "state": "WI",
    "lat": 43.833155,
    "lon": -91.247298
  },
  {
    "id": "LSV",
    "name": "Las Vegas, NM",
    "city": "Las Vegas",
    "state": "NM",
    "lat": 35.593432,
    "lon": -105.212779
  },
  {
    "id": "LTM",
    "name": "Lathrop-Manteca, CA",
    "city": "Manteca",
    "state": "CA",
    "lat": 37.79836,
    "lon": -121.263658
  },
  {
    "id": "LVW",
    "name": "Longview, TX",
    "city": "Longview",
    "state": "TX",
    "lat": 32.494032,
    "lon": -94.728322
  },
  {
    "id": "LWA",
    "name": "Leavenworth, WA",
    "city": "Leavenworth",
    "state": "WA",
    "lat": 47.606493,
    "lon": -120.643965
  },
  {
    "id": "LYH",
    "name": "Lynchburg, VA",
    "city": "Lynchburg",
    "state": "VA",
    "lat": 37.406439,
    "lon": -79.156934
  },
  {
    "id": "MAC",
    "name": "Macomb, IL",
    "city": "Macomb",
    "state": "IL",
    "lat": 40.461212,
    "lon": -90.67094
  },
  {
    "id": "MAL",
    "name": "Malta, MT",
    "city": "Malta",
    "state": "MT",
    "lat": 48.360477,
    "lon": -107.872242
  },
  {
    "id": "MAT",
    "name": "Mattoon, IL",
    "city": "Mattoon",
    "state": "IL",
    "lat": 39.48273,
    "lon": -88.376045
  },
  {
    "id": "MAY",
    "name": "Maysville, KY",
    "city": "Maysville",
    "state": "KY",
    "lat": 38.652148,
    "lon": -83.771074
  },
  {
    "id": "MBY",
    "name": "Middlebury, VT",
    "city": "Middlebury",
    "state": "VT",
    "lat": 44.017425,
    "lon": -73.169775
  },
  {
    "id": "MCB",
    "name": "McComb, MS",
    "city": "McComb",
    "state": "MS",
    "lat": 31.244467,
    "lon": -90.451334
  },
  {
    "id": "MCD",
    "name": "Merced, CA",
    "city": "Merced",
    "state": "CA",
    "lat": 37.307183,
    "lon": -120.476805
  },
  {
    "id": "MCG",
    "name": "McGregor, TX",
    "city": "McGregor",
    "state": "TX",
    "lat": 31.443352,
    "lon": -97.404756
  },
  {
    "id": "MCK",
    "name": "McCook, NE",
    "city": "McCook",
    "state": "NE",
    "lat": 40.197634,
    "lon": -100.625792
  },
  {
    "id": "MDN",
    "name": "Meriden, CT",
    "city": "Meriden",
    "state": "CT",
    "lat": 41.539385,
    "lon": -72.800678
  },
  {
    "id": "MDR",
    "name": "Madera, CA",
    "city": "Madera",
    "state": "CA",
    "lat": 37.022471,
    "lon": -120.07498
  },
  {
    "id": "MDS",
    "name": "Madison, CT",
    "city": "Madison",
    "state": "CT",
    "lat": 41.283527,
    "lon": -72.59704
  },
  {
    "id": "MDT",
    "name": "Mendota, IL",
    "city": "Mendota",
    "state": "IL",
    "lat": 41.549584,
    "lon": -89.11792
  },
  {
    "id": "MEI",
    "name": "Meridian, MS",
    "city": "Meridian",
    "state": "MS",
    "lat": 32.364166,
    "lon": -88.696568
  },
  {
    "id": "MEM",
    "name": "Memphis, TN",
    "city": "Memphis",
    "state": "TN",
    "lat": 35.132458,
    "lon": -90.059109
  },
  {
    "id": "MET",
    "name": "Metropark, NJ",
    "city": "Iselin",
    "state": "NJ",
    "lat": 40.568056,
    "lon": -74.329583
  },
  {
    "id": "MHL",
    "name": "Marshall, TX",
    "city": "Marshall",
    "state": "TX",
    "lat": 32.551549,
    "lon": -94.366995
  },
  {
    "id": "MIA",
    "name": "Miami, FL",
    "city": "Miami",
    "state": "FL",
    "lat": 25.849554,
    "lon": -80.257759
  },
  {
    "id": "MID",
    "name": "Middletown, PA",
    "city": "Middletown",
    "state": "PA",
    "lat": 40.195658,
    "lon": -76.736482
  },
  {
    "id": "MIN",
    "name": "Mineola, TX",
    "city": "Mineola",
    "state": "TX",
    "lat": 32.662049,
    "lon": -95.4891
  },
  {
    "id": "MJY",
    "name": "Mount Joy, PA",
    "city": "Mount Joy",
    "state": "PA",
    "lat": 40.109165,
    "lon": -76.503443
  },
  {
    "id": "MKA",
    "name": "Milwaukee Airport-Trains, WI",
    "city": "Milwaukee",
    "state": "WI",
    "lat": 42.940583,
    "lon": -87.924359
  },
  {
    "id": "MKE",
    "name": "Milwaukee-Downtown, WI",
    "city": "Milwaukee",
    "state": "WI",
    "lat": 43.034518,
    "lon": -87.917104
  },
  {
    "id": "MKS",
    "name": "Marks, MS",
    "city": "Marks",
    "state": "MS",
    "lat": 34.258227,
    "lon": -90.272342
  },
  {
    "id": "MNG",
    "name": "Montgomery, WV",
    "city": "Montgomery",
    "state": "WV",
    "lat": 38.180743,
    "lon": -81.32403
  },
  {
    "id": "MOD",
    "name": "Modesto, CA",
    "city": "Modesto",
    "state": "CA",
    "lat": 37.668951,
    "lon": -120.912913
  },
  {
    "id": "MOE",
    "name": "Mobile, AL",
    "city": "Mobile",
    "state": "AL",
    "lat": 30.690852,
    "lon": -88.03829
  },
  {
    "id": "MOT",
    "name": "Minot, ND",
    "city": "Minot",
    "state": "ND",
    "lat": 48.236083,
    "lon": -101.298557
  },
  {
    "id": "MPK",
    "name": "Moorpark, CA",
    "city": "Moorpark",
    "state": "CA",
    "lat": 34.28476,
    "lon": -118.878059
  },
  {
    "id": "MPR",
    "name": "Montpelier-Berlin, VT",
    "city": "Montpelier",
    "state": "VT",
    "lat": 44.255749,
    "lon": -72.606394
  },
  {
    "id": "MRB",
    "name": "Martinsburg, WV",
    "city": "Martinsburg",
    "state": "WV",
    "lat": 39.458661,
    "lon": -77.961014
  },
  {
    "id": "MRC",
    "name": "Maricopa, AZ",
    "city": "Maricopa",
    "state": "AZ",
    "lat": 33.056191,
    "lon": -112.047592
  },
  {
    "id": "MSP",
    "name": "St. Paul-Minneapolis, MN",
    "city": "St. Paul",
    "state": "MN",
    "lat": 44.947661,
    "lon": -93.085355
  },
  {
    "id": "MSS",
    "name": "Manassas, VA",
    "city": "Manassas",
    "state": "VA",
    "lat": 38.750084,
    "lon": -77.472577
  },
  {
    "id": "MTP",
    "name": "Mount Pleasant, IA",
    "city": "Mount Pleasant",
    "state": "IA",
    "lat": 40.971179,
    "lon": -91.550772
  },
  {
    "id": "MTR",
    "name": "Montreal, QC",
    "city": "Montreal",
    "state": "QC",
    "lat": 45.500169,
    "lon": -73.565767
  },
  {
    "id": "MTZ",
    "name": "Martinez, CA",
    "city": "Martinez",
    "state": "CA",
    "lat": 38.018921,
    "lon": -122.138784
  },
  {
    "id": "MVN",
    "name": "Malvern, AR",
    "city": "Malvern",
    "state": "AR",
    "lat": 34.365484,
    "lon": -92.814018
  },
  {
    "id": "MVW",
    "name": "Mount Vernon, WA",
    "city": "Mount Vernon",
    "state": "WA",
    "lat": 48.41847,
    "lon": -122.334738
  },
  {
    "id": "MYS",
    "name": "Mystic, CT",
    "city": "Mystic",
    "state": "CT",
    "lat": 41.350934,
    "lon": -71.963093
  },
  {
    "id": "MYU",
    "name": "Seaside-Marina, CA",
    "city": "Seaside-Marina",
    "state": "CA",
    "lat": 36.653516,
    "lon": -121.801379
  },
  {
    "id": "NBK",
    "name": "New Brunswick, NJ",
    "city": "New Brunswick",
    "state": "NJ",
    "lat": 40.496522,
    "lon": -74.446265
  },
  {
    "id": "NBN",
    "name": "Newbern-Dyersburg, TN",
    "city": "Newbern",
    "state": "TN",
    "lat": 36.112711,
    "lon": -89.262264
  },
  {
    "id": "NBU",
    "name": "New Buffalo, MI",
    "city": "New Buffalo",
    "state": "MI",
    "lat": 41.796656,
    "lon": -86.745782
  },
  {
    "id": "NCR",
    "name": "New Carrollton, MD",
    "city": "New Carrollton",
    "state": "MD",
    "lat": 38.948098,
    "lon": -76.871494
  },
  {
    "id": "NDL",
    "name": "Needles, CA",
    "city": "Needles",
    "state": "CA",
    "lat": 34.840616,
    "lon": -114.606188
  },
  {
    "id": "NEW",
    "name": "Newton, KS",
    "city": "Newton",
    "state": "KS",
    "lat": 38.046976,
    "lon": -97.344886
  },
  {
    "id": "NFK",
    "name": "Norfolk, VA",
    "city": "Norfolk",
    "state": "VA",
    "lat": 36.843509,
    "lon": -76.276195
  },
  {
    "id": "NFL",
    "name": "Niagara Falls, NY",
    "city": "Niagara Falls",
    "state": "NY",
    "lat": 43.109908,
    "lon": -79.055276
  },
  {
    "id": "NFS",
    "name": "Niagara Falls, ON",
    "city": "Niagara Falls",
    "state": "ON",
    "lat": 43.108736,
    "lon": -79.063291
  },
  {
    "id": "NHT",
    "name": "Northampton, MA",
    "city": "Northampton",
    "state": "MA",
    "lat": 42.318858,
    "lon": -72.626379
  },
  {
    "id": "NHV",
    "name": "New Haven, CT",
    "city": "New Haven",
    "state": "CT",
    "lat": 41.297714,
    "lon": -72.92667
  },
  {
    "id": "NIB",
    "name": "New Iberia, LA",
    "city": "New Iberia",
    "state": "LA",
    "lat": 30.008415,
    "lon": -91.823809
  },
  {
    "id": "NLC",
    "name": "New London, CT",
    "city": "New London",
    "state": "CT",
    "lat": 41.354267,
    "lon": -72.093225
  },
  {
    "id": "NLS",
    "name": "Niles, MI",
    "city": "Niles",
    "state": "MI",
    "lat": 41.837412,
    "lon": -86.252372
  },
  {
    "id": "NOL",
    "name": "New Orleans, LA",
    "city": "New Orleans",
    "state": "LA",
    "lat": 29.946085,
    "lon": -90.078291
  },
  {
    "id": "NOR",
    "name": "Norman, OK",
    "city": "Norman",
    "state": "OK",
    "lat": 35.219963,
    "lon": -97.443013
  },
  {
    "id": "NPN",
    "name": "Newport News, VA",
    "city": "Newport News",
    "state": "VA",
    "lat": 37.122325,
    "lon": -76.517023
  },
  {
    "id": "NPV",
    "name": "Naperville, IL",
    "city": "Naperville",
    "state": "IL",
    "lat": 41.779514,
    "lon": -88.145497
  },
  {
    "id": "NRG",
    "name": "Northridge, CA",
    "city": "Los Angeles",
    "state": "CA",
    "lat": 34.230659,
    "lon": -118.545417
  },
  {
    "id": "NRK",
    "name": "Newark, DE",
    "city": "Newark",
    "state": "DE",
    "lat": 39.669686,
    "lon": -75.753513
  },
  {
    "id": "NRO",
    "name": "New Rochelle, NY",
    "city": "New Rochelle",
    "state": "NY",
    "lat": 40.911451,
    "lon": -73.784329
  },
  {
    "id": "NSF",
    "name": "North Carolina State Fair, NC",
    "city": "Raleigh",
    "state": "NC",
    "lat": 35.794203,
    "lon": -78.706292
  },
  {
    "id": "NWK",
    "name": "Newark, NJ",
    "city": "Newark",
    "state": "NJ",
    "lat": 40.734706,
    "lon": -74.16475
  },
  {
    "id": "NYF",
    "name": "New York State Fair, NY",
    "city": "Syracuse",
    "state": "NY",
    "lat": 43.071924,
    "lon": -76.229473
  },
  {
    "id": "NYP",
    "name": "New York, NY",
    "city": "New York",
    "state": "NY",
    "lat": 40.751038,
    "lon": -73.996327
  },
  {
    "id": "OAC",
    "name": "Oakland, CA",
    "city": "Oakland",
    "state": "CA",
    "lat": 37.752499,
    "lon": -122.198147
  },
  {
    "id": "OKC",
    "name": "Oklahoma City, OK",
    "city": "Oklahoma City",
    "state": "OK",
    "lat": 35.46549,
    "lon": -97.512749
  },
  {
    "id": "OKE",
    "name": "Okeechobee, FL",
    "city": "Okeechobee",
    "state": "FL",
    "lat": 27.251867,
    "lon": -80.830812
  },
  {
    "id": "OKJ",
    "name": "Oakland, CA",
    "city": "Oakland",
    "state": "CA",
    "lat": 37.793866,
    "lon": -122.271667
  },
  {
    "id": "OKL",
    "name": "Oakville, ON",
    "city": "Oakville",
    "state": "ON",
    "lat": 43.455394,
    "lon": -79.682392
  },
  {
    "id": "OLD",
    "name": "Orland, CA",
    "city": "Orland",
    "state": "CA",
    "lat": 39.74875,
    "lon": -122.202419
  },
  {
    "id": "OLT",
    "name": "San Diego, CA",
    "city": "San Diego",
    "state": "CA",
    "lat": 32.755266,
    "lon": -117.200073
  },
  {
    "id": "OLW",
    "name": "Olympia-Lacey, WA",
    "city": "Lacey",
    "state": "WA",
    "lat": 46.991273,
    "lon": -122.794059
  },
  {
    "id": "OMA",
    "name": "Omaha, NE",
    "city": "Omaha",
    "state": "NE",
    "lat": 41.249697,
    "lon": -95.927201
  },
  {
    "id": "ONA",
    "name": "Ontario, CA",
    "city": "Ontario",
    "state": "CA",
    "lat": 34.061672,
    "lon": -117.649569
  },
  {
    "id": "ORB",
    "name": "Old Orchard Beach, ME",
    "city": "Old Orchard Beach",
    "state": "ME",
    "lat": 43.514326,
    "lon": -70.376225
  },
  {
    "id": "ORC",
    "name": "Oregon City, OR",
    "city": "Oregon City",
    "state": "OR",
    "lat": 45.366146,
    "lon": -122.595925
  },
  {
    "id": "ORL",
    "name": "Orlando, FL",
    "city": "Orlando",
    "state": "FL",
    "lat": 28.525926,
    "lon": -81.381516
  },
  {
    "id": "OSB",
    "name": "Old Saybrook, CT",
    "city": "Old Saybrook",
    "state": "CT",
    "lat": 41.30039,
    "lon": -72.376818
  },
  {
    "id": "OSC",
    "name": "Osceola, IA",
    "city": "Osceola",
    "state": "IA",
    "lat": 41.037116,
    "lon": -93.764894
  },
  {
    "id": "OSD",
    "name": "Oceanside, CA",
    "city": "Oceanside",
    "state": "CA",
    "lat": 33.192515,
    "lon": -117.37943
  },
  {
    "id": "OTM",
    "name": "Ottumwa, IA",
    "city": "Ottumwa",
    "state": "IA",
    "lat": 41.018815,
    "lon": -92.414929
  },
  {
    "id": "OXN",
    "name": "Oxnard, CA",
    "city": "Oxnard",
    "state": "CA",
    "lat": 34.199241,
    "lon": -119.175978
  },
  {
    "id": "PAG",
    "name": "Pascagoula, MS",
    "city": "Pascagoula",
    "state": "MS",
    "lat": 30.367846,
    "lon": -88.559546
  },
  {
    "id": "PAK",
    "name": "Palatka, FL",
    "city": "Palatka",
    "state": "FL",
    "lat": 29.649734,
    "lon": -81.640471
  },
  {
    "id": "PAO",
    "name": "Paoli, PA",
    "city": "Paoli",
    "state": "PA",
    "lat": 40.042754,
    "lon": -75.48376
  },
  {
    "id": "PAR",
    "name": "Parkesburg, PA",
    "city": "Parkesburg",
    "state": "PA",
    "lat": 39.95918,
    "lon": -75.922123
  },
  {
    "id": "PBF",
    "name": "Poplar Bluff, MO",
    "city": "Poplar Bluff",
    "state": "MO",
    "lat": 36.753995,
    "lon": -90.393341
  },
  {
    "id": "PCT",
    "name": "Princeton, IL",
    "city": "Princeton",
    "state": "IL",
    "lat": 41.385191,
    "lon": -89.466815
  },
  {
    "id": "PDX",
    "name": "Portland, OR",
    "city": "Portland",
    "state": "OR",
    "lat": 45.528724,
    "lon": -122.676806
  },
  {
    "id": "PGH",
    "name": "Pittsburgh, PA",
    "city": "Pittsburgh",
    "state": "PA",
    "lat": 40.444738,
    "lon": -79.992307
  },
  {
    "id": "PHL",
    "name": "Philadelphia, PA",
    "city": "Philadelphia",
    "state": "PA",
    "lat": 39.955615,
    "lon": -75.181041
  },
  {
    "id": "PHN",
    "name": "North Philadelphia, PA",
    "city": "Philadelphia",
    "state": "PA",
    "lat": 39.99678,
    "lon": -75.155114
  },
  {
    "id": "PIC",
    "name": "Picayune, MS",
    "city": "Picayune",
    "state": "MS",
    "lat": 30.524606,
    "lon": -89.68026
  },
  {
    "id": "PIH",
    "name": "Pinehurst, NC",
    "city": "Pinehurst",
    "state": "NC",
    "lat": 35.188281,
    "lon": -79.469659
  },
  {
    "id": "PIT",
    "name": "Pittsfield, MA",
    "city": "Pittsfield",
    "state": "MA",
    "lat": 42.451558,
    "lon": -73.2538
  },
  {
    "id": "PJC",
    "name": "Princeton Junction, NJ",
    "city": "Princeton Junction",
    "state": "NJ",
    "lat": 40.31585,
    "lon": -74.623976
  },
  {
    "id": "PLB",
    "name": "Plattsburgh, NY",
    "city": "Plattsburgh",
    "state": "NY",
    "lat": 44.696728,
    "lon": -73.446284
  },
  {
    "id": "PLO",
    "name": "Plano, IL",
    "city": "Plano",
    "state": "IL",
    "lat": 41.662384,
    "lon": -88.538272
  },
  {
    "id": "PLS",
    "name": "Pleasanton, CA",
    "city": "Pleasanton",
    "state": "CA",
    "lat": 37.658152,
    "lon": -121.882639
  },
  {
    "id": "PNK",
    "name": "Pennsauken, NJ",
    "city": "Pennsauken",
    "state": "NJ",
    "lat": 39.978052,
    "lon": -75.062022
  },
  {
    "id": "PNT",
    "name": "Pontiac, MI",
    "city": "Pontiac",
    "state": "MI",
    "lat": 42.632771,
    "lon": -83.292325
  },
  {
    "id": "POG",
    "name": "Portage, WI",
    "city": "Portage",
    "state": "WI",
    "lat": 43.547079,
    "lon": -89.467627
  },
  {
    "id": "POH",
    "name": "Port Henry, NY",
    "city": "Port Henry",
    "state": "NY",
    "lat": 44.042297,
    "lon": -73.458753
  },
  {
    "id": "PON",
    "name": "Pontiac, IL",
    "city": "Pontiac",
    "state": "IL",
    "lat": 40.878687,
    "lon": -88.637198
  },
  {
    "id": "POR",
    "name": "Portland, ME",
    "city": "Portland",
    "state": "ME",
    "lat": 43.654097,
    "lon": -70.291258
  },
  {
    "id": "POS",
    "name": "Pomona, CA",
    "city": "Pomona",
    "state": "CA",
    "lat": 34.059224,
    "lon": -117.750621
  },
  {
    "id": "POU",
    "name": "Poughkeepsie, NY",
    "city": "Poughkeepsie",
    "state": "NY",
    "lat": 41.707056,
    "lon": -73.93749
  },
  {
    "id": "PRB",
    "name": "Paso Robles, CA",
    "city": "Paso Robles",
    "state": "CA",
    "lat": 35.622683,
    "lon": -120.68786
  },
  {
    "id": "PRC",
    "name": "Prince, WV",
    "city": "Prince",
    "state": "WV",
    "lat": 37.856594,
    "lon": -81.060694
  },
  {
    "id": "PRK",
    "name": "Port Kent, NY",
    "city": "Port Kent",
    "state": "NY",
    "lat": 44.524079,
    "lon": -73.403536
  },
  {
    "id": "PRO",
    "name": "Provo, UT",
    "city": "Provo",
    "state": "UT",
    "lat": 40.225957,
    "lon": -111.664001
  },
  {
    "id": "PSC",
    "name": "Pasco, WA",
    "city": "Pasco",
    "state": "WA",
    "lat": 46.237012,
    "lon": -119.087729
  },
  {
    "id": "PSN",
    "name": "Palm Springs, CA",
    "city": "Palm Springs",
    "state": "CA",
    "lat": 33.897491,
    "lon": -116.547913
  },
  {
    "id": "PTB",
    "name": "Petersburg, VA",
    "city": "Petersburg",
    "state": "VA",
    "lat": 37.241627,
    "lon": -77.428794
  },
  {
    "id": "PTH",
    "name": "Port Huron, MI",
    "city": "Port Huron",
    "state": "MI",
    "lat": 42.960419,
    "lon": -82.443805
  },
  {
    "id": "PUR",
    "name": "Purcell, OK",
    "city": "Purcell",
    "state": "OK",
    "lat": 35.012033,
    "lon": -97.357416
  },
  {
    "id": "PVD",
    "name": "Providence, RI",
    "city": "Providence",
    "state": "RI",
    "lat": 41.82949,
    "lon": -71.413478
  },
  {
    "id": "PVL",
    "name": "Pauls Valley, OK",
    "city": "Pauls Valley",
    "state": "OK",
    "lat": 34.741735,
    "lon": -97.21846
  },
  {
    "id": "QAN",
    "name": "Quantico, VA",
    "city": "Quantico",
    "state": "VA",
    "lat": 38.521882,
    "lon": -77.293027
  },
  {
    "id": "QCY",
    "name": "Quincy, IL",
    "city": "Quincy",
    "state": "IL",
    "lat": 39.957063,
    "lon": -91.368525
  },
  {
    "id": "RAT",
    "name": "Raton, NM",
    "city": "Raton",
    "state": "NM",
    "lat": 36.901072,
    "lon": -104.437886
  },
  {
    "id": "RDD",
    "name": "Redding, CA",
    "city": "Redding",
    "state": "CA",
    "lat": 40.583595,
    "lon": -122.39337
  },
  {
    "id": "RDW",
    "name": "Red Wing, MN",
    "city": "Red Wing",
    "state": "MN",
    "lat": 44.566214,
    "lon": -92.537066
  },
  {
    "id": "REN",
    "name": "Rensselaer, IN",
    "city": "Rensselaer",
    "state": "IN",
    "lat": 40.943281,
    "lon": -87.155121
  },
  {
    "id": "RGH",
    "name": "Raleigh, NC",
    "city": "Raleigh",
    "state": "NC",
    "lat": 35.777209,
    "lon": -78.647784
  },
  {
    "id": "RHI",
    "name": "Rhinecliff, NY",
    "city": "Rhinecliff",
    "state": "NY",
    "lat": 41.921346,
    "lon": -73.951278
  },
  {
    "id": "RIC",
    "name": "Richmond, CA",
    "city": "Richmond",
    "state": "CA",
    "lat": 37.936752,
    "lon": -122.35413
  },
  {
    "id": "RIV",
    "name": "Riverside, CA",
    "city": "Riverside",
    "state": "CA",
    "lat": 33.97567,
    "lon": -117.369988
  },
  {
    "id": "RKH",
    "name": "Rockingham, NC",
    "city": "Rockingham",
    "state": "NC",
    "lat": 34.968558,
    "lon": -79.606071
  },
  {
    "id": "RKV",
    "name": "Rockville, MD",
    "city": "Rockville",
    "state": "MD",
    "lat": 39.084547,
    "lon": -77.145995
  },
  {
    "id": "RLN",
    "name": "Rocklin, CA",
    "city": "Rocklin",
    "state": "CA",
    "lat": 38.791006,
    "lon": -121.237299
  },
  {
    "id": "RMT",
    "name": "Rocky Mount, NC",
    "city": "Rocky Mount",
    "state": "NC",
    "lat": 35.938001,
    "lon": -77.797855
  },
  {
    "id": "RNK",
    "name": "Roanoke, VA",
    "city": "Roanoke",
    "state": "VA",
    "lat": 37.273185,
    "lon": -79.941795
  },
  {
    "id": "RNO",
    "name": "Reno, NV",
    "city": "Reno",
    "state": "NV",
    "lat": 39.528521,
    "lon": -119.812123
  },
  {
    "id": "ROC",
    "name": "Rochester, NY",
    "city": "Rochester",
    "state": "NY",
    "lat": 43.163411,
    "lon": -77.608057
  },
  {
    "id": "ROM",
    "name": "Rome, NY",
    "city": "Rome",
    "state": "NY",
    "lat": 43.199425,
    "lon": -75.44996
  },
  {
    "id": "ROY",
    "name": "Royal Oak, MI",
    "city": "Royal Oak",
    "state": "MI",
    "lat": 42.488439,
    "lon": -83.14701
  },
  {
    "id": "RPH",
    "name": "Randolph, VT",
    "city": "Randolph",
    "state": "VT",
    "lat": 43.922398,
    "lon": -72.665459
  },
  {
    "id": "RSP",
    "name": "Rouses Point, NY",
    "city": "Rouses Point",
    "state": "NY",
    "lat": 44.99487,
    "lon": -73.371093
  },
  {
    "id": "RSV",
    "name": "Roseville, CA",
    "city": "Roseville",
    "state": "CA",
    "lat": 38.750016,
    "lon": -121.286286
  },
  {
    "id": "RTE",
    "name": "Route 128, MA",
    "city": "Westwood",
    "state": "MA",
    "lat": 42.210242,
    "lon": -71.147894
  },
  {
    "id": "RTL",
    "name": "Rantoul, IL",
    "city": "Rantoul",
    "state": "IL",
    "lat": 40.310905,
    "lon": -88.159126
  },
  {
    "id": "RUD",
    "name": "Rutland, VT",
    "city": "Rutland",
    "state": "VT",
    "lat": 43.605756,
    "lon": -72.981538
  },
  {
    "id": "RUG",
    "name": "Rugby, ND",
    "city": "Rugby",
    "state": "ND",
    "lat": 48.369846,
    "lon": -99.997556
  },
  {
    "id": "RVM",
    "name": "Richmond, VA",
    "city": "Richmond",
    "state": "VA",
    "lat": 37.534209,
    "lon": -77.429512
  },
  {
    "id": "RVR",
    "name": "Richmond, VA",
    "city": "Richmond",
    "state": "VA",
    "lat": 37.617693,
    "lon": -77.496943
  },
  {
    "id": "SAA",
    "name": "Sacramento Airport, CA",
    "city": "Sacramento",
    "state": "CA",
    "lat": 38.692583,
    "lon": -121.588691
  },
  {
    "id": "SAB",
    "name": "St. Albans, VT",
    "city": "St Albans",
    "state": "VT",
    "lat": 44.81236,
    "lon": -73.086191
  },
  {
    "id": "SAC",
    "name": "Sacramento, CA",
    "city": "Sacramento",
    "state": "CA",
    "lat": 38.584004,
    "lon": -121.500704
  },
  {
    "id": "SAL",
    "name": "Salisbury, NC",
    "city": "Salisbury",
    "state": "NC",
    "lat": 35.667496,
    "lon": -80.466323
  },
  {
    "id": "SAN",
    "name": "San Diego, CA",
    "city": "San Diego",
    "state": "CA",
    "lat": 32.716169,
    "lon": -117.169576
  },
  {
    "id": "SAO",
    "name": "Saco, ME",
    "city": "Saco",
    "state": "ME",
    "lat": 43.496191,
    "lon": -70.449139
  },
  {
    "id": "SAR",
    "name": "Saratoga Springs, NY",
    "city": "Saratoga Springs",
    "state": "NY",
    "lat": 43.08281,
    "lon": -73.810027
  },
  {
    "id": "SAS",
    "name": "San Antonio, TX",
    "city": "San Antonio",
    "state": "TX",
    "lat": 29.41935,
    "lon": -98.478143
  },
  {
    "id": "SAV",
    "name": "Savannah, GA",
    "city": "Savannah",
    "state": "GA",
    "lat": 32.083412,
    "lon": -81.148264
  },
  {
    "id": "SBA",
    "name": "Santa Barbara, CA",
    "city": "Santa Barbara",
    "state": "CA",
    "lat": 34.413718,
    "lon": -119.692785
  },
  {
    "id": "SBG",
    "name": "Sebring, FL",
    "city": "Sebring",
    "state": "FL",
    "lat": 27.496632,
    "lon": -81.434202
  },
  {
    "id": "SBY",
    "name": "Shelby, MT",
    "city": "Shelby",
    "state": "MT",
    "lat": 48.506748,
    "lon": -111.856649
  },
  {
    "id": "SCA",
    "name": "St. Catharines, ON",
    "city": "St. Catharines",
    "state": "ON",
    "lat": 43.147829,
    "lon": -79.256017
  },
  {
    "id": "SCC",
    "name": "Santa Clara, CA",
    "city": "Santa Clara",
    "state": "CA",
    "lat": 37.353219,
    "lon": -121.936576
  },
  {
    "id": "SCD",
    "name": "St. Cloud, MN",
    "city": "St. Cloud",
    "state": "MN",
    "lat": 45.567748,
    "lon": -94.149093
  },
  {
    "id": "SCH",
    "name": "Schriever, LA",
    "city": "Schriever",
    "state": "LA",
    "lat": 29.746678,
    "lon": -90.815246
  },
  {
    "id": "SDL",
    "name": "Slidell, LA",
    "city": "Slidell",
    "state": "LA",
    "lat": 30.278372,
    "lon": -89.782565
  },
  {
    "id": "SDY",
    "name": "Schenectady, NY",
    "city": "Schenectady",
    "state": "NY",
    "lat": 42.814724,
    "lon": -73.942892
  },
  {
    "id": "SEA",
    "name": "Seattle, WA",
    "city": "Seattle",
    "state": "WA",
    "lat": 47.598445,
    "lon": -122.330161
  },
  {
    "id": "SED",
    "name": "Sedalia, MO",
    "city": "Sedalia",
    "state": "MO",
    "lat": 38.711604,
    "lon": -93.228706
  },
  {
    "id": "SFA",
    "name": "Sanford, FL",
    "city": "Sanford",
    "state": "FL",
    "lat": 28.808544,
    "lon": -81.291274
  },
  {
    "id": "SIM",
    "name": "Simi Valley, CA",
    "city": "Simi Valley",
    "state": "CA",
    "lat": 34.270204,
    "lon": -118.695163
  },
  {
    "id": "SJC",
    "name": "San Jose, CA",
    "city": "San Jose",
    "state": "CA",
    "lat": 37.329933,
    "lon": -121.902388
  },
  {
    "id": "SJM",
    "name": "St. Joseph-Benton Harbor, MI",
    "city": "St. Joseph",
    "state": "MI",
    "lat": 42.10908,
    "lon": -86.484484
  },
  {
    "id": "SKN",
    "name": "Stockton, CA",
    "city": "Stockton",
    "state": "CA",
    "lat": 37.945468,
    "lon": -121.285632
  },
  {
    "id": "SKT",
    "name": "Stockton, CA",
    "city": "Stockton",
    "state": "CA",
    "lat": 37.957038,
    "lon": -121.279
  },
  {
    "id": "SKY",
    "name": "Sandusky, OH",
    "city": "Sandusky",
    "state": "OH",
    "lat": 41.440671,
    "lon": -82.717866
  },
  {
    "id": "SLC",
    "name": "Salt Lake City, UT",
    "city": "Salt Lake City",
    "state": "UT",
    "lat": 40.761661,
    "lon": -111.908349
  },
  {
    "id": "SLM",
    "name": "Salem, OR",
    "city": "Salem",
    "state": "OR",
    "lat": 44.932331,
    "lon": -123.028331
  },
  {
    "id": "SLO",
    "name": "San Luis Obispo, CA",
    "city": "San Luis Obispo",
    "state": "CA",
    "lat": 35.276434,
    "lon": -120.654701
  },
  {
    "id": "SLQ",
    "name": "St-Lambert, QC",
    "city": "St-Lambert",
    "state": "QC",
    "lat": 45.498896,
    "lon": -73.507287
  },
  {
    "id": "SMC",
    "name": "San Marcos, TX",
    "city": "San Marcos",
    "state": "TX",
    "lat": 29.876571,
    "lon": -97.941049
  },
  {
    "id": "SMT",
    "name": "Summit, IL",
    "city": "Summit",
    "state": "IL",
    "lat": 41.794912,
    "lon": -87.809742
  },
  {
    "id": "SNA",
    "name": "Santa Ana, CA",
    "city": "Santa Ana",
    "state": "CA",
    "lat": 33.751629,
    "lon": -117.856607
  },
  {
    "id": "SNB",
    "name": "San Bernardino, CA",
    "city": "San Bernardino",
    "state": "CA",
    "lat": 34.104112,
    "lon": -117.310659
  },
  {
    "id": "SNC",
    "name": "San Juan Capistrano, CA",
    "city": "San Juan Capistrano",
    "state": "CA",
    "lat": 33.501318,
    "lon": -117.663813
  },
  {
    "id": "SND",
    "name": "Sanderson, TX",
    "city": "Sanderson",
    "state": "TX",
    "lat": 30.139951,
    "lon": -102.398746
  },
  {
    "id": "SNP",
    "name": "San Clemente Pier, CA",
    "city": "San Clemente",
    "state": "CA",
    "lat": 33.419645,
    "lon": -117.619733
  },
  {
    "id": "SNS",
    "name": "Salinas, CA",
    "city": "Salinas",
    "state": "CA",
    "lat": 36.679145,
    "lon": -121.656745
  },
  {
    "id": "SOB",
    "name": "South Bend, IN",
    "city": "South Bend",
    "state": "IN",
    "lat": 41.67836,
    "lon": -86.287345
  },
  {
    "id": "SOL",
    "name": "Solana Beach, CA",
    "city": "Solana Beach",
    "state": "CA",
    "lat": 32.992937,
    "lon": -117.271135
  },
  {
    "id": "SOP",
    "name": "Southern Pines, NC",
    "city": "Southern Pines",
    "state": "NC",
    "lat": 35.175069,
    "lon": -79.390303
  },
  {
    "id": "SPB",
    "name": "Spartanburg, SC",
    "city": "Spartanburg",
    "state": "SC",
    "lat": 34.953736,
    "lon": -81.936917
  },
  {
    "id": "SPG",
    "name": "Springfield, MA",
    "city": "Springfield",
    "state": "MA",
    "lat": 42.105987,
    "lon": -72.592905
  },
  {
    "id": "SPI",
    "name": "Springfield, IL",
    "city": "Springfield",
    "state": "IL",
    "lat": 39.802323,
    "lon": -89.651384
  },
  {
    "id": "SPK",
    "name": "Spokane, WA",
    "city": "Spokane",
    "state": "WA",
    "lat": 47.65672,
    "lon": -117.415455
  },
  {
    "id": "SPL",
    "name": "Staples, MN",
    "city": "Staples",
    "state": "MN",
    "lat": 46.354601,
    "lon": -94.795331
  },
  {
    "id": "SPM",
    "name": "South Shore-South Portsmouth, KY",
    "city": "South Shore",
    "state": "KY",
    "lat": 38.721281,
    "lon": -82.963751
  },
  {
    "id": "SPT",
    "name": "Sandpoint, ID",
    "city": "Sandpoint",
    "state": "ID",
    "lat": 48.276234,
    "lon": -116.545583
  },
  {
    "id": "SSM",
    "name": "Selma-Smithfield, NC",
    "city": "Selma",
    "state": "NC",
    "lat": 35.532786,
    "lon": -78.280099
  },
  {
    "id": "STA",
    "name": "Staunton, VA",
    "city": "Staunton",
    "state": "VA",
    "lat": 38.147639,
    "lon": -79.071776
  },
  {
    "id": "STL",
    "name": "St. Louis, MO",
    "city": "St. Louis",
    "state": "MO",
    "lat": 38.624195,
    "lon": -90.203973
  },
  {
    "id": "STM",
    "name": "Stamford, CT",
    "city": "Stamford",
    "state": "CT",
    "lat": 41.04713,
    "lon": -73.54216
  },
  {
    "id": "STN",
    "name": "Stanley, ND",
    "city": "Stanley",
    "state": "ND",
    "lat": 48.319813,
    "lon": -102.389379
  },
  {
    "id": "STS",
    "name": "New Haven, CT",
    "city": "New Haven",
    "state": "CT",
    "lat": 41.305253,
    "lon": -72.922086
  },
  {
    "id": "STW",
    "name": "Stanwood, WA",
    "city": "Stanwood",
    "state": "WA",
    "lat": 48.242638,
    "lon": -122.349935
  },
  {
    "id": "SUI",
    "name": "Suisun-Fairfield, CA",
    "city": "Suisun City",
    "state": "CA",
    "lat": 38.243401,
    "lon": -122.041099
  },
  {
    "id": "SVT",
    "name": "Sturtevant, WI",
    "city": "Sturtevant",
    "state": "WI",
    "lat": 42.718292,
    "lon": -87.9063
  },
  {
    "id": "SYR",
    "name": "Syracuse, NY",
    "city": "Syracuse",
    "state": "NY",
    "lat": 43.076548,
    "lon": -76.169244
  },
  {
    "id": "TAC",
    "name": "Tacoma, WA",
    "city": "Tacoma",
    "state": "WA",
    "lat": 47.239803,
    "lon": -122.428099
  },
  {
    "id": "TAY",
    "name": "Taylor, TX",
    "city": "Taylor",
    "state": "TX",
    "lat": 30.567667,
    "lon": -97.407763
  },
  {
    "id": "TCA",
    "name": "Toccoa, GA",
    "city": "Toccoa",
    "state": "GA",
    "lat": 34.578456,
    "lon": -83.331542
  },
  {
    "id": "TCL",
    "name": "Tuscaloosa, AL",
    "city": "Tuscaloosa",
    "state": "AL",
    "lat": 33.193165,
    "lon": -87.560228
  },
  {
    "id": "THN",
    "name": "Thurmond, WV",
    "city": "Thurmond",
    "state": "WV",
    "lat": 37.956986,
    "lon": -81.078754
  },
  {
    "id": "TOH",
    "name": "Tomah, WI",
    "city": "Tomah",
    "state": "WI",
    "lat": 43.986007,
    "lon": -90.505331
  },
  {
    "id": "TOL",
    "name": "Toledo, OH",
    "city": "Toledo",
    "state": "OH",
    "lat": 41.638345,
    "lon": -83.541721
  },
  {
    "id": "TOP",
    "name": "Topeka, KS",
    "city": "Topeka",
    "state": "KS",
    "lat": 39.051415,
    "lon": -95.664916
  },
  {
    "id": "TPA",
    "name": "Tampa, FL",
    "city": "Tampa",
    "state": "FL",
    "lat": 27.952492,
    "lon": -82.450777
  },
  {
    "id": "TPL",
    "name": "Temple, TX",
    "city": "Temple",
    "state": "TX",
    "lat": 31.095883,
    "lon": -97.345792
  },
  {
    "id": "TRC",
    "name": "Tracy, CA",
    "city": "Tracy",
    "state": "CA",
    "lat": 37.696211,
    "lon": -121.43397
  },
  {
    "id": "TRE",
    "name": "Trenton, NJ",
    "city": "Trenton",
    "state": "NJ",
    "lat": 40.219011,
    "lon": -74.75444
  },
  {
    "id": "TRI",
    "name": "Trinidad, CO",
    "city": "Trinidad",
    "state": "CO",
    "lat": 37.172688,
    "lon": -104.507981
  },
  {
    "id": "TRK",
    "name": "Turlock-Denair, CA",
    "city": "Denair",
    "state": "CA",
    "lat": 37.527229,
    "lon": -120.798009
  },
  {
    "id": "TRM",
    "name": "Troy, MI",
    "city": "Troy",
    "state": "MI",
    "lat": 42.542555,
    "lon": -83.191026
  },
  {
    "id": "TRU",
    "name": "Truckee, CA",
    "city": "Truckee",
    "state": "CA",
    "lat": 39.327616,
    "lon": -120.185387
  },
  {
    "id": "TUK",
    "name": "Tukwila, WA",
    "city": "Tukwila",
    "state": "WA",
    "lat": 47.461081,
    "lon": -122.240254
  },
  {
    "id": "TUS",
    "name": "Tucson, AZ",
    "city": "Tucson",
    "state": "AZ",
    "lat": 32.222977,
    "lon": -110.96677
  },
  {
    "id": "TWO",
    "name": "Toronto, ON",
    "city": "Toronto",
    "state": "ON",
    "lat": 43.645427,
    "lon": -79.380762
  },
  {
    "id": "TXA",
    "name": "Texarkana, AR",
    "city": "Texarkana",
    "state": "AR",
    "lat": 33.420067,
    "lon": -94.043082
  },
  {
    "id": "TYR",
    "name": "Tyrone, PA",
    "city": "Tyrone",
    "state": "PA",
    "lat": 40.667705,
    "lon": -78.24047
  },
  {
    "id": "UCA",
    "name": "Utica, NY",
    "city": "Utica",
    "state": "NY",
    "lat": 43.103892,
    "lon": -75.223434
  },
  {
    "id": "VAC",
    "name": "Vancouver, BC Canada",
    "city": "Vancouver",
    "state": "BC",
    "lat": 49.273757,
    "lon": -123.098336
  },
  {
    "id": "VAN",
    "name": "Vancouver, WA USA",
    "city": "Vancouver",
    "state": "WA",
    "lat": 45.628901,
    "lon": -122.686544
  },
  {
    "id": "VAS",
    "name": "Livermore, CA",
    "city": "Livermore",
    "state": "CA",
    "lat": 37.696986,
    "lon": -121.718346
  },
  {
    "id": "VEC",
    "name": "Ventura, CA",
    "city": "Ventura",
    "state": "CA",
    "lat": 34.276929,
    "lon": -119.299918
  },
  {
    "id": "VNC",
    "name": "Van Nuys, CA",
    "city": "Van Nuys",
    "state": "CA",
    "lat": 34.211294,
    "lon": -118.448206
  },
  {
    "id": "VRN",
    "name": "Ferrisburgh-Vergennes, VT",
    "city": "Ferrisburgh",
    "state": "VT",
    "lat": 44.180921,
    "lon": -73.248824
  },
  {
    "id": "VRV",
    "name": "Victorville, CA",
    "city": "Victorville",
    "state": "CA",
    "lat": 34.5372,
    "lon": -117.292956
  },
  {
    "id": "WAB",
    "name": "Waterbury-Stowe, VT",
    "city": "Waterbury",
    "state": "VT",
    "lat": 44.335011,
    "lon": -72.751806
  },
  {
    "id": "WAC",
    "name": "Wasco, CA",
    "city": "Wasco",
    "state": "CA",
    "lat": 35.594092,
    "lon": -119.332309
  },
  {
    "id": "WAH",
    "name": "Washington, MO",
    "city": "Washington",
    "state": "MO",
    "lat": 38.561466,
    "lon": -91.012717
  },
  {
    "id": "WAR",
    "name": "Warrensburg, MO",
    "city": "Warrensburg",
    "state": "MO",
    "lat": 38.76275,
    "lon": -93.7409
  },
  {
    "id": "WAS",
    "name": "Washington, DC",
    "city": "Washington",
    "state": "DC",
    "lat": 38.896993,
    "lon": -77.006422
  },
  {
    "id": "WBG",
    "name": "Williamsburg, VA",
    "city": "Williamsburg",
    "state": "VA",
    "lat": 37.276414,
    "lon": -76.708564
  },
  {
    "id": "WDB",
    "name": "Woodbridge, VA",
    "city": "Woodbridge",
    "state": "VA",
    "lat": 38.658915,
    "lon": -77.247852
  },
  {
    "id": "WDL",
    "name": "Wisconsin Dells, WI",
    "city": "Wisconsin Dells",
    "state": "WI",
    "lat": 43.626509,
    "lon": -89.777451
  },
  {
    "id": "WEM",
    "name": "Wells, ME",
    "city": "Wells",
    "state": "ME",
    "lat": 43.320836,
    "lon": -70.612192
  },
  {
    "id": "WEN",
    "name": "Wenatchee, WA",
    "city": "Wenatchee",
    "state": "WA",
    "lat": 47.421556,
    "lon": -120.306552
  },
  {
    "id": "WFD",
    "name": "Wallingford, CT",
    "city": "Wallingford",
    "state": "CT",
    "lat": 41.456969,
    "lon": -72.825221
  },
  {
    "id": "WFH",
    "name": "Whitefish, MT",
    "city": "Whitefish",
    "state": "MT",
    "lat": 48.413474,
    "lon": -114.335575
  },
  {
    "id": "WGL",
    "name": "West Glacier, MT",
    "city": "West Glacier",
    "state": "MT",
    "lat": 48.496218,
    "lon": -113.979164
  },
  {
    "id": "WHL",
    "name": "Whitehall, NY",
    "city": "Whitehall",
    "state": "NY",
    "lat": 43.554694,
    "lon": -73.403207
  },
  {
    "id": "WIH",
    "name": "Wishram, WA",
    "city": "Wishram",
    "state": "WA",
    "lat": 45.657669,
    "lon": -120.966142
  },
  {
    "id": "WIL",
    "name": "Wilmington, DE",
    "city": "Wilmington",
    "state": "DE",
    "lat": 39.737263,
    "lon": -75.551095
  },
  {
    "id": "WIN",
    "name": "Winona, MN",
    "city": "Winona",
    "state": "MN",
    "lat": 44.044404,
    "lon": -91.640073
  },
  {
    "id": "WIP",
    "name": "Fraser-Winter Park, CO",
    "city": "Fraser",
    "state": "CO",
    "lat": 39.947566,
    "lon": -105.817388
  },
  {
    "id": "WLN",
    "name": "Wilson, NC",
    "city": "Wilson",
    "state": "NC",
    "lat": 35.723135,
    "lon": -77.908029
  },
  {
    "id": "WLO",
    "name": "Winslow, AZ",
    "city": "Winslow",
    "state": "AZ",
    "lat": 35.021666,
    "lon": -110.694981
  },
  {
    "id": "WLY",
    "name": "Westerly, RI",
    "city": "Westerly",
    "state": "RI",
    "lat": 41.381081,
    "lon": -71.82978
  },
  {
    "id": "WMD",
    "name": "Williams, CA",
    "city": "Williams",
    "state": "CA",
    "lat": 39.157083,
    "lon": -122.146998
  },
  {
    "id": "WND",
    "name": "Windsor, CT",
    "city": "Windsor",
    "state": "CT",
    "lat": 41.852013,
    "lon": -72.642253
  },
  {
    "id": "WNL",
    "name": "Windsor Locks, CT",
    "city": "Windsor Locks",
    "state": "CT",
    "lat": 41.913956,
    "lon": -72.626101
  },
  {
    "id": "WNM",
    "name": "Windsor-Mt. Ascutney, VT",
    "city": "Windsor",
    "state": "VT",
    "lat": 43.479908,
    "lon": -72.384985
  },
  {
    "id": "WNN",
    "name": "Winnemucca, NV",
    "city": "Winnemucca",
    "state": "NV",
    "lat": 40.969044,
    "lon": -117.73221
  },
  {
    "id": "WNR",
    "name": "Walnut Ridge, AR",
    "city": "Walnut Ridge",
    "state": "AR",
    "lat": 36.06766,
    "lon": -90.956766
  },
  {
    "id": "WOB",
    "name": "Woburn, MA",
    "city": "Woburn",
    "state": "MA",
    "lat": 42.517358,
    "lon": -71.143823
  },
  {
    "id": "WOR",
    "name": "Worcester, MA",
    "city": "Worcester",
    "state": "MA",
    "lat": 42.261478,
    "lon": -71.794812
  },
  {
    "id": "WPB",
    "name": "West Palm Beach, FL",
    "city": "West Palm Beach",
    "state": "FL",
    "lat": 26.712554,
    "lon": -80.062184
  },
  {
    "id": "WPK",
    "name": "Winter Park, FL",
    "city": "Winter Park",
    "state": "FL",
    "lat": 28.597099,
    "lon": -81.351993
  },
  {
    "id": "WPR",
    "name": "Winter Park, CO",
    "city": "Winter Park",
    "state": "CO",
    "lat": 39.887584,
    "lon": -105.763245
  },
  {
    "id": "WPT",
    "name": "Wolf Point, MT",
    "city": "Wolf Point",
    "state": "MT",
    "lat": 48.091672,
    "lon": -105.642736
  },
  {
    "id": "WRJ",
    "name": "White River Junction, VT",
    "city": "White River Junction",
    "state": "VT",
    "lat": 43.647785,
    "lon": -72.317272
  },
  {
    "id": "WSB",
    "name": "Westbrook, CT",
    "city": "Westbrook",
    "state": "CT",
    "lat": 41.288787,
    "lon": -72.448
  },
  {
    "id": "WSP",
    "name": "Westport, NY",
    "city": "Westport",
    "state": "NY",
    "lat": 44.187288,
    "lon": -73.451773
  },
  {
    "id": "WSS",
    "name": "White Sulphur Springs, WV",
    "city": "White Sulphur Springs",
    "state": "WV",
    "lat": 37.786443,
    "lon": -80.304004
  },
  {
    "id": "WTH",
    "name": "Winter Haven, FL",
    "city": "Winter Haven",
    "state": "FL",
    "lat": 28.002146,
    "lon": -81.734878
  },
  {
    "id": "WTI",
    "name": "Waterloo, IN",
    "city": "Waterloo",
    "state": "IN",
    "lat": 41.431816,
    "lon": -85.024298
  },
  {
    "id": "WTN",
    "name": "Williston, ND",
    "city": "Williston",
    "state": "ND",
    "lat": 48.143,
    "lon": -103.620926
  },
  {
    "id": "YAZ",
    "name": "Yazoo City, MS",
    "city": "Yazoo City",
    "state": "MS",
    "lat": 32.848477,
    "lon": -90.41523
  },
  {
    "id": "YEM",
    "name": "Yemassee, SC",
    "city": "Yemassee",
    "state": "SC",
    "lat": 32.688286,
    "lon": -80.846901
  },
  {
    "id": "YNY",
    "name": "Yonkers, NY",
    "city": "Yonkers",
    "state": "NY",
    "lat": 40.935586,
    "lon": -73.902263
  },
  {
    "id": "YUM",
    "name": "Yuma, AZ",
    "city": "Yuma",
    "state": "AZ",
    "lat": 32.723139,
    "lon": -114.615571
  }
];

export const sourceNotes = {
  generatedAt: "2026-06-16T17:53:22.552Z",
  citySource: "https://raw.githubusercontent.com/plotly/datasets/master/us-cities-top-1k.csv",
  airportSource: "USDOT BTS / FAA NTAD Aviation Facilities FeatureServer, queried for selected major airport ARPT_ID values",
  stationSource: "USDOT BTS / Amtrak NTAD Amtrak Stations FeatureServer, StnType = TRAIN",
  model: "Offline research-weighted isochrone model: great-circle coordinates, road/air/rail route factors, airport terminal/access overhead, Amtrak station access, and fastest-mode selection. It is not a live timetable or turn-by-turn routing engine.",
} as const;
