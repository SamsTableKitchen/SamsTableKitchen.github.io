// Recipe list for the Recipes page search. Add one object per new recipe.
// category becomes a filter chip automatically. Optional "img" shows a photo on the card.
// Optional: kitchenTest, liked, min (total minutes), by, blurb, published (YYYY-MM-DD).
const RECIPES=[
 {
  "url": "posts/recipes/smoked-rack-of-pork.html",
  "title": "Smoked Rack of Pork",
  "category": "Mains",
  "tags": [
   "pork",
   "rack of pork",
   "pork loin",
   "pellet grill",
   "smoked",
   "BBQ",
   "original"
  ],
  "ingredients": [
   "pork loin rack",
   "yellow mustard",
   "pork rub",
   "fruit jam",
   "Dijon mustard",
   "apple cider vinegar",
   "butter"
  ],
  "desc": "A frenched rack of pork tied with butcher's twine, seasoned over a mustard binder, and smoked on a pellet grill at 300°F, then finished with a glossy fruit jam glaze. A Sam's Table original.",
  "min": 150,
  "by": "A Sam's Table original",
  "blurb": "A frenched rack of pork tied with butcher's twine, seasoned over a mustard binder, and smoked on a pellet grill at 300°F, then finished with a glossy fruit jam glaze.",
  "published": "2026-12-24",
  "img": "images/smoked-rack-of-pork.webp"
 },
 {
  "url": "posts/recipes/fried-chicken-sandwich.html",
  "title": "Fried Chicken Sandwich",
  "category": "Mains",
  "tags": [
   "fried chicken",
   "chicken sandwich",
   "chicken breast",
   "buttermilk",
   "potato starch",
   "gochujang",
   "miso",
   "challah",
   "sandwich",
   "dipping sauce"
  ],
  "ingredients": [
   "chicken breasts",
   "buttermilk",
   "all-purpose flour",
   "potato starch",
   "baking powder",
   "eggs",
   "mayonnaise",
   "gochujang",
   "white miso",
   "peanut oil",
   "challah buns",
   "dill pickles",
   "butter lettuce"
  ],
  "desc": "Crispy fried chicken breast with a craggy, double-dredged coating, served on a butter-toasted challah bun with gochujang-miso mayo, dill pickles, and butter lettuce. Recipe by ThatDudeCanCook.",
  "by": "ThatDudeCanCook",
  "blurb": "Crispy fried chicken breast with a craggy, double-dredged coating, served on a butter-toasted challah bun with gochujang-miso mayo, dill pickles, and butter lettuce.",
  "published": "2026-12-11"
 },
 {
  "url": "posts/recipes/pressure-cooker-carnitas.html",
  "title": "Pressure Cooker Carnitas",
  "category": "Mains",
  "tags": [
   "carnitas",
   "pressure cooker",
   "Instant Pot",
   "pork shoulder",
   "Mexican Coca-Cola",
   "orange",
   "Mexican",
   "tacos"
  ],
  "ingredients": [
   "pork shoulder",
   "neutral oil",
   "onion powder",
   "garlic powder",
   "cumin",
   "chili powder",
   "oregano",
   "thyme",
   "bay leaves",
   "oranges",
   "lime",
   "sweet onion",
   "garlic",
   "Mexican Coca-Cola",
   "chicken stock"
  ],
  "desc": "Pork shoulder pressure cooked with orange, lime, and Mexican Coca-Cola until fall-apart tender, then shredded and crisped under the broiler. Recipe by Ian Fujimoto.",
  "by": "Ian Fujimoto",
  "blurb": "Pork shoulder pressure cooked with orange, lime, and Mexican Coca-Cola until fall-apart tender, then shredded and crisped under the broiler.",
  "published": "2026-12-07",
  "img": "images/pressure-cooker-carnitas.webp"
 },
 {
  "url": "posts/recipes/balsamic-braised-chuck-steak.html",
  "title": "Balsamic Braised Chuck Steak",
  "category": "Mains",
  "tags": [
   "balsamic",
   "chuck steak",
   "pot roast",
   "braise",
   "tomato",
   "beef",
   "pasta",
   "tortellini",
   "Worcestershire",
   "oven"
  ],
  "ingredients": [
   "chuck steak",
   "onion",
   "garlic",
   "thyme",
   "rosemary",
   "balsamic vinegar",
   "beef broth",
   "Worcestershire",
   "San Marzano tomatoes",
   "tortellini",
   "Parmesan"
  ],
  "desc": "This is one of the recipes I like, and it came out great. Chuck steak braised in a balsamic-tomato sauce, served over cheese tortellini. Recipe by Everyday Is Feast Day.",
  "min": 240,
  "by": "Everyday Is Feast Day",
  "blurb": "Chuck steak braised in a balsamic-tomato sauce, served over pasta.",
  "published": "2026-12-04",
  "liked": true
 },
 {
  "url": "posts/recipes/agave-pecan-pie.html",
  "title": "Agave Pecan Pie",
  "category": "Desserts",
  "tags": [
   "pecan pie",
   "agave",
   "Thanksgiving",
   "no corn syrup",
   "dessert",
   "baking",
   "pie",
   "vegetarian"
  ],
  "ingredients": [
   "frozen pie crust",
   "butter",
   "dark brown sugar",
   "agave nectar",
   "eggs",
   "lemon juice",
   "pecans",
   "salt"
  ],
  "desc": "This is one of the recipes I like, and it came out great. Pecan pie sweetened with agave instead of corn syrup. Recipe by Bob Dickinson.",
  "min": 75,
  "by": "Bob Dickinson",
  "blurb": "Pecan pie sweetened with agave instead of corn syrup.",
  "published": "2026-11-28",
  "liked": true,
  "img": "images/agave-pecan-pie.webp"
 },
 {
  "url": "posts/recipes/southern-deviled-eggs.html",
  "title": "Southern Deviled Eggs",
  "category": "Sides",
  "tags": [
   "deviled eggs",
   "southern",
   "eggs",
   "smoked",
   "pellet grill",
   "appetizer",
   "barbecue",
   "vegetarian"
  ],
  "ingredients": [
   "eggs",
   "mayo",
   "sweet pickle relish",
   "yellow mustard",
   "apple cider vinegar",
   "salt",
   "black pepper",
   "pickled jalapeños",
   "chives",
   "paprika"
  ],
  "desc": "This is one of the recipes I like, and it came out great. Classic Southern deviled eggs with a smoker option. Recipe by Malcom Reed at HowToBBQRight.",
  "min": 45,
  "by": "Malcom Reed at HowToBBQRight",
  "blurb": "Classic Southern deviled eggs with a smoker option.",
  "published": "2026-11-27",
  "liked": true
 },
 {
  "url": "posts/recipes/slow-cooker-mac-and-cheese.html",
  "title": "Slow Cooker Mac and Cheese",
  "category": "Sides",
  "tags": [
   "mac and cheese",
   "slow cooker",
   "pasta",
   "comfort food",
   "side",
   "cheddar",
   "Velveeta",
   "vegetarian"
  ],
  "ingredients": [
   "elbow macaroni",
   "olive oil",
   "butter",
   "evaporated milk",
   "milk",
   "kosher salt",
   "mustard powder",
   "smoked paprika",
   "black pepper",
   "cheddar",
   "Velveeta"
  ],
  "desc": "Creamy slow cooker mac and cheese with cheddar and Velveeta. A Sam's Table original.",
  "min": 135,
  "by": "A Sam's Table original",
  "blurb": "Creamy slow cooker mac and cheese with cheddar and Velveeta.",
  "published": "2026-11-27"
 },
 {
  "url": "posts/recipes/yellow-curry-seared-chicken.html",
  "title": "Yellow Chicken Curry",
  "category": "Mains",
  "tags": [
   "yellow curry",
   "chicken",
   "Thai",
   "coconut milk",
   "bone-in",
   "thighs",
   "drumsticks",
   "oven"
  ],
  "ingredients": [
   "chicken",
   "onion",
   "potatoes",
   "carrot",
   "yellow curry paste",
   "ginger",
   "garlic",
   "coconut milk",
   "cornstarch",
   "fish sauce",
   "lime",
   "brown sugar",
   "rice",
   "cilantro"
  ],
  "desc": "Yellow curry with seared bone-in chicken thighs and drumsticks, finished in the oven. Adapted from Tastes Better From Scratch.",
  "min": 70,
  "by": "Adapted from Tastes Better From Scratch",
  "blurb": "Yellow curry with seared bone-in chicken thighs and drumsticks, finished in the oven.",
  "published": "2026-11-22"
 },
 {
  "url": "posts/recipes/pumpkin-bread.html",
  "title": "Pumpkin Bread",
  "category": "Baking",
  "tags": [
   "pumpkin bread",
   "chocolate chips",
   "baking",
   "quick bread",
   "pumpkin"
  ],
  "ingredients": [
   "pumpkin",
   "butter",
   "oil",
   "sugar",
   "brown sugar",
   "eggs",
   "vanilla",
   "flour",
   "baking soda",
   "baking powder",
   "cinnamon",
   "nutmeg",
   "ginger",
   "cloves",
   "chocolate chips"
  ],
  "desc": "Moist pumpkin bread with chocolate chips, baked in two loaves. Adapted from Natasha Kravchuk of Natasha’s Kitchen banana bread.",
  "min": 80,
  "by": "Adapted from Natasha's Kitchen",
  "blurb": "Moist pumpkin bread with chocolate chips, baked in two loaves.",
  "published": "2026-11-14"
 },
 {
  "url": "posts/recipes/chicken-alla-cacciatore.html",
  "title": "Chicken alla Cacciatore",
  "category": "Mains",
  "tags": [
   "chicken",
   "cacciatore",
   "italian",
   "braise",
   "tomato",
   "hunter-style"
  ],
  "ingredients": [
   "chicken",
   "flour",
   "onion",
   "green bell pepper",
   "celery",
   "carrot",
   "garlic",
   "white wine",
   "tomatoes",
   "tomato paste",
   "basil",
   "bay leaf"
  ],
  "desc": "Bone-in chicken legs and thighs braised in a tomato, pepper, and wine sauce. Adapted from a CSN culinary class recipe.",
  "min": 75,
  "by": "Adapted from a CSN culinary class recipe",
  "blurb": "Bone-in chicken legs and thighs braised in a tomato, pepper, and wine sauce.",
  "published": "2026-11-14"
 },
 {
  "url": "posts/recipes/potato-buns.html",
  "title": "Potato Buns",
  "category": "Baking",
  "tags": [
   "potato buns",
   "smashburger",
   "bread",
   "baking",
   "burger buns"
  ],
  "ingredients": [
   "potato flakes",
   "bread flour",
   "yeast",
   "sugar",
   "salt",
   "eggs",
   "butter"
  ],
  "desc": "Soft potato buns made for smash or regular burgers. Recipe by ALF’s Kitchen on YouTube.",
  "min": 175,
  "by": "ALF’s Kitchen on YouTube",
  "blurb": "Soft potato buns made for smash or regular burgers.",
  "published": "2026-11-09"
 },
 {
  "url": "posts/recipes/bbq-chicken-drumsticks.html",
  "title": "BBQ Chicken Drumsticks",
  "img": "images/bbq-chicken-drumsticks-v2.webp",
  "category": "Mains",
  "tags": [
   "bbq",
   "chicken",
   "drumsticks",
   "pellet grill",
   "brine"
  ],
  "ingredients": [
   "chicken drumsticks",
   "brine",
   "bbq sauce"
  ],
  "desc": "Juicy BBQ chicken drumsticks, brined then smoked or oven-roasted and sauced.",
  "min": 1500,
  "by": "A Sam's Table original",
  "blurb": "Juicy BBQ chicken drumsticks, brined then smoked or oven-roasted and sauced.",
  "published": "2026-11-09"
 },
 {
  "url": "posts/recipes/chocolate-chip-banana-bread.html",
  "title": "Chocolate Chip Banana Bread",
  "img": "images/banana-bread-chocolate-chip-v1.webp",
  "category": "Baking",
  "tags": [
   "banana bread",
   "chocolate chips",
   "baking",
   "no nuts"
  ],
  "ingredients": [
   "bananas",
   "butter",
   "sugar",
   "eggs",
   "flour",
   "baking soda",
   "salt",
   "vanilla",
   "raisins",
   "mini chocolate chips"
  ],
  "desc": "Moist banana bread with mini chocolate chips, adapted from Natasha Kravchuk of Natasha’s Kitchen.",
  "min": 70,
  "by": "Adapted from Natasha's Kitchen",
  "blurb": "Moist banana bread with mini chocolate chips.",
  "published": "2026-11-08"
 },
 {
  "url": "posts/recipes/smoked-whole-bbq-chicken.html",
  "title": "Smoked Whole BBQ Chicken",
  "img": "images/smoked-whole-chicken-board-v2.webp",
  "category": "Mains",
  "tags": [
   "smoked chicken",
   "bbq",
   "pellet grill",
   "whole chicken",
   "spatchcock"
  ],
  "ingredients": [
   "whole chicken",
   "brine",
   "bbq seasoning",
   "bbq sauce"
  ],
  "desc": "Brined, spatchcocked whole chicken smoked at 325°F and glazed with BBQ sauce.",
  "min": 150,
  "by": "A Sam's Table original",
  "blurb": "Brined, spatchcocked whole chicken smoked at 325°F and glazed with BBQ sauce.",
  "published": "2026-11-06"
 },
 {
  "url": "posts/recipes/chicken-or-turkey-brine.html",
  "title": "Chicken or Turkey Brine",
  "category": "Sauces",
  "tags": [
   "brine",
   "chicken",
   "turkey",
   "smoking",
   "make ahead"
  ],
  "ingredients": [
   "kosher salt",
   "sugar",
   "granulated garlic",
   "black pepper",
   "onion powder",
   "paprika",
   "thyme",
   "sage",
   "celery seed"
  ],
  "desc": "My make-ahead brine mix for juicy smoked or roasted chicken and turkey.",
  "min": 150,
  "by": "A Sam's Table original",
  "blurb": "My make-ahead brine mix for juicy smoked or roasted chicken and turkey.",
  "published": "2026-11-06"
 },
 {
  "url": "posts/recipes/homemade-90s-kraft-powder.html",
  "title": "Homemade 90s Kraft Powder",
  "category": "Sauces",
  "tags": [
   "kraft",
   "mac and cheese",
   "cheese powder",
   "copycat",
   "pantry"
  ],
  "ingredients": [
   "skim milk powder",
   "cheddar cheese powder",
   "parmesan powder",
   "salt",
   "citric acid"
  ],
  "desc": "Mix-your-own cheese powder that aims for the 90s boxed mac flavor. Recipe by u/MasterMahanJr on r/macandcheese.",
  "min": 5,
  "by": "u/MasterMahanJr on r/macandcheese",
  "blurb": "Mix-your-own cheese powder that aims for the 90s boxed mac flavor.",
  "published": "2026-11-05"
 },
 {
  "url": "posts/recipes/thick-chocolate-chip-cookies.html",
  "kitchenTest": true,
  "title": "Thick Chocolate Chip Cookies",
  "category": "Desserts",
  "tags": [
   "cookies",
   "chocolate chip",
   "baking",
   "dessert"
  ],
  "ingredients": [
   "butter",
   "light brown sugar",
   "caster sugar",
   "eggs",
   "self-raising flour",
   "vanilla",
   "dark chocolate",
   "sea salt"
  ],
  "desc": "Big, thick bakery-style cookies with dark chocolate chunks and flaky salt. Recipe by Bob Dickinson.",
  "min": 155,
  "by": "Bob Dickinson",
  "blurb": "Big, thick bakery-style cookies with dark chocolate chunks and flaky salt.",
  "published": "2026-11-03"
 },
 {
  "url": "posts/recipes/high-protein-tuna-salad.html",
  "kitchenTest": true,
  "title": "High-Protein Tuna Salad",
  "category": "Mains",
  "tags": [
   "tuna salad",
   "high protein",
   "low calorie",
   "greek yogurt",
   "no cook"
  ],
  "ingredients": [
   "tuna",
   "cucumber",
   "red onion",
   "green onion",
   "dill",
   "greek yogurt",
   "light mayo",
   "mustard",
   "lime"
  ],
  "desc": "Tuna, cucumber and red onion in a light Greek yogurt dressing. Adapted from a Reddit post on r/LowCalorieCooking.",
  "min": 25,
  "by": "Adapted from a Reddit post on r/LowCalorieCooking",
  "blurb": "Tuna, cucumber and red onion in a light Greek yogurt dressing.",
  "published": "2026-11-03"
 },
 {
  "url": "posts/recipes/honey-mustard-chicken.html",
  "kitchenTest": true,
  "title": "Honey Mustard Chicken",
  "category": "Mains",
  "tags": [
   "chicken",
   "honey mustard",
   "chicken thighs",
   "sheet pan",
   "easy dinner"
  ],
  "ingredients": [
   "chicken thighs",
   "honey",
   "mustard",
   "garlic",
   "onion powder",
   "vinegar",
   "oil"
  ],
  "desc": "Boneless chicken thighs roasted hot in a garlicky honey mustard glaze. Recipe by Bob Morano.",
  "min": 40,
  "by": "Bob Morano",
  "blurb": "Boneless chicken thighs roasted hot in a garlicky honey mustard glaze.",
  "published": "2026-11-03"
 },
 {
  "url": "posts/recipes/english-muffins.html",
  "kitchenTest": true,
  "title": "English Muffins",
  "category": "Baking",
  "tags": [
   "english muffins",
   "bread",
   "breakfast",
   "skillet",
   "yeast"
  ],
  "ingredients": [
   "bread flour",
   "caster sugar",
   "dried yeast",
   "salt",
   "whole milk",
   "semolina"
  ],
  "desc": "Soft, chewy skillet English muffins dusted with semolina. Recipe by Bob Dickinson.",
  "min": 115,
  "by": "Bob Dickinson",
  "blurb": "Soft, chewy skillet English muffins dusted with semolina.",
  "published": "2026-11-03"
 },
 {
  "url": "posts/recipes/smoked-hamburger-helper.html",
  "kitchenTest": true,
  "title": "Smoked Hamburger Helper",
  "category": "Mains",
  "tags": [
   "smoked",
   "pellet grill",
   "pasta",
   "ground beef",
   "comfort food"
  ],
  "ingredients": [
   "ground beef",
   "tomato paste",
   "cream of mushroom soup",
   "frozen onion",
   "heavy cream",
   "Velveeta",
   "garlic",
   "Italian seasoning",
   "smoked paprika",
   "shell pasta"
  ],
  "desc": "Browned beef and Velveeta smoked low and slow, then folded into shell pasta. Idea by KING-D0RK.",
  "min": 150,
  "by": "KING-D0RK",
  "blurb": "Browned beef and Velveeta smoked low and slow, then folded into shell pasta.",
  "published": "2026-11-03"
 },
 {
  "url": "posts/recipes/coconut-red-lentil-dal.html",
  "title": "Coconut Red Lentil Dal",
  "category": "Mains",
  "tags": [
   "vegan",
   "dairy free",
   "lentils",
   "dal",
   "curry",
   "gluten free"
  ],
  "ingredients": [
   "red lentils",
   "coconut milk",
   "chopped tomatoes",
   "onions",
   "garlic",
   "ginger",
   "cumin seeds",
   "turmeric",
   "chili powder",
   "lime",
   "cilantro",
   "rice"
  ],
  "desc": "Creamy one-pot red lentils with coconut milk, tomatoes, cumin and lime. Recipe by The Plant Slant.",
  "min": 50,
  "by": "The Plant Slant",
  "blurb": "Creamy one-pot red lentils with coconut milk, tomatoes, cumin and lime.",
  "published": "2026-10-31"
 },
 {
  "url": "posts/recipes/vegan-naan.html",
  "title": "Vegan Naan",
  "category": "Baking",
  "tags": [
   "vegan",
   "dairy free",
   "bread",
   "flatbread",
   "naan"
  ],
  "ingredients": [
   "flour",
   "instant yeast",
   "salt",
   "oat milk",
   "maple syrup",
   "vegan butter"
  ],
  "desc": "Soft, chewy no-knead skillet flatbread with no dairy or eggs. Recipe by Andrew Bernard at Make It Dairy Free.",
  "min": 85,
  "by": "Andrew Bernard at Make It Dairy Free",
  "blurb": "Soft, chewy no-knead skillet flatbread with no dairy or eggs.",
  "published": "2026-10-31"
 },
 {
  "url": "posts/recipes/dairy-free-southern-fried-chicken-tenders.html",
  "title": "Dairy-Free Chicken Tenders",
  "category": "Mains",
  "tags": [
   "dairy free",
   "fried chicken",
   "chicken",
   "Southern",
   "crispy"
  ],
  "ingredients": [
   "chicken tenderloins",
   "almond milk",
   "apple cider vinegar",
   "hot sauce",
   "yellow mustard",
   "flour",
   "cornstarch",
   "baking powder",
   "paprika",
   "garlic powder",
   "onion powder",
   "cayenne"
  ],
  "desc": "Southern-style fried chicken tenders with an almond milk buttermilk brine and a thick, craggy, ultra-crispy crust.",
  "img": "images/r-dairy-free-chicken-tenders-v2.webp",
  "min": 220,
  "by": "A Sam's Table original",
  "blurb": "Southern-style fried chicken tenders with an almond milk buttermilk brine.",
  "published": "2026-10-31"
 },
 {
  "url": "posts/recipes/buttermilk-fried-chicken-tenders.html",
  "title": "Buttermilk Fried Chicken Tenders",
  "category": "Mains",
  "tags": [
   "chicken",
   "fried",
   "buttermilk",
   "crispy",
   "kid friendly",
   "dinner",
   "comfort food",
   "Southern"
  ],
  "ingredients": [
   "chicken tenders",
   "buttermilk",
   "pickle juice",
   "hot sauce",
   "garlic granules",
   "onion granules",
   "paprika",
   "flour",
   "cornstarch",
   "baking powder",
   "eggs"
  ],
  "desc": "Extra-crispy chicken tenders soaked in a buttermilk pickle-juice marinade and double-dredged. Adapted from Billy Parisi.",
  "min": 156,
  "by": "Adapted from Billy Parisi",
  "blurb": "Extra-crispy chicken tenders soaked in a buttermilk pickle-juice marinade.",
  "published": "2026-10-30"
 },
 {
  "url": "posts/recipes/italian-meatball-soup.html",
  "title": "Italian Meatball Soup",
  "category": "Mains",
  "tags": [
   "soup",
   "meatballs",
   "Italian",
   "pasta",
   "one pot",
   "weeknight",
   "comfort food",
   "spinach"
  ],
  "ingredients": [
   "mini meatballs",
   "marinara sauce",
   "chicken broth",
   "pasta",
   "onion",
   "carrots",
   "celery",
   "garlic",
   "spinach",
   "Parmesan",
   "heavy cream"
  ],
  "desc": "Mini meatballs and small pasta in a marinara broth with spinach and Parmesan, in about 30 minutes. Recipe by Carly's Cookbook on Chefadora.",
  "min": 30,
  "by": "Carly's Cookbook on Chefadora",
  "blurb": "Mini meatballs and small pasta in a marinara broth with spinach and Parmesan.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/grandmas-sweet-party-meatballs.html",
  "title": "Grandma's Sweet Party Meatballs",
  "category": "Appetizers",
  "tags": [
   "appetizer",
   "party food",
   "meatballs",
   "family recipe",
   "sweet and sour",
   "grape jelly",
   "chili sauce",
   "ground beef",
   "ground turkey",
   "Swedish meatballs"
  ],
  "ingredients": [
   "ground beef",
   "ground turkey",
   "Ritz crackers",
   "onion soup mix",
   "Heinz chili sauce",
   "grape jelly",
   "onions"
  ],
  "desc": "Party appetizer meatballs in a sweet grape jelly and chili sauce. A family recipe from my grandma.",
  "min": 120,
  "by": "A family recipe from my grandma",
  "blurb": "Party appetizer meatballs in a sweet grape jelly and chili sauce.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/fried-yardbird-chicken-shake.html",
  "title": "Fried Yardbird and Chicken Shake",
  "category": "Mains",
  "tags": [
   "fried chicken",
   "chicken thighs",
   "drumsticks",
   "buttermilk",
   "berbere",
   "spice blend",
   "southern",
   "Red Rooster",
   "dinner"
  ],
  "ingredients": [
   "chicken thighs",
   "chicken drumsticks",
   "buttermilk",
   "coconut milk",
   "garlic",
   "peanut oil",
   "flour",
   "semolina",
   "cornstarch",
   "white pepper",
   "berbere",
   "smoked paprika",
   "cumin",
   "celery salt",
   "kosher salt"
  ],
  "desc": "Brined, buttermilk-marinated fried chicken with a berbere spice blend. Recipe by Marcus Samuelsson from The Red Rooster Cookbook.",
  "min": 630,
  "by": "Marcus Samuelsson, The Red Rooster Cookbook",
  "blurb": "Brined, buttermilk-marinated fried chicken with a berbere spice blend.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/vegan-lentil-meatballs-swedish-sauce.html",
  "title": "Swedish Lentil Meatballs",
  "category": "Mains",
  "tags": [
   "vegan",
   "vegetarian",
   "lentils",
   "meatballs",
   "meal prep",
   "dinner",
   "dairy free",
   "freezer friendly"
  ],
  "ingredients": [
   "lentils",
   "panko",
   "red onion",
   "parsley",
   "flax seed",
   "vegan butter",
   "mushroom broth",
   "coconut cream",
   "vegan Worcestershire",
   "Dijon mustard",
   "flour",
   "allspice",
   "nutmeg"
  ],
  "desc": "Lentil meatballs in a creamy Swedish-style gravy, all in one skillet. Recipe by Andrew Bernard at Make It Dairy Free.",
  "min": 30,
  "by": "Andrew Bernard at Make It Dairy Free",
  "blurb": "Lentil meatballs in a creamy Swedish-style gravy, all in one skillet.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/adobo-chicken-tacos.html",
  "title": "Adobo Fire Chicken Tacos",
  "category": "Mains",
  "tags": [
   "tacos",
   "Mexican",
   "chicken",
   "grilled",
   "charcoal",
   "BBQ",
   "marinade"
  ],
  "ingredients": [
   "chicken thighs",
   "ancho chilies",
   "chipotles in adobo",
   "orange juice",
   "apple cider vinegar",
   "achiote",
   "tortillas",
   "salsa verde",
   "cotija",
   "pickled red onions"
  ],
  "desc": "Charcoal-grilled chicken thighs in an ancho-chipotle adobo marinade. Recipe by Meat Church.",
  "min": 755,
  "by": "Meat Church",
  "blurb": "Charcoal-grilled chicken thighs in an ancho-chipotle adobo marinade.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/quick-dumpling-laksa.html",
  "title": "Quick Dumpling Laksa",
  "category": "Mains",
  "tags": [
   "soup",
   "dumplings",
   "coconut curry",
   "quick",
   "one pot",
   "Asian",
   "weeknight"
  ],
  "ingredients": [
   "frozen dumplings",
   "red curry paste",
   "coconut milk",
   "chicken stock",
   "fish sauce",
   "bok choy",
   "bean sprouts",
   "lime",
   "cilantro"
  ],
  "desc": "Frozen dumplings in a coconut red curry broth with bok choy, in about 20 minutes. Recipe by Nicole at Simple Home Edit.",
  "min": 20,
  "by": "Nicole at Simple Home Edit",
  "blurb": "Frozen dumplings in a coconut red curry broth with bok choy, in about 20 minutes.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/one-pan-dumpling-dinner.html",
  "title": "One Pan Dumpling Dinner",
  "category": "Mains",
  "tags": [
   "dumplings",
   "one pan",
   "baked",
   "coconut curry",
   "bok choy",
   "weeknight",
   "Asian"
  ],
  "ingredients": [
   "frozen dumplings",
   "coconut milk",
   "soy sauce",
   "red curry paste",
   "rice vinegar",
   "sesame oil",
   "bok choy",
   "green onion",
   "chili crunch"
  ],
  "desc": "Frozen dumplings baked over bok choy in a coconut red curry sauce. Recipe by Nicole McLaughlin at Allrecipes.",
  "min": 35,
  "by": "Nicole McLaughlin at Allrecipes",
  "blurb": "Frozen dumplings baked over bok choy in a coconut red curry sauce.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/all-butter-pie-crust.html",
  "title": "All Butter Pie Crust",
  "category": "Baking",
  "tags": [
   "pie crust",
   "pie",
   "baking",
   "dessert",
   "make ahead",
   "freezer friendly",
   "vegetarian"
  ],
  "ingredients": [
   "flour",
   "sugar",
   "salt",
   "unsalted butter",
   "ice water"
  ],
  "desc": "Flaky, buttery pie dough with 5 ingredients. Makes 2 crusts. Recipe by Sally McKenney at Sally's Baking.",
  "min": 140,
  "by": "Sally McKenney at Sally's Baking",
  "blurb": "Flaky, buttery pie dough with 5 ingredients.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/bevs-chocolate-pie.html",
  "title": "Bev's Chocolate Pie",
  "category": "Desserts",
  "tags": [
   "pie",
   "chocolate",
   "meringue",
   "dessert",
   "holiday",
   "vegetarian"
  ],
  "ingredients": [
   "sugar",
   "cocoa powder",
   "flour",
   "evaporated milk",
   "vanilla",
   "eggs",
   "butter",
   "pie crust"
  ],
  "desc": "Old-fashioned baked chocolate pie with a golden meringue. Recipe by Diana Barnes at Allrecipes.",
  "min": 80,
  "by": "Diana Barnes at Allrecipes",
  "blurb": "Old-fashioned baked chocolate pie with a golden meringue.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/copycat-style-waffles.html",
  "title": "Waffle House Waffles",
  "category": "Breakfast",
  "tags": [
   "waffles",
   "breakfast",
   "brunch",
   "copycat",
   "buttermilk",
   "vegetarian"
  ],
  "ingredients": [
   "flour",
   "cornstarch",
   "baking soda",
   "baking powder",
   "egg",
   "sugar",
   "butter",
   "vanilla",
   "milk",
   "buttermilk"
  ],
  "desc": "Fluffy, crispy diner-style waffles with buttermilk. Recipe by Brendan Cunningham at I'm Hungry For That.",
  "min": 20,
  "by": "Brendan Cunningham at I'm Hungry For That",
  "blurb": "Fluffy, crispy diner-style waffles with buttermilk.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/homemade-salsa.html",
  "title": "Homemade Salsa",
  "category": "Sauces",
  "tags": [
   "salsa",
   "dip",
   "Mexican",
   "no cook",
   "vegan",
   "vegetarian",
   "tacos",
   "make ahead"
  ],
  "ingredients": [
   "tomatoes",
   "onion",
   "green onion",
   "garlic",
   "jalapeño",
   "cilantro",
   "lime",
   "cumin"
  ],
  "desc": "Fresh tomato salsa made in the blender, chunky or smooth. Recipe by Monique Volz at Ambitious Kitchen.",
  "min": 75,
  "by": "Monique Volz at Ambitious Kitchen",
  "blurb": "Fresh tomato salsa made in the blender, chunky or smooth.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/candied-almonds.html",
  "title": "Candied Almonds",
  "category": "Snacks",
  "tags": [
   "snack",
   "almonds",
   "nuts",
   "air fryer",
   "cinnamon",
   "holiday",
   "gift",
   "vegetarian"
  ],
  "ingredients": [
   "almonds",
   "brown sugar",
   "sugar",
   "egg white",
   "cinnamon",
   "vanilla",
   "nutmeg"
  ],
  "desc": "Crunchy cinnamon-sugar almonds in the air fryer or oven. Recipe by Lisa MarcAurele at Little Bit Recipes.",
  "min": 11,
  "by": "Lisa MarcAurele at Little Bit Recipes",
  "blurb": "Crunchy cinnamon-sugar almonds in the air fryer or oven.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/bacon-jam.html",
  "title": "Bacon Jam",
  "category": "Sauces",
  "tags": [
   "bacon",
   "spread",
   "condiment",
   "appetizer",
   "burger topping",
   "make ahead",
   "holiday",
   "Southern"
  ],
  "ingredients": [
   "bacon",
   "sweet onions",
   "brown sugar",
   "balsamic vinegar",
   "thyme",
   "black pepper"
  ],
  "desc": "Sweet, smoky bacon and caramelized onion spread. Recipe by Kari at Southern Bytes.",
  "min": 95,
  "by": "Kari at Southern Bytes",
  "blurb": "Sweet, smoky bacon and caramelized onion spread.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/instant-pot-tuscan-chicken.html",
  "title": "Instant Pot Tuscan Chicken",
  "category": "Mains",
  "tags": [
   "Instant Pot",
   "chicken",
   "creamy",
   "Italian",
   "weeknight",
   "pressure cooker"
  ],
  "ingredients": [
   "chicken breasts",
   "butter",
   "garlic",
   "chicken stock",
   "Italian seasoning",
   "sun-dried tomatoes",
   "heavy cream",
   "parmesan",
   "spinach"
  ],
  "desc": "Chicken in a garlic parmesan cream sauce with sun-dried tomatoes and spinach. Recipe by Diana at Little Sunny Kitchen.",
  "min": 25,
  "by": "Diana at Little Sunny Kitchen",
  "blurb": "Chicken in a garlic parmesan cream sauce with sun-dried tomatoes and spinach.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/bread-machine-thin-crust-pizza-dough.html",
  "title": "Bread Machine Pizza Dough",
  "category": "Baking",
  "tags": [
   "pizza",
   "dough",
   "bread machine",
   "vegan",
   "vegetarian",
   "pizza night"
  ],
  "ingredients": [
   "flour",
   "yeast",
   "salt",
   "sugar",
   "olive oil",
   "water"
  ],
  "desc": "Thin, crisp pizza crust made on the dough setting. Recipe by Healthy Boy at Allrecipes.",
  "min": 75,
  "by": "Healthy Boy at Allrecipes",
  "blurb": "Thin, crisp pizza crust made on the dough setting.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/parmesan-zucchini-fritters.html",
  "title": "Crispy Parmesan Zucchini Fritters",
  "category": "Sides",
  "tags": [
   "zucchini",
   "fritters",
   "side",
   "snack",
   "vegetarian",
   "summer"
  ],
  "ingredients": [
   "zucchini",
   "carrots",
   "garlic",
   "flour",
   "parmesan",
   "eggs",
   "scallions",
   "olive oil",
   "sour cream",
   "Greek yogurt"
  ],
  "desc": "Pan-fried zucchini and carrot fritters with parmesan. Recipe by Christina Cherrier at Eatwell101.",
  "min": 25,
  "by": "Christina Cherrier at Eatwell101",
  "blurb": "Pan-fried zucchini and carrot fritters with parmesan.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/tzatziki-potato-salad.html",
  "title": "Tzatziki Potato Salad",
  "category": "Sides",
  "tags": [
   "potato salad",
   "Greek",
   "yogurt",
   "side",
   "cookout",
   "vegetarian",
   "summer"
  ],
  "ingredients": [
   "potatoes",
   "cucumbers",
   "Greek yogurt",
   "olive oil",
   "lemon",
   "honey",
   "garlic",
   "olives",
   "dill",
   "mint"
  ],
  "desc": "Potatoes in a garlicky cucumber yogurt dressing with dill and mint. Recipe by Hetty Lui McKinnon at NYT Cooking.",
  "min": 30,
  "by": "Hetty Lui McKinnon at NYT Cooking",
  "blurb": "Potatoes in a garlicky cucumber yogurt dressing with dill and mint.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/portokalopita-greek-orange-cake.html",
  "title": "Greek Orange Cake",
  "category": "Desserts",
  "tags": [
   "Greek",
   "cake",
   "orange",
   "phyllo",
   "dessert",
   "make ahead",
   "vegetarian"
  ],
  "ingredients": [
   "phyllo dough",
   "yogurt",
   "vegetable oil",
   "sugar",
   "orange juice",
   "orange zest",
   "eggs",
   "baking powder",
   "vanilla",
   "cinnamon"
  ],
  "desc": "Syrupy Greek orange cake made with torn phyllo and yogurt. Recipe by Eli K. Giannopoulos at My Greek Dish.",
  "min": 70,
  "by": "Eli K",
  "blurb": "Syrupy Greek orange cake made with torn phyllo and yogurt.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/filipino-spaghetti.html",
  "title": "Filipino Sweet Spaghetti",
  "category": "Mains",
  "tags": [
   "Filipino",
   "pasta",
   "spaghetti",
   "pork",
   "party food",
   "kid friendly"
  ],
  "ingredients": [
   "ground pork",
   "hot dogs",
   "tomato sauce",
   "banana ketchup",
   "brown sugar",
   "fish sauce",
   "spaghetti",
   "onion",
   "garlic",
   "cheese"
  ],
  "desc": "Sweet banana ketchup sauce with ground pork and hot dogs over spaghetti. Recipe by MG Sanchez at Hungry Huy.",
  "min": 35,
  "by": "MG Sanchez at Hungry Huy",
  "blurb": "Sweet banana ketchup sauce with ground pork and hot dogs over spaghetti.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/cheesecake-factory-style-miso-salmon.html",
  "title": "Copycat Miso Salmon",
  "category": "Mains",
  "tags": [
   "salmon",
   "fish",
   "seafood",
   "miso",
   "copycat",
   "dinner",
   "favorite"
  ],
  "ingredients": [
   "salmon",
   "red miso",
   "brown sugar",
   "soy sauce",
   "rice vinegar",
   "snow peas",
   "sake",
   "shallot",
   "butter",
   "chives"
  ],
  "desc": "Sweet miso-glazed salmon with snow peas and sake butter. One of my favorites to make. Recipe by Brendan Cunningham at I'm Hungry For That.",
  "min": 45,
  "by": "Brendan Cunningham at I'm Hungry For That",
  "blurb": "Sweet miso-glazed salmon with snow peas and sake butter.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/easy-cheesy-crispy-vegan-black-bean-tacos.html",
  "title": "Vegan Black Bean Tacos",
  "category": "Mains",
  "tags": [
   "vegan",
   "vegetarian",
   "tacos",
   "Mexican",
   "black beans",
   "quick",
   "dinner",
   "dairy free"
  ],
  "ingredients": [
   "black beans",
   "salsa",
   "taco seasoning",
   "flour tortillas",
   "vegan cheese",
   "vegan butter",
   "oil"
  ],
  "desc": "Crispy pan-fried tacos with a black bean and salsa filling and melty vegan cheese. Recipe by Andrew Bernard at Make It Dairy Free.",
  "min": 20,
  "by": "Andrew Bernard at Make It Dairy Free",
  "blurb": "Crispy pan-fried tacos with a black bean and salsa filling and melty vegan cheese.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/pai-huang-gua-chinese-cucumber-salad.html",
  "title": "Chinese Cucumber Salad",
  "category": "Sides",
  "tags": [
   "vegan",
   "vegetarian",
   "salad",
   "Chinese",
   "cucumber",
   "side",
   "no cook",
   "summer"
  ],
  "ingredients": [
   "cucumber",
   "rice vinegar",
   "black vinegar",
   "garlic",
   "soy sauce",
   "sesame oil",
   "sugar",
   "sesame seeds",
   "cilantro",
   "chili crisp"
  ],
  "desc": "Smashed cucumbers in a garlicky soy and vinegar dressing. Recipe by Kevin at Silk Road Recipes.",
  "min": 30,
  "by": "Kevin at Silk Road Recipes",
  "blurb": "Smashed cucumbers in a garlicky soy and vinegar dressing.",
  "published": "2026-10-19"
 },
 {
  "url": "posts/recipes/vegan-tofu-egg-salad.html",
  "title": "Vegan Tofu Egg Salad",
  "category": "Mains",
  "tags": [
   "vegan",
   "vegetarian",
   "tofu",
   "sandwich",
   "lunch",
   "high protein",
   "no cook",
   "meal prep",
   "egg free"
  ],
  "ingredients": [
   "tofu",
   "vegan mayo",
   "green onions",
   "dill",
   "celery",
   "Dijon mustard",
   "black salt",
   "kala namak",
   "turmeric",
   "lemon",
   "nutritional yeast"
  ],
  "desc": "Creamy, high-protein tofu salad for sandwiches. Recipe by Sarah Sullivan at Sarah's Vegan Kitchen.",
  "min": 40,
  "by": "Sarah Sullivan at Sarah's Vegan Kitchen",
  "blurb": "Creamy, high-protein tofu salad for sandwiches.",
  "published": "2026-10-18"
 },
 {
  "url": "posts/recipes/vegan-mayonnaise.html",
  "title": "Vegan Mayonnaise",
  "category": "Sauces",
  "tags": [
   "vegan",
   "vegetarian",
   "egg free",
   "dairy free",
   "mayo",
   "condiment",
   "spread",
   "sandwich"
  ],
  "ingredients": [
   "soy milk",
   "vinegar",
   "Dijon mustard",
   "lemon juice",
   "neutral oil",
   "salt",
   "aquafaba"
  ],
  "desc": "Thick, creamy egg-free mayo made with soy milk. Recipe by Joanne Gallagher at Inspired Taste.",
  "min": 10,
  "by": "Joanne Gallagher at Inspired Taste",
  "blurb": "Thick, creamy egg-free mayo made with soy milk.",
  "published": "2026-10-18"
 },
 {
  "url": "posts/recipes/bourbon-chicken.html",
  "title": "Bourbon Chicken",
  "category": "Mains",
  "tags": [
   "chicken",
   "sweet and savory",
   "dinner",
   "rice bowl",
   "Cajun-style"
  ],
  "ingredients": [
   "chicken thighs",
   "soy sauce",
   "brown sugar",
   "bourbon",
   "honey",
   "apple cider vinegar",
   "sesame oil",
   "garlic",
   "ginger",
   "white pepper",
   "MSG",
   "rice",
   "broccoli"
  ],
  "desc": "Chicken thighs simmered in a sticky bourbon sauce. Adapted from a recipe shared on Reddit.",
  "img": "images/r-bourbon-chicken.webp",
  "min": 55,
  "by": "Adapted from a Reddit recipe",
  "blurb": "Chicken thighs simmered in a sticky bourbon sauce.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/vegan-lentil-burgers.html",
  "title": "Vegan Lentil Burgers",
  "category": "Mains",
  "tags": [
   "vegan",
   "vegetarian",
   "dairy free",
   "burger",
   "plant based",
   "cookout"
  ],
  "ingredients": [
   "red lentils",
   "onion",
   "carrot",
   "cilantro",
   "garlic",
   "tomato paste",
   "smoked paprika",
   "cumin"
  ],
  "desc": "Hearty red lentil patties you can pan-fry or bake. Recipe by Andrew Bernard at Make It Dairy Free.",
  "min": 165,
  "by": "Andrew Bernard at Make It Dairy Free",
  "blurb": "Hearty red lentil patties you can pan-fry or bake.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/tzatziki-sauce.html",
  "title": "Tzatziki Sauce",
  "category": "Sauces",
  "tags": [
   "Greek",
   "dip",
   "no cook",
   "vegetarian",
   "quick"
  ],
  "ingredients": [
   "cucumber",
   "Greek yogurt",
   "lemon",
   "olive oil",
   "garlic",
   "dill",
   "mint"
  ],
  "desc": "Cool, garlicky cucumber yogurt sauce in 5 minutes. Recipe by Jeanine Donofrio at Love and Lemons.",
  "min": 5,
  "by": "Jeanine Donofrio at Love and Lemons",
  "blurb": "Cool, garlicky cucumber yogurt sauce in 5 minutes.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/tinis-mac-and-cheese.html",
  "title": "Tini's Mac and Cheese",
  "category": "Sides",
  "tags": [
   "baked mac and cheese",
   "pasta",
   "comfort food",
   "TikTok",
   "copycat"
  ],
  "ingredients": [
   "corkscrew pasta",
   "mozzarella",
   "Colby jack",
   "cheddar",
   "evaporated milk",
   "heavy cream",
   "butter",
   "Dijon mustard",
   "smoked paprika"
  ],
  "desc": "The viral, extra-cheesy baked mac and cheese. Recipe by Brendan Cunningham at I'm Hungry For That.",
  "min": 45,
  "by": "Brendan Cunningham at I'm Hungry For That",
  "blurb": "The viral, extra-cheesy baked mac and cheese.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/cilantro-lime-crema.html",
  "title": "Cilantro Lime Crema",
  "category": "Sauces",
  "tags": [
   "Mexican",
   "taco topping",
   "no cook",
   "quick",
   "vegetarian"
  ],
  "ingredients": [
   "Greek yogurt",
   "sour cream",
   "mayonnaise",
   "lime",
   "garlic",
   "cilantro",
   "onion powder"
  ],
  "desc": "Creamy, zesty sauce for tacos, bowls, and more. Recipe by Jeanine Donofrio at Love and Lemons.",
  "min": 5,
  "by": "Jeanine Donofrio at Love and Lemons",
  "blurb": "Creamy, zesty sauce for tacos, bowls, and more.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/home-style-pork-carnitas.html",
  "title": "Home-Style Pork Carnitas",
  "category": "Mains",
  "tags": [
   "Mexican",
   "tacos",
   "pork",
   "oven",
   "make ahead"
  ],
  "ingredients": [
   "pork shoulder",
   "orange juice",
   "garlic",
   "bay leaves",
   "Mexican oregano",
   "black pepper",
   "guacamole",
   "salsa",
   "limes",
   "corn tortillas"
  ],
  "desc": "Oven-braised, then roasted until golden. Great for tacos. Recipe by Rick Bayless at RickBayless.com.",
  "min": 150,
  "by": "Rick Bayless at RickBayless.com",
  "blurb": "Oven-braised, then roasted until golden.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/jiffy-cornbread.html",
  "title": "Jiffy Cornbread",
  "category": "Baking",
  "tags": [
   "cornbread",
   "Southern",
   "easy",
   "side"
  ],
  "ingredients": [
   "sour cream",
   "milk",
   "eggs",
   "butter",
   "Jiffy corn muffin mix",
   "sugar"
  ],
  "desc": "Extra-moist cornbread from a box mix. Recipe by Christin Mahrlig at Spicy Southern Kitchen.",
  "min": 30,
  "by": "Christin Mahrlig at Spicy Southern Kitchen",
  "blurb": "Extra-moist cornbread from a box mix.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/bread-machine-zucchini-bread.html",
  "title": "Bread Machine Zucchini Bread",
  "category": "Baking",
  "tags": [
   "bread machine",
   "quick bread",
   "breakfast",
   "snack"
  ],
  "ingredients": [
   "zucchini",
   "vegetable oil",
   "eggs",
   "vanilla",
   "brown sugar",
   "flour",
   "cinnamon",
   "walnuts",
   "chocolate chips"
  ],
  "desc": "Zucchini bread made start to finish in a bread machine. Recipe by Bread Dad.",
  "min": 110,
  "by": "Bread Dad",
  "blurb": "Zucchini bread made start to finish in a bread machine.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/hawaiian-macaroni-salad.html",
  "title": "Hawaiian Macaroni Salad",
  "category": "Sides",
  "tags": [
   "Hawaiian",
   "pasta salad",
   "BBQ",
   "cookout",
   "make ahead",
   "plate lunch"
  ],
  "ingredients": [
   "macaroni",
   "apple cider vinegar",
   "carrots",
   "onion",
   "mayonnaise",
   "milk",
   "sugar"
  ],
  "desc": "Creamy, no-frills island-style mac salad. Recipe by Erica Walker at Favorite Family Recipes.",
  "min": 270,
  "by": "Erica Walker at Favorite Family Recipes",
  "blurb": "Creamy, no-frills island-style mac salad.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/strawberry-lemonade-cookies.html",
  "title": "Strawberry Lemonade Cookies",
  "category": "Desserts",
  "tags": [
   "cookies",
   "summer",
   "baking",
   "two tone"
  ],
  "ingredients": [
   "butter",
   "sugar",
   "egg",
   "vanilla",
   "flour",
   "freeze-dried strawberries",
   "lemonade mix",
   "lemon zest",
   "food color"
  ],
  "desc": "Two-tone chewy cookies, half strawberry and half lemon. Recipe by Tornadough Alli.",
  "img": "images/h-lemonade-cookies.webp",
  "min": 75,
  "by": "Tornadough Alli",
  "blurb": "Two-tone chewy cookies, half strawberry and half lemon.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/huli-huli-chicken.html",
  "title": "Huli Huli Chicken",
  "category": "Mains",
  "tags": [
   "Hawaiian",
   "grilled",
   "chicken",
   "marinade",
   "BBQ"
  ],
  "ingredients": [
   "chicken thighs",
   "pineapple juice",
   "soy sauce",
   "ketchup",
   "brown sugar",
   "ginger",
   "garlic",
   "sesame seeds",
   "green onions"
  ],
  "desc": "Sweet pineapple-soy grilled chicken thighs. Recipe by Joe Duff at I'm Hungry For That.",
  "min": 195,
  "by": "Joe Duff at I'm Hungry For That",
  "blurb": "Sweet pineapple-soy grilled chicken thighs.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/greek-chicken.html",
  "title": "Greek Chicken",
  "category": "Mains",
  "tags": [
   "Greek",
   "grilled",
   "chicken",
   "marinade",
   "sauce"
  ],
  "ingredients": [
   "chicken breasts",
   "olive oil",
   "fish sauce",
   "soy sauce",
   "Dijon mustard",
   "garlic",
   "thyme",
   "rosemary",
   "lemon",
   "mayo",
   "Greek yogurt",
   "parsley"
  ],
  "desc": "Lemony grilled chicken with a quick garlic yogurt sauce. Recipe by Sam the Cooking Guy at The Cooking Guy.",
  "min": 180,
  "by": "Sam the Cooking Guy at The Cooking Guy",
  "blurb": "Lemony grilled chicken with a quick garlic yogurt sauce.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/korean-potato-salad.html",
  "title": "Korean Potato Salad",
  "category": "Sides",
  "tags": [
   "Korean",
   "banchan",
   "potato salad",
   "make ahead"
  ],
  "ingredients": [
   "russet potatoes",
   "cucumber",
   "rice wine vinegar",
   "eggs",
   "carrot",
   "mayonnaise",
   "rice syrup",
   "honey"
  ],
  "desc": "Lightly sweet, chunky Korean-style potato salad. Recipe by Huy Vu at Hungry Huy.",
  "min": 50,
  "by": "Huy Vu at Hungry Huy",
  "blurb": "Lightly sweet, chunky Korean-style potato salad.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/childhood-honey-mustard.html",
  "title": "Childhood Honey Mustard",
  "category": "Sauces",
  "tags": [
   "dip",
   "dipping sauce",
   "no cook",
   "quick"
  ],
  "ingredients": [
   "Miracle Whip",
   "honey",
   "yellow mustard",
   "Dijon mustard",
   "brown sugar",
   "lemon juice"
  ],
  "desc": "Sweet, tangy restaurant-style honey mustard. Recipe by G_Bque.",
  "min": 5,
  "by": "Recipe by G_Bque",
  "blurb": "Sweet, tangy restaurant-style honey mustard.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/remoulade-sauce.html",
  "title": "Remoulade Sauce",
  "category": "Sauces",
  "tags": [
   "dip",
   "dipping sauce",
   "Cajun",
   "Creole",
   "seafood sauce",
   "no cook",
   "original"
  ],
  "ingredients": [
   "mayonnaise",
   "dill pickle relish",
   "lemon juice",
   "hot sauce",
   "paprika",
   "Creole seasoning",
   "Worcestershire",
   "garlic powder"
  ],
  "desc": "Tangy, creamy Cajun-style sauce for seafood and fries. A Sam's Table original.",
  "min": 40,
  "by": "A Sam's Table original",
  "blurb": "Tangy, creamy Cajun-style sauce for seafood and fries.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/raising-canes-copycat-sauce.html",
  "title": "Raising Cane's Copycat Sauce",
  "category": "Sauces",
  "tags": [
   "copycat",
   "dipping sauce",
   "chicken tenders",
   "Cane's sauce",
   "no cook",
   "make ahead"
  ],
  "ingredients": [
   "mayonnaise",
   "ketchup",
   "Worcestershire sauce",
   "black pepper",
   "garlic powder",
   "Creole seasoning"
  ],
  "desc": "Tangy, peppery copycat-style dipping sauce for tenders and fries. Recipe by Kari at Southern Bytes.",
  "min": 365,
  "by": "Kari at Southern Bytes",
  "blurb": "Tangy, peppery copycat-style dipping sauce for tenders and fries.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/oven-roasted-corn-on-the-cob.html",
  "title": "Oven-Roasted Corn",
  "category": "Sides",
  "tags": [
   "corn",
   "oven",
   "easy",
   "summer",
   "cookout",
   "vegetarian",
   "no shucking"
  ],
  "ingredients": [
   "corn on the cob",
   "butter",
   "salt",
   "chili",
   "lime",
   "garlic",
   "parmesan",
   "mayo",
   "cotija",
   "chili powder"
  ],
  "desc": "Roast whole ears in the husk, then slide them out silk-free. A Sam's Table original.",
  "min": 40,
  "by": "A Sam's Table original",
  "blurb": "Roast whole ears in the husk, then slide them out silk-free.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/pellet-grill-frozen-chicken-wings.html",
  "title": "Pellet Grill Chicken Wings",
  "category": "Mains",
  "tags": [
   "pellet grill",
   "smoker",
   "wings",
   "frozen",
   "game day",
   "BBQ",
   "chicken"
  ],
  "ingredients": [
   "frozen chicken wings",
   "oil",
   "seasoning",
   "rub",
   "wing sauce"
  ],
  "desc": "Frozen wings straight onto a cold pellet grill, then cranked to 400°F. A Sam's Table original.",
  "min": 65,
  "by": "A Sam's Table original",
  "blurb": "Frozen wings straight onto a cold pellet grill, then cranked to 400°F.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/pellet-grill-smoked-chicken-drumsticks.html",
  "title": "Pellet Grill Smoked Chicken Drumsticks",
  "category": "Mains",
  "tags": [
   "pellet grill",
   "smoker",
   "drumsticks",
   "BBQ",
   "chicken",
   "smoked"
  ],
  "ingredients": [
   "chicken drumsticks",
   "oil",
   "binder",
   "seasoning",
   "rub",
   "BBQ sauce"
  ],
  "desc": "Smoked at 250°F, then finished hot for crispy skin. A Sam's Table original.",
  "img": "images/h-drumsticks-smoker-1.webp",
  "min": 105,
  "by": "A Sam's Table original",
  "blurb": "Smoked at 250°F, then finished hot for crispy skin.",
  "published": "2026-10-14"
 },
 {
  "url": "posts/recipes/slow-cooker-marinara-sauce.html",
  "title": "Slow Cooker Marinara Sauce",
  "category": "Sauces",
  "tags": [
   "slow cooker",
   "crockpot",
   "freezer friendly",
   "meal prep",
   "Italian",
   "vegetarian",
   "pasta sauce"
  ],
  "ingredients": [
   "crushed tomatoes",
   "fire roasted diced tomatoes",
   "garlic",
   "onion",
   "oregano",
   "basil",
   "red pepper flakes",
   "salt",
   "pepper",
   "bay leaves"
  ],
  "desc": "Freezer-friendly marinara that cooks itself. Recipe by Star Anastasia at The Skinnyish Dish.",
  "min": 485,
  "by": "Star Anastasia at The Skinnyish Dish",
  "blurb": "Freezer-friendly marinara that cooks itself.",
  "published": "2026-10-14"
 }
]
