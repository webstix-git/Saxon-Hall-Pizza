export type Pizza = {
  name: string;
  desc: string;
  p12: number;
  p16: number;
  tag?: string;
  img?: string;
};

export const PIZZAS: Pizza[] = [
  { name: "Garlic Cheese Pizza w/ Sauce", desc: "", p12: 14, p16: 19.5 },
  { name: "Bacon Cheeseburger", desc: "Homemade Italian sauce, hamburger, bacon, onion, pickles, and tomato", p12: 17.5, p16: 25.5 },
  { name: "Meat Lover", desc: "Pepperoni, sausage, Canadian bacon, bacon, hamburger, and kielbasa", p12: 18.75, p16: 27.5 },
  { name: "Deluxe", desc: "Sausage, pepperoni, mushrooms, onions, green peppers, and black olives", p12: 17.25, p16: 24.75 },
  { name: "Saxon Supreme", desc: "Pepperoni, onion, peppers, tomato & pineapple", p12: 16.25, p16: 23.75 },
  { name: "BBQ Chicken", desc: "BBQ sauce base, chicken, bacon & onion", p12: 14.75, p16: 21.5 },
  { name: "Chicken Alfredo", desc: "Alfredo base, chicken, bacon, red pepper and mushroom", p12: 16.5, p16: 23.75 },
  { name: "The Everything", desc: "All 18 toppings!!!", p12: 32.75, p16: 43.5 },
  { name: "Veggie", desc: "Onion, peppers, mushrooms, black olives, green olives & tomatoes", p12: 16.5, p16: 24.25, tag: "Meatless" },
  { name: "Hawaiian", desc: "Canadian bacon, red pepper & pineapple", p12: 15, p16: 21.25 },
  { name: "German Sherman", desc: "Canadian bacon, kielbasa, onions, sauerkraut, cheese, & brown mustard drizzled on top", p12: 18.75, p16: 27.75 },
  { name: "Taco Pizza", desc: "Taco sauce, seasoned beef, black olives, tomatoes, lettuce, and nacho chips", p12: 18.5, p16: 27 },
  { name: "Seafood Pizza", desc: "Garlic butter, crab, shrimp, onion & red peppers", p12: 18.5, p16: 26.5 },
  { name: "Chicken Bacch Ranch", desc: "Ranch base, chicken, bacon, tomatoes, green peppers", p12: 17.25, p16: 24.5 },
  { name: "Mediterranean", desc: "Chicken, onion, tomatoes, bacon, black olives", p12: 17.25, p16: 24.5 },
];

export const TOPPINGS = [
  "Homemade Italian Sausage", "Pepperoni", "Hamburger", "Canadian Bacon", "Bacon", "Chicken", "Kielbasa", "Taco Meat",
  "Onions", "Red Peppers", "Green Peppers", "Green Olives", "Black Olives", "Mushrooms", "Pineapple", "Sauerkraut",
  "Tomatoes", "Pickles", "Jalapeños",
];

export type DrinkItem = { name: string; note?: string; featured?: boolean; img?: string };
export type DrinkGroup = { id: string; title: string; column: "left" | "right"; items: DrinkItem[] };

export const DRINK_GROUPS: DrinkGroup[] = [
  {
    id: "drinks-tap",
    title: "Tap",
    column: "left",
    items: ["Michelob Ultra", "Kona Big Wave", "Schell's Amber", "Surly Furious", "Pistacio Cream Ale"].map((name) => ({ name })),
  },
  {
    id: "drinks-lagers-bottles",
    title: "American Lagers Bottles",
    column: "left",
    items: [
      "Michelob Golden Light", "Michelob Ultra", "Busch Light", "Rolling Rock", "Stella Artois", "Honey Weiss",
      "Grain Belt Premium", "Grain Belt Nordeast", "Coors Lite", "Coor's Banquet", "Miller High Life", "Blue Moon",
      "Summit Pale Ale", "Sam Adams Boston Lager",
    ].map((name) => ({ name })),
  },
  {
    id: "drinks-lagers-cans",
    title: "American Lagers Cans",
    column: "left",
    items: [
      "Bud Light", "Budweiser", "Bud Select 55", "Busch Light", "Goose Island IPA", "Bud Light Chelada",
      "Export Light", "Keystone Light", "Miller Light", "Miller Extra Light", "Hamms", "Coors Light",
      "Old Milwaukee", "PBR",
      { name: "Pearl Street Seasonals", note: "Ask Server" },
    ].map((d) => (typeof d === "string" ? { name: d } : d)),
  },
  {
    id: "drinks-na-beer",
    title: "Non-Alcoholic Beer",
    column: "left",
    items: ["Bud Zero", "Michelob Ultra Zero", "Busch NA", "Coors Edge"].map((name) => ({ name })),
  },
  {
    id: "drinks-import",
    title: "Import Beer",
    column: "left",
    items: ["Corona", "Corona Light", "Modelo", "Heineken", "Guinness", "Pilsner Urquell"].map((name) => ({ name })),
  },
  {
    id: "drinks-cocktails",
    title: "Canned Cocktails",
    column: "right",
    items: [
      "Carbliss Black Cherry", "Carbliss Black Raspberry", "Carbliss Cranberry", "Carbliss Margarita",
      "Carbliss Pineapple", "Carbliss Blood Orange",
      { name: "Nutrl Variety", note: "Ask Server" },
    ].map((d) => (typeof d === "string" ? { name: d } : d)),
  },
  {
    id: "drinks-wine",
    title: "Wine",
    column: "right",
    items: ["Merlot", "Cabernet", "Pinot Grigio", "White Zinfandel", "Chardonnay", "Moscato", "Riesling"].map((name) => ({ name })),
  },
  {
    id: "drinks-specialties",
    title: "Specialties & Ciders",
    column: "right",
    items: [
      "Redd's Apple Ale", "Angry Orchard", "Mikes Hard Lemonade", "White Claw", "High Noon Graper", "Twisted Tea",
    ].map((name) => ({ name })),
  },
  {
    id: "drinks-soda",
    title: "Soda",
    column: "right",
    items: [
      "Pepsi", "Diet Pepsi", "Mountain Dew", "Diet Mountain Dew", "Diet A&W", "Dr. Pepper", "Coke", "Diet Coke",
      "7-Up", "Diet 7-Up", "Sprite", "Cream Soda", "Lemonade", "Spring Grove Variety", "1919 Root Beer On Tap",
      "Ginger Ale", "Iced Tea",
    ].map((name) => ({
      name,
      featured: name === "1919 Root Beer On Tap",
      img: name === "1919 Root Beer On Tap" ? "/assets/1919-root-beer.webp" : undefined,
    })),
  },
];

export const APPETIZERS: { name: string; price: number; note?: string }[] = [
  { name: "Top of the Rock Crab Rangoon's", price: 8 },
  { name: "Pickle Fries", price: 6 },
  { name: "Chicken Tender Strips", price: 6 },
  { name: "Jumbo Saxon Tots", price: 5, note: "Stuffed with cheddar, chives and bacon" },
  { name: "Broccoli Bites", price: 6 },
  { name: "Jalapeño Poppers", price: 6, note: "Stuffed with cream cheese" },
  { name: "Mini Tacos", price: 5 },
  { name: "Bread Sticks", price: 5 },
  { name: "Onion Rings", price: 6 },
  { name: "Pound of Wings", price: 11 },
  { name: "White Cheddar Curds", price: 8 },
  { name: "Fries", price: 5 },
];

export const SAUCES = [
  "Buffalo", "BBQ", "Roasted Garlic", "Blue Cheese", "Sweet Asian", "Ranch",
  "Honey Mustard", "Chipotle Mayo", "Jalapeño Ranch", "Chipotle Ranch",
];
