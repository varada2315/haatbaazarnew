// Curated stock image URLs from Unsplash (public, hotlinkable).
// Using specific photo IDs for reliability vs. the deprecated source.unsplash.com.
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  heroMarket: u("photo-1604335398480-1ea3b4a99e8e", 2000), // busy indian market
  storeInterior: u("photo-1578916171728-46686eac8d58", 1200), // store interior
  ruralStreet: u("photo-1532375810709-75b1da00537c", 2000), // rural india street
  familyShopping: u("photo-1573481078804-3849ea9ab32a", 1400), // family shopping
  supermarketAisle: u("photo-1542838132-92c53300491e", 1400), // supermarket aisle
  grocery: u("photo-1542838132-92c53300491e", 900),
  snacks: u("photo-1599490659213-e2b9527bd087", 900), // snacks
  beverages: u("photo-1625772299848-391b6a87d7b3", 900), // beverages
  kitchen: u("photo-1556909114-f6e7ad7d3136", 900), // kitchen
  offers: u("photo-1607082348824-0a96f2a4b9da", 900), // shopping bags
  marketplace: u("photo-1488459716781-31db52582fe9", 2000), // marketplace
  // products
  prodRice: u("photo-1586201375761-83865001e31c", 700),
  prodOil: u("photo-1474979266404-7eaacbcd87c5", 700),
  prodBiscuits: u("photo-1558961363-fa8fdf82db35", 700),
  prodChocolate: u("photo-1511381939415-e44015466834", 700),
  prodTea: u("photo-1576092768241-dec231879fc3", 700),
  prodJuice: u("photo-1622597467836-f3e6707e1191", 700),
  prodSoap: u("photo-1585999278207-e7c5a8b2c80b", 700),
  prodUtensil: u("photo-1583847268964-b28dc8f51f92", 700),
  prodSpices: u("photo-1596040033229-a9821ebd058d", 700),
  prodNoodles: u("photo-1612929633738-8fe44f7ec841", 700),
  prodWater: u("photo-1564419320461-6870880221ad", 700),
  prodSnackBox: u("photo-1621939514649-280e2ee25f60", 700),
};
