export type GalleryCat = "all" | "pizza" | "apps" | "drinks" | "hall";

export type GalleryItem = {
  cat: Exclude<GalleryCat, "all">;
  src: string;
  alt: string;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  { cat: "pizza", src: "/assets/taco-pizza.webp", alt: "Taco pizza with lettuce and crushed nacho chips" },
  { cat: "pizza", src: "/assets/seafood-pizza.webp", alt: "Seafood pizza with shrimp and crab" },
  { cat: "apps", src: "/assets/calzone.webp", alt: "Golden calzone with dipping sauces" },
  { cat: "apps", src: "/assets/saxon-tots.webp", alt: "Saxon Tots with sauerkraut and sauce" },
  { cat: "apps", src: "/assets/fried-cheese-curds.webp", alt: "Fried cheese curds in a checkered basket" },
  { cat: "pizza", src: "/assets/personal-pizza.webp", alt: "Personal pizza with soda and chips" },
  { cat: "pizza", src: "/assets/specialty-pizza-on-peel.webp", alt: "Chicken and jalapeño pizza on a peel" },
  { cat: "drinks", src: "/assets/drink-specialty-cup.webp", alt: "Garnished drink in a Saxon Hall cup" },
  { cat: "drinks", src: "/assets/drink-blue-cup.webp", alt: "Garnished drink in a blue Saxon Hall cup" },
  { cat: "drinks", src: "/assets/drink-garnished-skewer.webp", alt: "Garnished drink with cheese and olive skewer" },
  { cat: "pizza", src: "/assets/taco-pizza-salsa.webp", alt: "Taco pizza with two salsa cups" },
  { cat: "hall", src: "/assets/hall-upstairs.webp", alt: "Upstairs hall with picnic tables, stone walls, and timber beams" },
  { cat: "hall", src: "/assets/bar-area.webp", alt: "Saxon Hall bar with stools, liquor shelves, and stone wall" },
  { cat: "hall", src: "/assets/hall-entry.webp", alt: "Hall seating area with pull tabs and dartboard" },
  { cat: "hall", src: "/assets/exterior-front.webp", alt: "Saxon Hall Pizza & Pub exterior with patio seating" },
  { cat: "hall", src: "/assets/bar-service.webp", alt: "Behind the bar with taps, ice well, and dining area beyond" },
  { cat: "hall", src: "/assets/exterior-sign.webp", alt: "Saxon Hall Pizza & Pub exterior with hanging sign" },
  { cat: "hall", src: "/assets/bar-corner.webp", alt: "Bar corner with high-top tables and stools under timber beams" },
  { cat: "drinks", src: "/assets/drinks-taps.webp", alt: "Beer taps and Saxon Hall growler on the bar" },
  { cat: "drinks", src: "/assets/drinks-growler.webp", alt: "Saxon Hall branded growler on the bar" },
  { cat: "drinks", src: "/assets/drinks-pink-cup.webp", alt: "Pink specialty drink in a Saxon Hall cup" },
  { cat: "drinks", src: "/assets/drink-bloody-mary.webp", alt: "Bloody Mary with celery and a loaded garnish skewer" },
  { cat: "drinks", src: "/assets/drink-spring-grove-sodas.webp", alt: "Spring Grove sodas, mason jars, and a pizza box" },
  { cat: "drinks", src: "/assets/drink-to-go-carrier.webp", alt: "To-go drink carrier with cocktails and mini vodka bottles" },
  { cat: "drinks", src: "/assets/drink-orange-cup-pineapple.webp", alt: "Drink in an orange Saxon Hall cup with pineapple garnish" },
  { cat: "drinks", src: "/assets/drink-chocolate-martini.webp", alt: "Chocolate martini with cherries in a martini glass" },
  { cat: "pizza", src: "/assets/pizza-party-cut.webp", alt: "Party-cut pizza with sausage, olives, and peppers" },
  { cat: "hall", src: "/assets/entertainment-darts.webp", alt: "Electronic dartboards along the stone wall" },
];
