const R=[
["Nonna Fornace","Italian","Downtown","$$",4.7,"🍕",[["Margherita Pizza",14],["Cacio e Pepe",16],["Tiramisu",8]]],
["Tiffin Trails","Indian","Glenwood South","$$",4.8,"🍛",[["Butter Chicken Thali",15],["Masala Dosa",11],["Mango Lassi",5]]],
["Casa Marigold","Mexican","Five Points","$",4.5,"🌮",[["Al Pastor Tacos",12],["Mole Poblano",17],["Churros",7]]],
["Ramen Kaze","Japanese","Warehouse District","$$",4.6,"🍜",[["Tonkotsu Ramen",15],["Gyoza",8],["Matcha Mochi",6]]],
["Habesha Feast","Ethiopian","Cameron Village","$$",4.9,"🫓",[["Doro Wat with Injera",16],["Kitfo",18],["Veggie Combo",14]]],
["Bangkok Alley","Thai","North Hills","$$",4.4,"🍲",[["Pad Kra Pao",14],["Green Curry",15],["Mango Sticky Rice",8]]],
["Seoul Kitchen","Korean","Midtown","$$",4.6,"🥘",[["Bibimbap",14],["Korean Fried Chicken",17],["Kimchi Jjigae",13]]],
["Olive & Ember","Mediterranean","Oakwood","$$",4.5,"🥙",[["Lamb Shawarma",16],["Mezze Board",19],["Baklava",6]]],
["Smoke & Sweet","Southern BBQ","Boylan Heights","$$",4.7,"🍖",[["Pulled Pork Plate",15],["Mac & Cheese",6],["Banana Pudding",6]]],
["Dragon Steam","Chinese","Cary Town","$",4.3,"🥟",[["Soup Dumplings",12],["Dan Dan Noodles",13],["Mapo Tofu",14]]]
].map((r,i)=>({id:i,n:r[0],c:r[1],a:r[2],p:r[3],s:r[4],e:r[5],m:r[6]}));
const AD=["212 Fayetteville St","408 Glenwood Ave","1120 Bagwell Ave","301 S Blount St","2010 Clark Ave","4209 Lassiter Mill Rd","1500 Hillsborough St","615 E Davie St","118 S West St","905 Preston Rd","710 W Main St","916 Broad St","1423 S Tryon St","401 W 9th St","905 W Main St","705 Willard St","112 E 36th St","1515 S Tryon St"];
/* one visual theme per restaurant menu: bg, ink, card, accent, accent2, button text, heading font, pattern */
/* calm menu palettes: page, ink, soft shape, accent, button text, heading font */
const T=[
{bg:"#f4ede1",ink:"#3a2e26",soft:"#e6d7c0",acc:"#9c5b3f",bt:"#fff",font:"Cormorant Garamond"},
{bg:"#f4e3dc",ink:"#43272a",soft:"#ebcfc6",acc:"#a34a4f",bt:"#fff",font:"DM Serif Display"},
{bg:"#f1efe0",ink:"#2f3b2c",soft:"#dfe3c8",acc:"#c0673a",bt:"#fff",font:"Lora"},
{bg:"#f1f1ee",ink:"#222222",soft:"#e0e0da",acc:"#b23a3a",bt:"#fff",font:"Jost"},
{bg:"#efe3d0",ink:"#3b2a1a",soft:"#ddcbab",acc:"#7d6224",bt:"#fff",font:"Lora"},
{bg:"#e9f0eb",ink:"#1f3a33",soft:"#cfe0d6",acc:"#3f7a68",bt:"#fff",font:"DM Serif Display"},
{bg:"#f5f1ee",ink:"#2b2a2a",soft:"#e6dcd6",acc:"#c2564b",bt:"#fff",font:"Jost"},
{bg:"#eaf1f4",ink:"#1f3444",soft:"#d3e2ea",acc:"#3f7c9b",bt:"#fff",font:"Cormorant Garamond"},
{bg:"#24201d",ink:"#efe3d3",soft:"#3a322c",acc:"#d68a4c",bt:"#24201d",font:"DM Serif Display"},
{bg:"#2a2229",ink:"#f0e4dd",soft:"#3b303a",acc:"#d9a77c",bt:"#2a2229",font:"Cormorant Garamond"}];
const DS=[["San Marzano tomato, buffalo mozzarella and fresh basil","Pecorino Romano, black pepper and hand-cut tonnarelli","Espresso-soaked ladyfingers, mascarpone and cocoa"],
["Slow-cooked chicken in tomato butter gravy with basmati rice","Crisp rice crepe with spiced potato, sambar and chutneys","Chilled yogurt drink blended with ripe mango"],
["Marinated pork, pineapple and cilantro on corn tortillas","Chicken in a dark chile and chocolate sauce with rice","Cinnamon sugar churros with warm chocolate"],
["Rich pork broth, chashu, soft egg and scallion","Pan-seared pork dumplings with ponzu","Soft rice cake filled with sweet matcha cream"],
["Spiced chicken stew with a boiled egg, served with injera","Minced beef with mitmita and spiced butter","Lentils, greens and split peas on injera"],
["Stir-fried basil, chili and garlic with a fried egg","Coconut curry with Thai basil and bamboo shoots","Sweet coconut sticky rice with ripe mango"],
["Rice, seasoned vegetables, egg and gochujang","Twice-fried chicken glazed in sweet chili","Aged kimchi stew with tofu and pork"],
["Spiced lamb, garlic sauce and pickles in warm pita","Hummus, baba ganoush, tabbouleh and olives","Layers of filo, pistachio and honey syrup"],
["Twelve-hour smoked pork with slaw and pickles","Sharp cheddar and toasted breadcrumbs","Vanilla wafers, bananas and custard"],
["Delicate dumplings filled with pork and rich broth","Wheat noodles, chili oil, sesame and minced pork","Silken tofu in a spicy fermented bean sauce"]];
const VEG=new Set(["Margherita Pizza","Cacio e Pepe","Tiramisu","Masala Dosa","Mango Lassi","Churros","Matcha Mochi","Veggie Combo","Mango Sticky Rice","Bibimbap","Mezze Board","Baklava","Mac & Cheese","Banana Pudding","Mapo Tofu"]);
const SIDES=[
 ["Seasonal House Salad",9,"Market greens, cucumber, tomato and house vinaigrette",true],
 ["Crispy Potatoes",7,"Golden potatoes with herbs and a house dipping sauce",true],
 ["Chocolate Cake",8,"Rich chocolate cake with a silky cocoa finish",true]
];
const MENU_ADDONS=[
 [["Burrata & Tomato",13,"Creamy burrata, ripe tomatoes, basil and grilled bread",true],["Beef Ragù Pappardelle",21,"Slow-braised beef ragù with wide ribbons of fresh pasta",false],["Chicken Parmigiana",19,"Crisp chicken, tomato sugo and melted mozzarella",false],["Sausage & Peppers Pizza",18,"Roasted peppers, fennel sausage and mozzarella",false]],
 [["Paneer Tikka",15,"Tandoor-charred paneer with peppers and mint chutney",true],["Chicken Biryani",18,"Fragrant basmati rice layered with spiced chicken",false],["Lamb Rogan Josh",21,"Slow-braised lamb in a Kashmiri chile sauce",false],["Tandoori Chicken",19,"Yogurt-marinated chicken roasted with warming spices",false]],
 [["Roasted Poblano Quesadilla",13,"Roasted peppers, Oaxaca cheese and salsa verde",true],["Carne Asada Burrito",17,"Grilled steak, black beans, rice and charred salsa",false],["Chicken Tinga Tostadas",15,"Chipotle-braised chicken on crisp corn tostadas",false],["Camarones a la Diabla",20,"Shrimp in a smoky chile sauce with lime",false]],
 [["Edamame with Sea Salt",7,"Steamed young soybeans with flaky sea salt",true],["Chicken Karaage",12,"Japanese-style fried chicken with lemon",false],["Salmon Teriyaki Don",19,"Glazed salmon over rice with pickled vegetables",false],["Shrimp Tempura",14,"Lightly battered shrimp with tentsuyu dipping sauce",false]],
 [["Shiro Wat",15,"Mild chickpea stew with berbere and aromatic herbs",true],["Tibs",20,"Sautéed beef with onions, rosemary and warm spices",false],["Key Wat",19,"Slow-cooked beef stew in a deep berbere sauce",false],["Awaze Chicken",18,"Spiced chicken sautéed with onions and awaze",false]],
 [["Tofu Pad Thai",16,"Rice noodles, tofu, tamarind and crushed peanuts",true],["Chicken Satay",13,"Grilled chicken skewers with peanut sauce",false],["Pad See Ew with Beef",18,"Wide rice noodles, greens and seared beef",false],["Thai Basil Shrimp",20,"Wok-tossed shrimp with holy basil and chile",false]],
 [["Japchae",15,"Sweet-potato noodles, mushrooms and seasonal vegetables",true],["Bulgogi Beef",21,"Thin-sliced beef marinated in pear and soy",false],["Pork Belly Bossam",22,"Slow-braised pork belly with ssam and pickles",false],["Spicy Pork Bulgogi",19,"Gochujang-marinated pork with scallions",false]],
 [["Falafel Pita",14,"Herb falafel, pickled turnip and tahini",true],["Chicken Shawarma Plate",19,"Spiced chicken, saffron rice and garlic toum",false],["Lamb Kofta",21,"Grilled lamb skewers with yogurt and sumac",false],["Garlic Shrimp Mezze",20,"Sizzling shrimp with lemon, herbs and warm pita",false]],
 [["Smoked Cauliflower",13,"Pit-smoked cauliflower with pepper vinegar",true],["Texas-Style Brisket",23,"Oak-smoked brisket with a peppery bark",false],["Smoked Chicken Quarter",18,"Hickory-smoked chicken with house barbecue sauce",false],["St. Louis Pork Ribs",24,"Slow-smoked pork ribs finished over the coals",false]],
 [["Garlic Bok Choy",12,"Wok-seared greens with garlic and sesame",true],["Char Siu Pork",18,"Cantonese roast pork glazed with honey and five-spice",false],["Beef Chow Fun",19,"Wok-tossed rice noodles with tender beef",false],["Chicken & Shiitake Bao",15,"Steamed buns filled with chicken and shiitake",false]],
 [["Smoked Cauliflower",13,"Pit-smoked cauliflower with pepper vinegar",true],["Texas-Style Brisket",23,"Oak-smoked brisket with a peppery bark",false],["Smoked Chicken Quarter",18,"Hickory-smoked chicken with house barbecue sauce",false],["St. Louis Pork Ribs",24,"Slow-smoked pork ribs finished over the coals",false]],
 [["Lemongrass Tofu Vermicelli",15,"Rice vermicelli, crisp tofu, herbs and pickled vegetables",true],["Bún Bò Huế",19,"Spicy beef and pork broth with thick rice noodles",false],["Shaking Beef",22,"Wok-seared beef with watercress and lime",false],["Grilled Pork Bánh Mì",15,"Lemongrass pork, pickles and cilantro on a crisp baguette",false]],
 [["Avocado & Black Bean Arepa",14,"Griddled corn cake with avocado and seasoned black beans",true],["Pabellón Criollo",19,"Shredded beef, black beans, rice and sweet plantain",false],["Chicken Guasacaca Arepa",16,"Pulled chicken with avocado-herb guasacaca",false],["Carne Mechada Arepa",18,"Slow-braised shredded beef in a corn cake",false]],
 [["Mushroom & Poblano Tacos",14,"Roasted mushrooms, poblano and salsa verde",true],["Barbacoa Quesadilla",18,"Slow-braised beef, Oaxaca cheese and consommé",false],["Pollo Asado Tacos",16,"Citrus-marinated grilled chicken with charred salsa",false],["Baja Fish Tacos",19,"Crisp white fish, cabbage and lime crema",false]],
 [["Tofu & Vegetable Curry",17,"Seasonal vegetables and tofu in coconut green curry",true],["Chicken Pad See Ew",19,"Wide rice noodles, chicken, Chinese broccoli and sweet soy",false],["Thai Basil Beef",21,"Wok-seared beef, holy basil and fresh chile",false],["Shrimp Pad Thai",20,"Rice noodles, shrimp, tamarind and crushed peanuts",false]],
 [["Grilled Corn & Greens",12,"Charred corn, greens and a bright pepper-vinegar dressing",true],["Brisket Burnt Ends",16,"Smoky brisket bites glazed with house barbecue sauce",false],["Pulled Pork Plate",18,"Slow-smoked pork shoulder with two sides",false],["Smoked Turkey Breast",19,"Hickory-smoked turkey with pepper gravy",false]],
 [["Margherita Pizza",17,"San Marzano tomato, mozzarella and fresh basil",true],["Pepperoni & Hot Honey",20,"Crisp pepperoni, mozzarella and local hot honey",false],["White Pie with Spinach",19,"Garlic cream, ricotta, spinach and mozzarella",true],["Calabrian Salami Pizza",20,"Spicy salami, roasted peppers and whipped ricotta",false]],
 [["Kimchi Fried Rice",16,"Wok-fried rice, vegetables and house kimchi",true],["Bulgogi Beef Bowl",21,"Marinated beef, rice, sesame greens and scallions",false],["Dakgalbi",20,"Spicy stir-fried chicken with cabbage and rice cakes",false],["Pork Belly Bossam",22,"Slow-braised pork belly with ssam and pickles",false]],
 [["Crispy Tofu Bánh Mì",14,"Crisp tofu, pickled daikon, cucumber and cilantro",true],["Lemongrass Pork Chops",19,"Grilled pork with scallion oil, rice and pickled vegetables",false],["Caramelized Fish Clay Pot",21,"Vietnamese caramel-braised fish with jasmine rice",false],["Chicken Phở",17,"Rice noodles, chicken, herbs and clear ginger broth",false]]
];
const CITY_MENU_ADDONS=[...MENU_ADDONS.slice(0,10),MENU_ADDONS[18]];
const MORE=[
 {n:"Bull City Kitchen",c:"Southern",a:"Downtown",p:"$$",s:4.7,e:"🍗",city:"Durham",m:[
  ["Smoked Chicken Plate",17,"Smoked chicken, seasonal sides and house sauce",false],
  ["Carolina Pulled Pork",16,"Slow-smoked pork with slaw and tangy vinegar sauce",false],
  ["Pimento Cheese Toast",11,"Sharp pimento cheese on toasted sourdough",true]
 ]},
 {n:"Ninth Street Noodle Co.",c:"Vietnamese",a:"Ninth Street",p:"$",s:4.8,e:"🍜",city:"Durham",m:[
  ["Beef Pho",16,"Rice noodles in slow-simmered beef broth with herbs",false],
  ["Lemongrass Tofu Bowl",14,"Crisp tofu, vermicelli, greens and lemongrass sauce",true],
  ["Fresh Summer Rolls",9,"Rice-paper rolls with herbs, vegetables and peanut dip",true]
 ]},
 {n:"Queen City Arepas",c:"Venezuelan",a:"South End",p:"$",s:4.8,e:"🫓",city:"Charlotte",m:[
  ["Reina Pepiada Arepa",14,"Corn cake filled with chicken, avocado and lime",false],
  ["Black Bean & Plantain Arepa",13,"Sweet plantain, black beans and avocado crema",true],
  ["Yuca Fries",7,"Crisp cassava fries with cilantro-lime sauce",true]
 ]},
 {n:"Rail Trail Tacos",c:"Mexican",a:"South End",p:"$",s:4.6,e:"🌮",city:"Charlotte",m:[
  ["Carne Asada Tacos",15,"Grilled steak, salsa verde and warm corn tortillas",false],
  ["Mushroom Tinga Tacos",13,"Smoky mushrooms, cabbage and avocado",true],
  ["Street Corn",7,"Grilled corn with lime, cotija and chile",true]
 ]},
 {n:"Lemongrass & Lime",c:"Thai",a:"Brightleaf District",p:"$$",s:4.7,e:"🍲",city:"Durham",m:[
  ["Green Papaya Salad",13,"Green papaya, lime, peanuts and fresh herbs",true],
  ["Chicken Panang Curry",19,"Chicken simmered in creamy red curry with kaffir lime",false],
  ["Crispy Pork Basil",20,"Crisp pork, holy basil and garlic chile sauce",false]
 ]},
 {n:"Bull City Smokehouse",c:"Southern BBQ",a:"American Tobacco Campus",p:"$$",s:4.6,e:"🍖",city:"Durham",m:[
  ["Smoked Mushroom Sandwich",15,"Pit-smoked mushrooms, slaw and Carolina sauce",true],
  ["Beef Brisket Plate",24,"Oak-smoked brisket with two house sides",false],
  ["Pulled Chicken Sandwich",17,"Smoked chicken, pickles and pepper vinegar",false]
 ]},
 {n:"Queen City Pizzeria",c:"Italian",a:"NoDa",p:"$$",s:4.8,e:"🍕",city:"Charlotte",m:[
  ["Roasted Mushroom Pizza",18,"Wild mushrooms, fontina and thyme on a blistered crust",true],
  ["Sausage & Fennel Pizza",20,"House sausage, fennel and San Marzano tomato",false],
  ["Chicken Pesto Pizza",19,"Roasted chicken, basil pesto and mozzarella",false]
 ]},
 {n:"South End Seoul",c:"Korean",a:"South End",p:"$$",s:4.7,e:"🥘",city:"Charlotte",m:[
  ["Crispy Tofu Bibimbap",16,"Crisp tofu, seasoned vegetables and gochujang",true],
  ["Bulgogi Rice Bowl",20,"Marinated beef, warm rice and sesame greens",false],
  ["Korean Fried Chicken",19,"Crispy chicken glazed with gochujang honey",false]
 ]}
];
const CITY_ADDITIONS=[
 ["Juniper Table","Italian","Downtown","$$",4.7,"🍝","Durham",0,[["Lemon Ricotta Bucatini",18,"Silky ricotta, lemon zest and toasted breadcrumbs",true],["Braised Short Rib Gnocchi",24,"Potato gnocchi with red-wine short rib ragù",false],["Olive Oil Cake",9,"Tender citrus cake with macerated berries",true]]],
 ["Spice Route Kitchen","Indian","Brightleaf","$$",4.8,"🍛","Durham",1,[["Chana Saag",16,"Chickpeas and spinach simmered with ginger and garam masala",true],["Goan Coconut Fish Curry",22,"Local fish in a bright coconut and kokum curry",false],["Tandoori Chicken Wings",15,"Yogurt-marinated wings charred in the tandoor",false]]],
 ["Tortilla & Timber","Mexican","Downtown","$",4.6,"🌮","Durham",2,[["Sweet Potato Mole Enchiladas",17,"Roasted sweet potato, mole negro and sesame",true],["Carnitas Street Tacos",15,"Slow-braised pork, onion and cilantro on corn tortillas",false],["Chile Relleno",16,"Roasted poblano filled with queso and tomato salsa",true]]],
 ["Pit & Pine BBQ","Southern BBQ","Old North Durham","$$",4.7,"🍖","Durham",8,[["Smoked Jackfruit Plate",17,"Pepper-smoked jackfruit, slaw and vinegar sauce",true],["Carolina Pulled Pork",18,"Hickory pork shoulder with hushpuppies and slaw",false],["Burnt-End Mac Bowl",19,"Smoky brisket ends over creamy cheddar macaroni",false]]],
 ["Miso House","Japanese","Ninth Street","$$",4.8,"🍜","Durham",3,[["Miso Butter Corn Ramen",17,"Creamy miso broth, sweet corn and scallion oil",true],["Chicken Katsu Curry",19,"Crisp chicken cutlet with Japanese curry and rice",false],["Salmon Ochazuke",20,"Seared salmon over rice with warm green tea broth",false]]],
 ["Olive Branch Kitchen","Mediterranean","American Tobacco Campus","$$",4.6,"🥙","Durham",7,[["Sumac Roasted Carrots",13,"Whipped labneh, pistachio and fresh dill",true],["Lamb Kefta Plate",22,"Charcoal-grilled lamb, herbed rice and toum",false],["Chicken Souvlaki",19,"Lemon-oregano chicken with warm pita and tzatziki",false]]],
 ["Saffron Spoon","Thai","NoDa","$$",4.7,"🍲","Charlotte",5,[["Green Curry Eggplant",17,"Thai eggplant, basil and coconut green curry",true],["Crispy Duck Panang",24,"Tender duck in rich Panang curry with kaffir lime",false],["Grilled Pork Skewers",16,"Charred marinated pork with sticky rice",false]]],
 ["NoDa Forno","Italian","NoDa","$$",4.8,"🍕","Charlotte",0,[["Roasted Garlic Cavatelli",19,"House pasta, roasted garlic, pecorino and parsley",true],["Sunday Sausage Ragu",22,"Fennel sausage slowly braised in tomato and wine",false],["Chicken Milanese",21,"Crisp chicken cutlet with lemon and arugula",false]]],
 ["Calle Sol Taqueria","Mexican","Plaza Midwood","$",4.6,"🌮","Charlotte",2,[["Crispy Cauliflower Tacos",14,"Chile-roasted cauliflower, salsa macha and lime",true],["Birria Quesatacos",17,"Slow-braised beef, melted cheese and consommé",false],["Chicken Tinga Bowl",16,"Chipotle chicken, black beans, rice and avocado",false]]],
 ["Carolina Coalhouse","Southern BBQ","South End","$$",4.7,"🍗","Charlotte",8,[["Pit-Roasted Sweet Potato",13,"Smoked sweet potato with whipped sorghum butter",true],["Pulled Pork Sandwich",17,"Vinegar-sauced pork, pickles and soft brioche",false],["Smoked Turkey Platter",20,"Oak-smoked turkey, cornbread and two sides",false]]],
 ["Pho & Basil","Vietnamese","Dilworth","$",4.8,"🍜","Charlotte",10,[["Lemongrass Tofu Phở",16,"Rice noodles, tofu, herbs and fragrant vegetable broth",true],["Bún Bò Huế",19,"Spicy beef and pork noodle soup with lemongrass",false],["Grilled Pork Vermicelli",17,"Vermicelli, charred pork, herbs and nước chấm",false]]],
 ["Cardamom Courtyard","Indian","Uptown","$$",4.7,"🍛","Charlotte",1,[["Paneer Makhani",18,"Tandoor-seared paneer in a buttery tomato sauce",true],["Hyderabadi Lamb Biryani",23,"Fragrant basmati layered with spiced lamb",false],["Chicken Chettinad",20,"Peppery South Indian chicken curry with curry leaves",false]]],
 ["Tamarind & Thyme","Indian","Waverly","$$",4.8,"🍛","Cary",1,[["Aloo Gobi",16,"Cauliflower and potatoes with cumin and fresh ginger",true],["Chicken Korma",20,"Tender chicken in a cashew and cardamom sauce",false],["Lamb Seekh Kebab",22,"Charred spiced lamb with mint chutney",false]]],
 ["Seoul Garden","Korean","Park West","$$",4.7,"🥘","Cary",6,[["Crispy Mushroom Japchae",16,"Glass noodles, shiitake and seasonal vegetables",true],["Galbi Short Ribs",25,"Grilled marinated beef short ribs with rice",false],["Spicy Chicken Bibimbap",19,"Gochujang chicken, vegetables and a sunny egg",false]]],
 ["Jade Lantern","Chinese","Downtown Cary","$",4.6,"🥟","Cary",9,[["Mapo Eggplant",16,"Silky eggplant in a fragrant Sichuan pepper sauce",true],["Five-Spice Roast Duck",24,"Crisp-skinned duck with pancakes and plum sauce",false],["Pork Soup Dumplings",14,"Steamed dumplings filled with seasoned pork broth",false]]],
 ["Bangkok Basil","Thai","Parkside","$$",4.7,"🍲","Cary",5,[["Crispy Tofu Larb",15,"Herbed tofu, toasted rice and lime in lettuce cups",true],["Massaman Beef Curry",21,"Slow-braised beef, potatoes and roasted peanuts",false],["Garlic Pepper Shrimp",20,"Wok-seared shrimp with garlic, pepper and jasmine rice",false]]],
 ["Kumo Kitchen","Japanese","Preston","$$",4.8,"🍣","Cary",3,[["Mushroom Tempura Udon",17,"Chewy udon, crisp mushrooms and kombu broth",true],["Chicken Teriyaki Donburi",19,"Grilled chicken, glossy teriyaki and steamed rice",false],["Salmon Avocado Roll",18,"Fresh salmon, avocado and seasoned sushi rice",false]]],
 ["Olive Grove Table","Mediterranean","Waverly Place","$$",4.6,"🥗","Cary",7,[["Crispy Halloumi Plate",16,"Grilled halloumi, tomato, cucumber and mint",true],["Beef Kofta Pita",19,"Spiced beef, pickled onion and garlic yogurt",false],["Lemon Chicken Orzo",20,"Roasted chicken, orzo, herbs and crumbled feta",false]]],
 ["Pasta & Pine","Italian","Crossroads","$$",4.7,"🍝","Cary",0,[["Wild Mushroom Risotto",20,"Creamy arborio rice, roasted mushrooms and thyme",true],["Spicy Calabrian Rigatoni",19,"Tomato, Calabrian chile and aged pecorino",true],["Braised Pork Ragù",22,"Slow-cooked pork shoulder over fresh pappardelle",false]]],
 ["Masa Verde","Mexican","Cary Towne Center","$",4.6,"🌮","Cary",2,[["Black Bean Tamales",15,"House masa, black beans and salsa roja",true],["Carne Asada Plate",21,"Grilled steak, charred scallions and rice",false],["Cochinita Pibil",19,"Achiote-marinated pork with pickled red onion",false]]],
 ["Oak & Ember Smokehouse","Southern BBQ","Fenton","$$",4.8,"🍖","Cary",8,[["Smoked Portobello Plate",16,"Oak-smoked mushrooms, slaw and Carolina pepper sauce",true],["Beef Brisket Sandwich",21,"Sliced brisket, pickles and house barbecue sauce",false],["Smoked Chicken Thighs",19,"Hickory chicken with cornbread and collard greens",false]]],
 ["Saigon Street Pho","Vietnamese","Downtown Cary","$",4.7,"🍜","Cary",10,[["Tofu Summer Noodle Bowl",15,"Rice noodles, crispy tofu, mint and peanut-lime dressing",true],["Rare Steak Phở",18,"Thin-sliced steak, rice noodles and aromatic broth",false],["Crispy Pork Bánh Mì",16,"Roast pork, pickled vegetables and cilantro",false]]],
 ["Luna Pasta House","Italian","Franklin Street","$$",4.7,"🍝","Chapel Hill",0,[["Brown Butter Sage Ravioli",19,"Ricotta ravioli with brown butter and crisp sage",true],["Beef Braciole",24,"Rolled beef braised in tomato with parmesan",false],["Chicken Piccata",21,"Pan-seared chicken, capers and lemon butter",false]]],
 ["Salsa Roja Cantina","Mexican","Carrboro","$",4.6,"🌮","Chapel Hill",2,[["Poblano Corn Enchiladas",16,"Roasted poblano, sweet corn and tomatillo salsa",true],["Barbacoa Burrito",18,"Slow-braised beef, rice, beans and salsa roja",false],["Cochinita Pibil Torta",17,"Achiote-braised pork, pickled onion and black beans on a toasted roll",false]]],
 ["Lotus Wok","Thai","Eastgate","$$",4.7,"🍲","Chapel Hill",5,[["Basil Tofu Stir-Fry",16,"Crisp tofu, holy basil and seasonal vegetables",true],["Northern Thai Khao Soi",20,"Curry broth, egg noodles and tender chicken",false],["Grilled Beef Crying Tiger",22,"Charred steak with spicy lime dipping sauce",false]]],
 ["Umami Ramen","Japanese","University Place","$$",4.8,"🍜","Chapel Hill",3,[["Sesame Shoyu Ramen",17,"Soy broth, roasted sesame, greens and bamboo shoots",true],["Tonkotsu Chashu Ramen",19,"Pork-bone broth, braised pork and soft egg",false],["Chicken Nanban",18,"Crisp chicken with tangy tartar and rice",false]]],
 ["Blue Oak Barbecue","Southern BBQ","Carrboro","$$",4.8,"🍗","Chapel Hill",8,[["Smoked Acorn Squash",15,"Pit-roasted squash with maple chile glaze",true],["Texas Brisket Plate",24,"Pepper-crusted brisket with slaw and two sides",false],["Pulled Pork Nachos",18,"Smoked pork, queso, pickled jalapeño and chips",false]]],
 ["Olive & Feta","Mediterranean","Franklin Street","$$",4.6,"🥙","Chapel Hill",7,[["Roasted Cauliflower Shawarma",16,"Warm spices, tahini, herbs and toasted pita",true],["Chicken Souvlaki Platter",21,"Grilled chicken, lemon potatoes and tzatziki",false],["Lamb Moussaka",23,"Layered eggplant, lamb ragù and béchamel",false]]],
 ["Masala Yard","Indian","Carrboro","$$",4.7,"🍛","Chapel Hill",1,[["Baingan Bharta",16,"Fire-roasted eggplant, tomato and fresh cilantro",true],["Chicken Tikka Masala",20,"Charcoal-grilled chicken in creamy tomato curry",false],["Lamb Saag",22,"Tender lamb simmered with spinach and warming spices",false]]],
 ["Seoulful Bowl","Korean","University Mall","$$",4.7,"🥘","Chapel Hill",6,[["Crispy Tofu Kimbap",15,"Seasoned rice, vegetables and crisp tofu in seaweed",true],["Bulgogi Lettuce Wraps",21,"Sweet-savory beef, rice and fresh lettuce cups",false],["Soy Garlic Chicken",19,"Crispy chicken glazed with soy, garlic and sesame",false]]],
 ["Wok & Willow","Chinese","Meadowmont","$",4.6,"🥟","Chapel Hill",9,[["Sichuan Dry-Fried Green Beans",14,"Crisp green beans, garlic and toasted Sichuan pepper",true],["Beef and Broccoli",19,"Wok-seared beef, broccoli and ginger soy glaze",false],["Peking Duck Bao",20,"Roast duck, scallion and hoisin in steamed buns",false]]],
 ["Little Saigon Table","Vietnamese","Carrboro","$",4.8,"🥢","Chapel Hill",10,[["Crispy Tofu Bún",15,"Rice vermicelli, tofu, herbs and pickled carrot",true],["Bò Kho Beef Stew",19,"Slow-braised beef, star anise and warm baguette",false],["Grilled Lemongrass Chicken",18,"Charred chicken, broken rice and nước chấm",false]]]
].map(([n,c,a,p,s,e,city,menuKey,m])=>({n,c,a,p,s,e,city,menuKey,m}));
MORE.push(...CITY_ADDITIONS);
MORE.forEach((r,i)=>{r.id=10+i;R.push(r)});
R.forEach((r,i)=>{
 r.city=r.city||"Raleigh";
 const addons=r.menuKey===undefined?MENU_ADDONS[i]||[]:CITY_MENU_ADDONS[r.menuKey]||[];
 r.m=[...r.m.map(m=>[m[0],m[1],m[2]||DS[i]?.[r.m.indexOf(m)]||"A house favorite made with fresh ingredients",m[3]??VEG.has(m[0])]),...addons,...SIDES];
});
const RESTAURANT_PHOTOS=[
 "photo-1550966871-3ed3cdb5ed0c",
 "photo-1517248135467-4c7edcad34c4",
 "photo-1559339352-11d035aa65de",
 "photo-1555396273-367ea4eb4db5",
 "photo-1414235077428-338989a2e8c0",
 "photo-1540189549336-e6e99c3679fe",
 "photo-1563245372-f21724e3856d",
 "photo-1512621776951-a57141f2eefd",
 "photo-1529692236671-f1f6cf9683ba",
 "photo-1574071318508-1cdbab80d002",
 "photo-1544025162-d76694265947",
 "photo-1547592180-85f173990554",
 "photo-1565299507177-b0ac66763828",
 "photo-1593560708920-61dd98c46a4e",
 "photo-1551183053-bf91a1d81141",
 "photo-1546549032-9571cd6b27df",
 "photo-1603894584373-5ac82b2ae398",
 "photo-1567337710282-00832b415979",
 "photo-1585937421612-70a008356fbe",
 "photo-1555126634-323283e090fa",
 "photo-1569718212165-3a8278d5f624",
 "photo-1601050690597-df0568f70950",
 "photo-1578985545062-69928b1d9587",
 "photo-1488477181946-6428a0291777",
 "photo-1544145945-f90425340c7e",
 "photo-1555939594-58d7cb561ad1",
 "photo-1546069901-ba9599a7e63c",
 "photo-1513104890138-7c749659a591",
 "photo-1604382355076-af4b0eb60143",
 "photo-1565299624946-b28f40a0ae38",
 "photo-1529042410759-befb1204b468",
 "photo-1515377905703-c4788e51af15",
 "photo-1504674900247-0877df9cc836",
 "photo-1515003197210-e0cd71810b5f",
 "photo-1521017432531-fbd92d768814",
 "photo-1504754524776-8f4f37790ca0",
 "photo-1473093295043-cdd812d0e601",
 "photo-1432139555190-58524dae6a55",
 "photo-1466978913421-dad2ebd01d17",
 "photo-1498654896293-37aacf113fd9",
 "photo-1511690743698-d9d85f2fbf38",
 "photo-1528605248644-14dd04022da1",
 "photo-1552566626-52f8b828add9",
 "photo-1495474472287-4d71bcdd2085",
 "photo-1500530855697-b586d89ba3ee",
 "photo-1528712306091-ed0763094c98",
 "photo-1464346303505-28f6684d7f0b",
 "photo-1506464519650-86ab6e89b0e7",
 "photo-1496377263444-052d30527f3d"
];
const restaurantPhotoForIndex=index=>RESTAURANT_PHOTOS[(index*7+3)%RESTAURANT_PHOTOS.length];
const SCENES=[
 ["wood-fired pizzeria","A little Italy, right around the corner.","Hand-stretched dough, blistered crusts and long-table evenings."],
 ["Indian supper club","Big-hearted Indian cooking.","Slow-simmered favorites, fragrant spices and a little something sweet."],
 ["neighborhood taqueria","A bright, lively taqueria.","Smoky chiles, fresh tortillas and the best kind of messy lunch."],
 ["late-night ramen bar","A bowl worth slowing down for.","Long-simmered broth, springy noodles and a seat at the counter."],
 ["Ethiopian sharing table","Gather close. Pass the injera.","A generous spread of slow-cooked stews, lentils and warm spice."],
 ["Bangkok street-food kitchen","A little heat, a lot of flavor.","Fresh herbs, wok-fired favorites and sweet mango to finish."],
 ["Korean comfort kitchen","Comfort food with a Korean kick.","Sizzling rice bowls, deep savory flavor and a little crunch."],
 ["Mediterranean mezze house","Make room for one more plate.","Olive oil, bright herbs, warm bread and a table made for sharing."],
 ["Carolina smokehouse","Low and slow, Carolina style.","Smoky favorites, familiar sides and something sweet after."],
 ["Chinese dumpling house","Folded by hand. Made to share.","Steamy baskets, silky noodles and the comfort of a familiar table."],
 ["Durham smokehouse","Bull City barbecue, low and slow.","Smoked favorites, Carolina sides and room to stay a while."],
 ["Ninth Street noodle shop","A warm bowl on Ninth Street.","Bright herbs, fragrant broth and noodles made for a long lunch."],
 ["Queen City arepera","Venezuelan comfort, made by hand.","Golden corn cakes, slow-cooked fillings and a little taste of home."],
 ["South End taco room","Tacos, salsa and one more round.","Fresh tortillas, smoky fillings and bright, punchy salsas."]
].map(([type,headline,story], index)=>({type,headline,story,photo:restaurantPhotoForIndex(index)}));
SCENES.push(
 {...SCENES[5],type:"Durham Thai kitchen",headline:"A little heat, a lot of heart.",story:"Fresh herbs, wok-fired favorites and bright, fragrant curries.",photo:restaurantPhotoForIndex(18)},
 {...SCENES[8],type:"Bull City smokehouse",headline:"Smoke, slow time and Carolina sides.",story:"Fire-kissed comfort with a little Durham character.",photo:restaurantPhotoForIndex(19)},
 {...SCENES[0],type:"NoDa neighborhood pizzeria",headline:"A Charlotte table, straight from the oven.",story:"Blistered crusts, local ingredients and easygoing Italian favorites.",photo:restaurantPhotoForIndex(20)},
 {...SCENES[6],type:"Korean comfort kitchen",headline:"A little Seoul in South End.",story:"Savory rice bowls, crisp bites and the pleasure of sharing.",photo:restaurantPhotoForIndex(21)}
);
const FOOD_PHOTOS={
 chinese:["photo-1563245372-f21724e3856d","photo-1569718212165-3a8278d5f624","photo-1555126634-323283e090fa"],
 pizza:["photo-1574071318508-1cdbab80d002","photo-1604382355076-af4b0eb60143","photo-1593560708920-61dd98c46a4e"],
 pasta:["photo-1551183053-bf91a1d81141","photo-1546549032-9571cd6b27df","photo-1513104890138-7c749659a591"],
 curry:["photo-1603894584373-5ac82b2ae398","photo-1567337710282-00832b415979","photo-1585937421612-70a008356fbe"],
 taco:["photo-1565299507177-b0ac66763828","photo-1593560708920-61dd98c46a4e","photo-1565299624946-b28f40a0ae38"],
 noodle:["photo-1555126634-323283e090fa","photo-1569718212165-3a8278d5f624","photo-1547592180-85f173990554"],
 dumpling:["photo-1563245372-f21724e3856d","photo-1601050690597-df0568f70950","photo-1555126634-323283e090fa"],
 greens:["photo-1512621776951-a57141f2eefd","photo-1540189549336-e6e99c3679fe","photo-1546069901-ba9599a7e63c"],
 bbq:["photo-1544025162-d76694265947","photo-1555939594-58d7cb561ad1","photo-1529692236671-f1f6cf9683ba"],
 dessert:["photo-1578985545062-69928b1d9587","photo-1488477181946-6428a0291777","photo-1565958011703-44f9829ba187"],
 drink:["photo-1544145945-f90425340c7e","photo-1488477181946-6428a0291777","photo-1565958011703-44f9829ba187"]
};
const RESTAURANT_PHOTOS_BY_CUISINE={
 "Italian":[...FOOD_PHOTOS.pizza,...FOOD_PHOTOS.pasta,...FOOD_PHOTOS.dessert],
 "Indian":[...FOOD_PHOTOS.curry,"photo-1728910156510-77488f19b152"],
 "Mexican":[...FOOD_PHOTOS.taco,"photo-1599974579688-8dbdd335c77f","photo-1565299585323-38d6b0865b47"],
 "Japanese":[...FOOD_PHOTOS.noodle,...FOOD_PHOTOS.dumpling],
 "Ethiopian":[],
 "Thai":["photo-1569718212165-3a8278d5f624","photo-1574484284002-952d92456975","photo-1540189549336-e6e99c3679fe","photo-1585937421612-70a008356fbe"],
 "Korean":["photo-1553163147-622ab57be1c7","photo-1590301157890-4810ed352733","photo-1600289031464-74d374b64991"],
 "Mediterranean":[...FOOD_PHOTOS.greens],
 "Southern BBQ":[...FOOD_PHOTOS.bbq,"photo-1555939594-58d7cb561ad1","photo-1508615263227-c5d58c1e5821"],
 "Southern":[...FOOD_PHOTOS.bbq,"photo-1555939594-58d7cb561ad1","photo-1508615263227-c5d58c1e5821"],
 "Chinese":[...FOOD_PHOTOS.chinese,...FOOD_PHOTOS.dumpling],
 "Vietnamese":[...FOOD_PHOTOS.noodle],
 "Venezuelan":[]
};
const PREMIUM_RESTAURANT_PHOTOS=[
 "photo-1550966871-3ed3cdb5ed0c",
 "photo-1517248135467-4c7edcad34c4",
 "photo-1559339352-11d035aa65de",
 "photo-1555396273-367ea4eb4db5",
 "photo-1414235077428-338989a2e8c0",
 "photo-1552566626-52f8b828add9",
 "photo-1521017432531-fbd92d768814",
 "photo-1528605248644-14dd04022da1",
 "photo-1535938995-b63df88b6c18",
 "photo-1578474846511-04ba529f0b88",
 "photo-1590846406792-0adc7f938f1d",
 "photo-1652195960911-c9f55224bd89",
 "photo-1549488344-1f9b8d2bd1f3",
 "photo-1695094411862-0e047fbddcb1",
 "photo-1469234496837-d0101f54be3e",
 "photo-1525193612562-0ec53b0e5d7c",
 "photo-1666032119084-82351976a922",
 "photo-1727352037068-9091d4789738",
 "photo-1723744910051-da35a92321af",
 "photo-1782983595134-13e7b069545d",
 "photo-1756397481872-ed981ef72a51",
 "photo-1776993298456-98c71c0e177e",
 "photo-1782983595342-5c4c2f36d108",
 "photo-1535938995-b63df88b6c18",
 "photo-1590660105340-840e6929412e"
];
const assignedRestaurantPhotos=new Set();
function restaurantPhotoFor(r){
 const candidates=[
  ...(RESTAURANT_PHOTOS_BY_CUISINE[r.c]||[]),
  ...PREMIUM_RESTAURANT_PHOTOS
 ];
 const photo=candidates.find(id=>!assignedRestaurantPhotos.has(id));
 if(!photo)throw new Error(`No unique restaurant image is available for ${r.n}.`);
 assignedRestaurantPhotos.add(photo);
 return photo;
}
const FOOD_STYLE=["pizza","curry","taco","noodle","greens","noodle","dumpling","greens","bbq","dumpling","bbq","noodle","taco","taco","curry","bbq","pizza","dumpling"];
const STYLE_BY_MENU=["pizza","curry","taco","noodle","greens","curry","dumpling","greens","bbq","dumpling","noodle"];
R.forEach((r,i)=>{
 const menuKey=r.menuKey??i,sceneTemplate=SCENES[menuKey===10?11:menuKey]||SCENES[0];
 const photo=restaurantPhotoFor(r);
 r.scene={...(SCENES[i]||sceneTemplate),type:(SCENES[i]||sceneTemplate).type||`${r.c} neighborhood kitchen`,headline:(SCENES[i]||sceneTemplate).headline||`A neighborhood table in ${r.city}.`,story:(SCENES[i]||sceneTemplate).story||`Locally loved ${r.c.toLowerCase()} favorites, made for sharing.`,photo};
 r.foodStyle=FOOD_STYLE[i]||STYLE_BY_MENU[menuKey]||"greens";
});
function imageUrl(id,width){return`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`}
function dishPhoto(r,dish,index){
 const n=dish.toLowerCase(),group=/cake|tiramisu|churro|baklava|pudding|mochi|dessert|chocolate|sweet|sticky rice/.test(n)?"dessert":/lassi|lemonade|drink|smoothie/.test(n)?"drink":/pizza|margherita/.test(n)?"pizza":/pasta|cacio|tonnarelli/.test(n)?"pasta":/taco|arepa|plantain|corn cake/.test(n)?"taco":/noodle|pho|ramen|vermicelli/.test(n)?"noodle":/curry|thali|dosa|lentil|injera|stew|masala|pad kra pao/.test(n)?"curry":/dumpling|gyoza|roll|wonton|mapo tofu/.test(n)?"dumpling":/salad|vegetable|veggie|greens|mezze|hummus|falafel|tofu|rice|potato|soup|toast|cheese/.test(n)?"greens":/pork|chicken|beef|lamb|steak|meat|smoked|pulled|carne|kitfo|doro/.test(n)?"bbq":r.foodStyle;
 const cuisineGroup=r.c==="Chinese"?"chinese":null;
 const photos=FOOD_PHOTOS[cuisineGroup||group]||FOOD_PHOTOS[r.foodStyle];
 return imageUrl(photos[(index+(r.id%photos.length))%photos.length],520)
}
const LV=[["Beginner",1],["Novice",5],["Explorer",10],["Gourmet",15],["Connoisseur",20],["Legend",25]];
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* Prototype storage only. Replace with FastAPI auth (hashed passwords, JWT) + MongoDB in production. */
let users=ld("nomo_users",{}),rests=ld("nomo_rests",{}),res=ld("nomo_res",[]),cart=ld("nomo_cart",{rid:null,items:{}}),me=ld("nomo_me",null),rme=ld("nomo_rme",null),cuisine="All",city="All",cur=null,mode="in",tt;
let posts=ld("nomo_posts",[
{id:1,u:"Priya S.",r:"Tiffin Trails",d:"Masala Dosa",t:"Crackly edges and the chutneys are unreal.",by:[],b:14,re:[{u:"Marcus",t:"Adding this to my roadmap."}]},
{id:2,u:"Marcus T.",r:"Habesha Feast",d:"Kitfo",t:"Ask for it mild first. Worth the detour.",by:[],b:9,re:[]},
{id:3,u:"Jules A.",r:"Ramen Kaze",d:"Tonkotsu Ramen",t:"Broth tastes like it simmered for days.",by:[],b:21,re:[]}]);
const U=()=>me&&users[me],toast=m=>{const t=$("ts");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2600)};
const lvl=n=>LV.reduce((a,l,k)=>n>=l[1]?k:a,-1);
async function hash(s){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return btoa(s)}}

/* theme */
function theme(t){document.documentElement.dataset.theme=t;$("th").textContent=t==="dark"?"☀️":"🌙";sv("nomo_theme",t)}
$("th").onclick=()=>{theme(document.documentElement.dataset.theme==="dark"?"light":"dark");if($("v-menu")?.firstElementChild)menuPage();if($("v-explore"))explore()};
theme(ld("nomo_theme",matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));

/* account menu */
function menu(){
 const u=U(),r=rests[rme];
 const badge=(name)=>String(name||"N").split(/\s+/).map(x=>x[0]).slice(0,2).join("").toUpperCase();
 $("um").innerHTML=r?`<div class="account-card"><span class="account-avatar">${esc(badge(r.n))}</span><div><b>${esc(r.n)}</b><small>PARTNER ACCOUNT · ${esc(r.code)}</small></div></div><span class="account-divider"></span><button data-a="dash"><span>Restaurant dashboard</span><i aria-hidden="true">↗</i></button><button data-a="out" class="account-signout"><span>Sign out</span><i aria-hidden="true">→</i></button>`:u?`<div class="account-card"><span class="account-avatar">${esc(badge(u.fn+" "+u.ln))}</span><div><b>${esc(u.fn)} ${esc(u.ln)}</b><small>${esc(u.email)}</small></div></div><span class="account-divider"></span><button data-a="set"><span>Settings</span><i aria-hidden="true">↗</i></button><button data-a="out" class="account-signout"><span>Sign out</span><i aria-hidden="true">→</i></button>`:`<div class="account-card account-guest"><span class="account-avatar">N</span><div><b>Your nomo account</b><small>Not signed in</small></div></div><span class="account-divider"></span><button data-a="in"><span>Log in</span><i aria-hidden="true">→</i></button><button data-a="up"><span>Create an account</span><i aria-hidden="true">→</i></button>`}
$("ub").onclick=e=>{e.stopPropagation();menu();$("um").classList.toggle("open")};
addEventListener("click",()=>$("um").classList.remove("open"));
$("um").onclick=e=>{const a=e.target.dataset.a;if(!a)return;if(a==="set")location.href="profile.html";else if(a==="dash")location.href="dash.html";else if(a==="out"){me=null;rme=null;sv("nomo_me",null);sv("nomo_rme",null);location.reload()}else auth(a,"c")};

/* auth: customer or restaurant */
let role="c";
function auth(m,r){if(r)role=r;mode=m;if(!$("ad"))return;const dialog=$("ad");dialog.classList.add("auth-dialog");$("ae").textContent="";
 let head=$("auth-heading");
 if(!head){head=document.createElement("header");head.className="auth-heading";head.innerHTML='<span class="auth-mark" aria-hidden="true">n.</span><span class="auth-kicker"></span><h2></h2><p></p>';head.id="auth-heading";dialog.insertBefore(head,dialog.firstChild)}
 const title=role==="r"?(m==="in"?"Welcome back.":"Bring your table to nomo."):(m==="in"?"Welcome back.":"Come hungry.");
 head.querySelector(".auth-kicker").textContent=role==="r"?"FOR RESTAURANT PARTNERS":"A PLACE AT THE TABLE";
 head.querySelector("h2").textContent=title;
 head.querySelector("p").textContent=role==="r"?(m==="in"?"Sign in to manage your restaurant profile and reservations.":"Create your restaurant partner account to join our local dining guide."):(m==="in"?"Sign in to keep your food passport and favorite finds close.":"Create an account to collect stamps and share your favorite finds.");
 document.querySelectorAll("#rl .chip").forEach(c=>{c.classList.toggle("on",c.dataset.role===role);c.textContent=c.dataset.role==="c"?"DINERS":"RESTAURANT PARTNERS"});
 document.querySelectorAll("#mt .chip").forEach(c=>{c.classList.toggle("on",c.dataset.m===m);c.textContent=c.dataset.m==="in"?"LOG IN":"CREATE ACCOUNT"});
 $("as").textContent=m==="in"?"Log in":"Create account";
 const f=(id,l,t="text",x="")=>`<div class="${x}"><label for="${id}">${l}</label><input id="${id}" type="${t}" autocomplete="off"></div>`,pw=f("pw","Password (6+ characters)","password","full");let h;
 if(role==="c")h=(m==="up"?f("fn","First name")+f("ln","Last name")+f("ag","Age","number")+`<div><label for="gn">Gender</label><select id="gn"><option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option></select></div>`+f("co","Country of residence","text","full"):"")+f("em","Email","email","full")+pw;
 else h=m==="up"?f("rn","Restaurant name","text","full")+f("rc","Restaurant code (your unique ID)")+`<div><label for="rcu">Cuisine type</label><select id="rcu">${[...new Set(R.map(r=>r.c))].map(c=>`<option>${c}</option>`).join("")}<option>Other</option></select></div>`+f("ra","Address","text","full")+f("rp","Phone","tel")+f("ro","Owner or manager")+f("em","Business email","email","full")+pw:f("rc","Restaurant code","text","full")+pw;
 $("af").innerHTML=h;if(!$("ad").open)$("ad").showModal()}
document.querySelectorAll("#rl .chip").forEach(c=>c.onclick=()=>auth(mode,c.dataset.role));
document.querySelectorAll("#mt .chip").forEach(c=>c.onclick=()=>auth(c.dataset.m));$("ax").onclick=()=>$("ad").close();
$("as").onclick=async()=>{const v=id=>($(id)?.value||"").trim(),e=$("ae");
 if($("pw").value.length<6)return e.textContent="Password needs at least 6 characters.";
 const h=await hash($("pw").value),ok=/^\S+@\S+\.\S+$/;
 if(role==="r"){const c=v("rc").toUpperCase();if(!c)return e.textContent="Enter your restaurant code.";
  if(mode==="in"){if(!rests[c]||rests[c].h!==h)return e.textContent="Restaurant code or password is incorrect."}
  else{const em=v("em").toLowerCase();if(rests[c])return e.textContent="That restaurant code is already registered.";
   if(!v("rn")||!v("ra")||!v("ro")||!ok.test(em))return e.textContent="Fill in name, address, owner and a valid email.";
   rests[c]={code:c,n:v("rn"),cu:$("rcu").value,ad:v("ra"),ph:v("rp"),ow:v("ro"),email:em,h};sv("nomo_rests",rests)}
  rme=c;me=null;sv("nomo_rme",c);sv("nomo_me",null);sv("nomo_welcome",rests[c].n+"!");location.href="dash.html";return}
 const em=v("em").toLowerCase();if(!ok.test(em))return e.textContent="Enter a valid email address.";
 if(mode==="in"){if(!users[em]||users[em].h!==h)return e.textContent="Email or password is incorrect."}
 else{if(users[em])return e.textContent="That email already has an account. Log in instead.";
  if(!v("fn")||!v("ln")||!v("co")||!(+v("ag")>0))return e.textContent="Fill in your name, age and country.";
  users[em]={fn:v("fn"),ln:v("ln"),ag:+v("ag"),gn:$("gn").value,co:v("co"),email:em,h,st:[],no:"NM"+Math.floor(1e6+Math.random()*9e6),iss:new Date().toLocaleDateString()};sv("nomo_users",users)}
 me=em;rme=null;sv("nomo_me",em);sv("nomo_rme",null);$("ad").close();location.reload()};
$("cta")?.addEventListener("click",()=>U()?location.href="explore.html":auth("up","c"));

/* explore */
function setupCityPicker(){
 const picker=$("city-picker");
 if(!picker||picker.dataset.ready)return;
 picker.dataset.ready="1";
 const trigger=$("city-trigger"),options=$("city-options");
 const cities=["All","Raleigh","Durham","Charlotte","Cary","Chapel Hill"];
 const labels=["All cities",...cities.slice(1).map(name=>`${name}, NC`)];
 const close=focusTrigger=>{
  picker.classList.remove("open");
  trigger.setAttribute("aria-expanded","false");
  if(focusTrigger)trigger.focus();
 };
 const open=()=>{
  picker.classList.add("open");
  trigger.setAttribute("aria-expanded","true");
  options.querySelector(`[data-city="${cities.indexOf(city)}"]`)?.focus();
 };
 const render=()=>{
  const selected=cities.indexOf(city);
  $("city-label").textContent=labels[selected<0?0:selected];
  options.innerHTML=cities.map((name,index)=>`<button class="city-option ${index===selected?"selected":""}" type="button" role="option" id="city-option-${index}" data-city="${index}" aria-selected="${index===selected}"><span>${esc(labels[index])}</span><i aria-hidden="true">${index===selected?"✓":""}</i></button>`).join("");
 };
 const select=index=>{
  city=cities[index];
  close(false);
  explore();
  trigger.focus();
 };
 trigger.addEventListener("click",()=>picker.classList.contains("open")?close(false):open());
 trigger.addEventListener("keydown",e=>{
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){
   e.preventDefault();
   open();
  }else if(e.key==="Escape")close(false);
 });
 options.addEventListener("click",e=>{
  const option=e.target.closest("[data-city]");
  if(option)select(+option.dataset.city);
 });
 options.addEventListener("keydown",e=>{
  const option=e.target.closest("[data-city]");
  if(!option)return;
  const index=+option.dataset.city;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){
   e.preventDefault();
   const step=e.key==="ArrowDown"?1:-1;
   options.querySelector(`[data-city="${(index+step+cities.length)%cities.length}"]`)?.focus();
  }else if(e.key==="Home"||e.key==="End"){
   e.preventDefault();
   options.querySelector(`[data-city="${e.key==="Home"?0:cities.length-1}"]`)?.focus();
  }else if(e.key==="Enter"||e.key===" "){
   e.preventDefault();
   select(index);
  }else if(e.key==="Escape"){
   e.preventDefault();
   close(true);
  }
 });
 document.addEventListener("click",e=>{if(!picker.contains(e.target))close(false)});
 render();
}
function explore(){
 const cs=["All",...new Set(R.map(r=>r.c))],q=$("q").value.toLowerCase(),seen=new Set((U()?.st||[]).map(s=>s.id));
 setupCityPicker();
 if($("city-options")){
  const label=$("city-label"),idx=["All","Raleigh","Durham","Charlotte","Cary","Chapel Hill"].indexOf(city);
  if(label)label.textContent=["All cities","Raleigh, NC","Durham, NC","Charlotte, NC","Cary, NC","Chapel Hill, NC"][Math.max(0,idx)];
  $("city-options").querySelectorAll("[data-city]").forEach((option,i)=>{option.classList.toggle("selected",i===idx);option.setAttribute("aria-selected",String(i===idx))});
  $("city-options").querySelectorAll("[data-city] i").forEach((icon,i)=>{icon.textContent=i===idx?"✓":""});
 }
 $("chips").innerHTML=cs.map(c=>`<button class="chip ${c===cuisine?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
 const f=R.filter(r=>(city==="All"||r.city===city)&&(cuisine==="All"||r.c===cuisine)&&(r.n+r.c+r.a+r.city+r.m.map(m=>m[0]).join()).toLowerCase().includes(q));
 const savedStore=getUserSavedData(),savedSet=new Set(savedStore?.ids||[]);
 const savedSummaryEl=$("saved-summary-bar");
 if(savedSummaryEl){
  if(U()){
   const colCount=savedStore?.collections?.length||0;
   savedSummaryEl.innerHTML=`<div class="saved-strip"><div class="saved-strip-copy"><b>${savedSet.size}</b> saved restaurant${savedSet.size===1?"":"s"} · <b>${colCount}</b> collection${colCount===1?"":"s"}</div><div class="saved-strip-actions"><button class="chip ${savedCollectionFilter==="SAVED_ONLY"?"on":""}" type="button" id="explore-saved-filter">${savedCollectionFilter==="SAVED_ONLY"?"Showing saved only":"Saved only"}</button><a class="saved-strip-link" href="profile.html#saved-restaurants-section">Manage lists & collections →</a></div></div>`;
   $("explore-saved-filter").onclick=()=>{savedCollectionFilter=savedCollectionFilter==="SAVED_ONLY"?"All":"SAVED_ONLY";explore()};
  }else{
   savedSummaryEl.innerHTML=`<div class="saved-strip"><div class="saved-strip-copy">Sign in to bookmark restaurants and build personal collections.</div><button class="chip" type="button" id="explore-saved-signin">Sign in</button></div>`;
   $("explore-saved-signin").onclick=()=>auth("in","c");
  }
 }
 const listItems=savedCollectionFilter==="SAVED_ONLY"?f.filter(r=>savedSet.has(r.id)):f;
 $("rg").innerHTML=listItems.length?listItems.map(r=>{const isSaved=savedSet.has(r.id);const rCols=(savedStore?.collections||[]).filter(c=>c.restaurantIds.includes(r.id));return`<article class="card rest" data-id="${r.id}"><div class="rest-cover"><img class="restaurant-thumb" src="${imageUrl(r.scene.photo,960)}" alt="" loading="lazy"><span class="rest-location">${esc(r.city)}, NC</span><span class="rest-cover-shade"></span><span class="rest-cuisine">${esc(r.c)}</span><button class="rest-save-btn ${isSaved?"saved":""}" type="button" data-save-id="${r.id}" aria-pressed="${isSaved}" aria-label="${isSaved?`Unsave ${esc(r.n)}`:`Save ${esc(r.n)}`}">${isSaved?"♥ Saved":"♡ Save"}</button></div><div class="rest-details"><h3>${esc(r.n)}</h3><p class="rest-meta">${esc(r.a)} · ${r.p} · ★ ${r.s}</p><div class="rest-badges">${seen.has(r.id)?'<span class="tag g">Visited</span>':""}${rCols.slice(0,2).map(c=>`<span class="saved-col-tag">${esc(c.name)}</span>`).join("")}</div><div class="rest-card-footer"><a class="menu-link" href="menu.html?id=${r.id}">Explore menu <span aria-hidden="true">→</span></a>${isSaved?`<button class="rest-col-trigger" type="button" data-card-col="${r.id}">Collections (${rCols.length})</button>`:""}</div></div></article>`}).join(""):'<p class="sub">Nothing matches yet. Try another city, cuisine or search.</p>';
 $("rg").querySelectorAll(".restaurant-thumb").forEach(img=>img.addEventListener("error",()=>img.closest(".rest-cover").classList.add("image-missing"),{once:true}));
 $("chips").onclick=e=>{const b=e.target.closest("[data-c]");if(b){cuisine=b.dataset.c;explore()}};
 $("q").oninput=explore;
 $("rg").onclick=e=>{
  const saveBtn=e.target.closest("[data-save-id]");
  if(saveBtn){e.preventDefault();e.stopPropagation();toggleSaveRestaurant(+saveBtn.dataset.saveId);return}
  const colBtn=e.target.closest("[data-card-col]");
  if(colBtn){e.preventDefault();e.stopPropagation();openCollectionMembershipDialog(+colBtn.dataset.cardCol);return}
  const link=e.target.closest(".rest-details a");
  if(link)return;
  const card=e.target.closest(".rest");
  if(card)location.href="menu.html?id="+card.dataset.id;
 };
}

/* menu page: opens as its own page with a theme per restaurant */
let rsv={open:false,d:0,sz:2,t:null},menuVegOnly=new URLSearchParams(location.search).get("veg")==="1";
const days=()=>[0,1,2].map(d=>{const x=new Date();x.setDate(x.getDate()+d);return x.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})});
const slotsFor=(id,d)=>Array.from({length:10},(_,i)=>{const m=1020+i*30,h=Math.floor(m/60);return{t:`${h>12?h-12:h}:${m%60?"30":"00"} PM`,full:(id*7+d*3+i*5)%4===0}});
function menuPage(){const id=+new URLSearchParams(location.search).get("id"),r=R[id],v=$("v-menu");if(!r){location.href="explore.html";return}
 if(cur!==r){cur=r;rsv={open:false,d:0,sz:2,t:null}}
 const base=T[id%T.length],dark=document.documentElement.dataset.theme==="dark",t=dark?{...base,bg:"#171514",ink:"#f0e9e2",soft:"#29211f",bt:"#211b19",acc:"#d28d70"}:{...base,bg:"#f5f1e9",ink:"#302620",soft:"#e9e0d4",bt:"#fffdf8"},it=cart.rid===id?cart.items:{},ds=days(),sl=slotsFor(id,rsv.d),has=Object.keys(cart.items).length,scene=r.scene;
 v.innerHTML=`<div class="mp" data-scene="${r.foodStyle}" style="--mbg:${t.bg};--mi:${t.ink};--ma:${t.acc};--soft:${t.soft};--bt:${t.bt};--mf:'${t.font}',Georgia,serif;background:radial-gradient(circle at 10% 100%,${t.soft},transparent 42%),${t.bg}">
 <section class="restaurant-hero" id="restaurant-hero" tabindex="0" role="region" aria-label="Interactive ${esc(r.c)} restaurant photo. Move your pointer across the image to pan or use the left and right arrow keys.">
  <img class="restaurant-photo" src="${imageUrl(scene.photo,1800)}" alt="${esc(r.c)} food and restaurant atmosphere at ${esc(r.n)}" fetchpriority="high">
  <div class="restaurant-shade"></div>
  <span class="scene-pan-hint" aria-hidden="true"><span>↔</span> HOVER TO EXPLORE</span>
  <div class="restaurant-hero-copy"><a class="hero-back" href="explore.html">← All restaurants</a><span class="restaurant-type">${esc(scene.type)}</span><h1>${esc(r.n)}</h1><p class="restaurant-story">${esc(scene.headline)}</p><p class="restaurant-intro">${esc(scene.story)}</p>
   <div class="mm"><span>${esc(AD[id]||r.a)}, ${AD[id]?`${esc(r.a)}, `:""}${esc(r.city)}, NC</span><span>${esc(r.c)}</span><span>${esc(r.p)}</span><span>★ ${r.s}</span></div>
   <div class="restaurant-actions"><button class="mb" id="rb">${rsv.open?"Hide time slots":"Reserve a table"}</button><button class="mb o" id="menu-save-btn" type="button" aria-pressed="${isRestaurantSaved(id)}">${isRestaurantSaved(id)?"♥ Saved":"♡ Save restaurant"}</button>${isRestaurantSaved(id)?`<button class="mb o" id="menu-col-btn" type="button">Add to collection</button>`:""}${has?' <a class="mb o" href="cart.html">View cart</a>':""}</div>
  </div>
 </section>
 ${rsv.open?`<div class="mr"><h2 style="font-size:2rem">Reserve a table</h2><div class="rowc">${ds.map((d,i)=>`<button class="mchip ${i===rsv.d?"on":""}" data-d="${i}">${d}</button>`).join("")}</div>
 <label>Party size <select id="rz">${[1,2,3,4,5,6,8].map(n=>`<option ${n===rsv.sz?"selected":""}>${n}</option>`).join("")}</select></label>
 <h3 style="margin-top:18px;font-size:1.5rem">Available time slots</h3><div class="rowc">${sl.map(s=>`<button class="mchip ${s.t===rsv.t?"on":""}" ${s.full?"disabled":""} data-t="${s.t}">${s.t}${s.full?" (full)":""}</button>`).join("")}</div><button class="mb" id="rc">Confirm reservation</button></div>`:""}
 <section class="mg"><div class="menu-heading"><div><span class="section-kicker">FROM THE KITCHEN</span><h2>Made for your kind of craving <span class="menu-count">${r.m.length} dishes</span></h2><p class="menu-subtitle">${esc(scene.story)}</p></div><label class="veg-toggle"><input type="checkbox" id="veg-menu" ${menuVegOnly?"checked":""}> <span>Vegetarian dishes only</span></label></div><div class="ml">${r.m.map((m,k)=>({m,k})).filter(({m})=>!menuVegOnly||m[3]).map(({m,k})=>{const q=it[m[0]]?.q||0,kind=m[3]?"veg":"nonveg",label=m[3]?"Vegetarian":"Non-vegetarian";return`<article class="mi"><div class="food-photo">${r.e}<img src="${dishPhoto(r,m[0],k)}" alt="${esc(m[0])}" loading="lazy"></div><div class="dish-copy"><div class="dish-title"><h3>${esc(m[0])}</h3><span class="diet-symbol ${kind}" role="img" aria-label="${label}" title="${label}"><i aria-hidden="true"></i></span></div><p>${esc(m[2])}</p></div><span class="pr">$${m[1]}</span><div class="act">${q?`<div class="qs"><button data-q="${k}|-1" aria-label="Remove one ${esc(m[0])}">−</button><b>${q}</b><button data-q="${k}|1" aria-label="Add one ${esc(m[0])}">+</button></div>`:`<button class="add" data-add="${k}">Add to cart</button>`}</div></article>`}).join("")}</div></section></div>`;
 v.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>{img.parentElement.classList.add("image-missing");img.remove()},{once:true}));
 $("menu-save-btn")?.addEventListener("click",()=>toggleSaveRestaurant(id));
 $("menu-col-btn")?.addEventListener("click",()=>openCollectionMembershipDialog(id));
 initScenePan(v.querySelector("#restaurant-hero"));
}
function initScenePan(hero){
 if(!hero)return;
 const img=hero.querySelector(".restaurant-photo");
 if(!img)return;
 let offset=0,target=0,raf=0,active=false;
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 const maxShift=()=>{
  const bounds=hero.getBoundingClientRect();
  return Math.max(24,Math.round(bounds.width*.065));
 };
 const apply=()=>{
  raf=0;
  offset+=(target-offset)*.14;
  if(Math.abs(target-offset)<.12)offset=target;
  img.style.setProperty("--pan-x",`${offset.toFixed(1)}px`);
  if(offset!==target)raf=requestAnimationFrame(apply);
 };
 const schedule=()=>{if(!raf)raf=requestAnimationFrame(apply)};
 const setFromRatio=ratio=>{
  const shift=maxShift();
  target=clamp((.5-ratio)*2*shift,-shift,shift);
  schedule();
 };
 hero.addEventListener("pointerenter",e=>{
  if(e.pointerType!=="mouse")return;
  active=true;
  hero.classList.add("is-panning");
 });
 hero.addEventListener("pointermove",e=>{
  if(e.pointerType!=="mouse")return;
  if(!active){active=true;hero.classList.add("is-panning")}
  const rect=hero.getBoundingClientRect();
  if(!rect.width)return;
  setFromRatio((e.clientX-rect.left)/rect.width);
 });
 hero.addEventListener("pointerleave",()=>{
  active=false;
  target=0;
  hero.classList.remove("is-panning");
  schedule();
 });
 hero.addEventListener("keydown",e=>{
  const shift=maxShift(),step=Math.max(18,shift*.35);
  if(e.key==="ArrowLeft"){e.preventDefault();target=clamp(target+step,-shift,shift);hero.classList.add("is-panning");schedule()}
  else if(e.key==="ArrowRight"){e.preventDefault();target=clamp(target-step,-shift,shift);hero.classList.add("is-panning");schedule()}
  else if(e.key==="Escape"&&target!==0){target=0;hero.classList.remove("is-panning");schedule()}
 });
 addEventListener("resize",()=>{target=clamp(target,-maxShift(),maxShift());schedule()},{passive:true});
}

const cSave=()=>sv("nomo_cart",cart),cCount=()=>Object.values(cart.items).reduce((a,b)=>a+b.q,0);
function badge(){const b=$("cb"),n=cCount();if(!b)return;b.textContent=n;b.classList.toggle("hide",!n)}
function addDish(rid,k,d){
 if(!U())return auth("in","c");
 if(cart.rid!==null&&cart.rid!==rid&&cCount()){if(!confirm("Start a new order for this restaurant? Your current cart items will be cleared."))return;cart={rid:null,items:{}}}
 cart.rid=rid;const m=R[rid].m[k];if(!m)return;const it=cart.items[m[0]]||(cart.items[m[0]]={p:m[1],q:0});
 it.q+=d;if(it.q<=0)delete cart.items[m[0]];if(!cCount())cart.rid=null;
 cSave();badge();menuPage();toast(d>0?m[0]+" added":m[0]+" removed");
}

function cartPage(){
 const v=$("v-cart"),ids=Object.keys(cart.items),r=R[cart.rid];
 if(!r||!ids.length){v.innerHTML='<h1>Your cart</h1><p class="sub">Nothing in here yet. <a href="explore.html" style="text-decoration:underline">Explore restaurants</a> to add dishes.</p>';return}
 const sub=ids.reduce((s,k)=>s+cart.items[k].p*cart.items[k].q,0),tax=sub*.0725,fee=2.99,tot=sub+tax+fee;
 v.innerHTML=`<h1>Your cart</h1><p class="sub">Ordering from <b>${esc(r.n)}</b> · <a href="menu.html?id=${r.id}" style="text-decoration:underline">Back to menu</a></p>
 <div class="cart-grid"><div class="card">${ids.map(k=>{const it=cart.items[k],idx=r.m.findIndex(m=>m[0]===k);return`<div class="ci"><div><b>${esc(k)}</b><div class="meta">$${it.p.toFixed(2)} each</div></div><div class="qs"><button data-c="${esc(k)}|-1">−</button><b>${it.q}</b><button data-c="${esc(k)}|1">+</button></div><b>$${(it.p*it.q).toFixed(2)}</b></div>`}).join("")}</div>
 <div class="card"><h3>Order summary</h3><div class="sum"><span>Subtotal</span><span>$${sub.toFixed(2)}</span></div><div class="sum"><span>NC tax (7.25%)</span><span>$${tax.toFixed(2)}</span></div><div class="sum"><span>Delivery</span><span>$${fee.toFixed(2)}</span></div><div class="sum tot"><span>Total</span><span>$${tot.toFixed(2)}</span></div><button class="btn" id="co" style="width:100%;margin-top:18px">Place order</button></div></div>`;
 v.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const[k,d]=b.dataset.c.split("|");cart.items[k].q+=+d;if(cart.items[k].q<=0)delete cart.items[k];if(!cCount())cart.rid=null;cSave();badge();cartPage()});
 $("co").onclick=()=>{
  const u=U();if(!u)return auth("in","c");
  const stamp=!u.st.some(s=>s.id===r.id);if(stamp)u.st.push({id:r.id,n:r.n,c:r.c,date:new Date().toLocaleDateString()});
  sv("nomo_users",users);cart={rid:null,items:{}};cSave();badge();
  v.innerHTML=`<div class="card" style="text-align:center;padding:40px"><h2>Order placed!</h2><p class="sub">${esc(r.n)} is preparing your food.${stamp?" A new stamp was added to your passport!":""}</p><a class="btn" href="passport.html" style="text-decoration:none;margin-top:8px">Open passport</a></div>`;
 };
}

/* reservations */
document.addEventListener("click",e=>{
 if(e.target.id==="rb"){rsv.open=!rsv.open;menuPage()}
 const d=e.target.closest("[data-d]");if(d){rsv.d=+d.dataset.d;menuPage()}
 const t=e.target.closest("[data-t]");if(t){rsv.t=t.dataset.t;menuPage()}
 const add=e.target.closest("[data-add]");if(add)addDish(cur.id,+add.dataset.add,1);
 const q=e.target.closest("[data-q]");if(q){const[k,amt]=q.dataset.q.split("|");addDish(cur.id,+k,+amt)}
 if(e.target.id==="veg-menu"){menuVegOnly=e.target.checked;menuPage()}
 if(e.target.id==="rc"){
  const u=U();if(!u)return auth("in","c");
  if(!rsv.t)return toast("Pick a time slot first");
  const sz=$("rz").value;res.unshift({id:Date.now(),who:u.fn+" "+u.ln,email:u.email,rid:cur.id,r:cur.n,day:days()[rsv.d],time:rsv.t,sz});
  sv("nomo_res",res);toast("Table reserved at "+cur.n);rsv.open=false;menuPage();
 }
});

/* passport */
function passport(){
 const u=U(),v=$("v-passport");
 if(!u){v.innerHTML=`<div class="passport-gate"><span class="passport-kicker">FOOD PASSPORT</span><h1>Your culinary<br><em>stamp book.</em></h1><p>Sign in to collect stamps as you explore restaurants and track your progress across cuisines.</p><button class="btn" onclick="auth('in','c')">Sign in to view passport <span aria-hidden="true">→</span></button></div>`;return}
 const k=lvl(u.st.length),curLv=LV[k]?.[0]||"Newcomer",nextLv=LV[k+1],pct=nextLv?Math.min(100,Math.round(u.st.length/nextLv[1]*100)):100;
 const byCity={},byCuisine={};
 u.st.forEach(s=>{const rest=R.find(x=>x.id===s.id);const cName=rest?.city||"Raleigh";const cuName=s.c||rest?.c||"Local";byCity[cName]=(byCity[cName]||0)+1;byCuisine[cuName]=(byCuisine[cuName]||0)+1});
 const topCities=Object.entries(byCity).sort((a,b)=>b[1]-a[1]).slice(0,4);
 const topCuisines=Object.entries(byCuisine).sort((a,b)=>b[1]-a[1]).slice(0,4);
 v.innerHTML=`<div class="passport-page">
 <header class="passport-hero">
  <div class="passport-hero-copy">
   <span class="passport-kicker">NOMO PASSPORT · ${esc(u.no)}</span>
   <h1>${esc(u.fn)} ${esc(u.ln)}</h1>
   <p>Every visit, shared dish, and neighborhood table leaves a mark in your personal dining record.</p>
  </div>
  <div class="passport-rank-card">
   <span class="passport-kicker">CURRENT TIER</span>
   <strong>${curLv}</strong>
   <div class="passport-meter"><div class="passport-meter-fill" style="width:${pct}%"></div></div>
   <small>${nextLv?`${u.st.length} of ${nextLv[1]} stamps toward ${nextLv[0]}`:`${u.st.length} stamps · Top tier reached`}</small>
  </div>
 </header>
 <section class="passport-stats" aria-label="Passport summary">
  <article class="passport-stat"><span>STAMPS COLLECTED</span><b>${u.st.length}</b><small>${u.st.length===1?"Restaurant visited":"Restaurants visited"}</small></article>
  <article class="passport-stat"><span>EXPLORER LEVEL</span><b>${curLv}</b><small>${nextLv?`${Math.max(0,nextLv[1]-u.st.length)} more to ${nextLv[0]}`:"All milestones unlocked"}</small></article>
  <article class="passport-stat"><span>CUISINES TASTED</span><b>${Object.keys(byCuisine).length}</b><small>${topCuisines[0]?`Most visited: ${esc(topCuisines[0][0])}`:"Start exploring menus"}</small></article>
  <article class="passport-stat"><span>MEMBER SINCE</span><b>${esc(u.iss)}</b><small>${esc(u.co)}</small></article>
 </section>
 <section class="passport-breakdown">
  <article class="passport-panel">
   <div class="passport-panel-head"><span class="passport-kicker">BY CITY</span><h2>Where you’ve dined</h2></div>
   ${topCities.length?`<div class="passport-tags">${topCities.map(([name,count])=>`<div class="passport-pill"><span>${esc(name)}, NC</span><b>${count}</b></div>`).join("")}</div>`:`<p class="passport-empty-note">No city stamps yet. Visit a restaurant or place an order to earn your first stamp.</p>`}
  </article>
  <article class="passport-panel">
   <div class="passport-panel-head"><span class="passport-kicker">BY CUISINE</span><h2>Flavors explored</h2></div>
   ${topCuisines.length?`<div class="passport-tags">${topCuisines.map(([name,count])=>`<div class="passport-pill"><span>${esc(name)}</span><b>${count}</b></div>`).join("")}</div>`:`<p class="passport-empty-note">Your cuisine stamps will appear here as you try new spots.</p>`}
  </article>
 </section>
 <section class="passport-stamps-section">
  <div class="passport-section-head">
   <div><span class="passport-kicker">STAMP COLLECTION</span><h2>Collected stamps</h2></div>
   <a class="passport-explore-link" href="explore.html">Discover more restaurants <span aria-hidden="true">→</span></a>
  </div>
  <div class="passport-stamps">${u.st.length?u.st.map(s=>{const rest=R.find(x=>x.id===s.id);return`<a class="stamp" href="menu.html?id=${s.id}"><span class="stamp-top"><span class="stamp-badge">VERIFIED STAMP</span><span class="stamp-date">${esc(s.date)}</span></span><div class="em">${rest?.e||"🍽️"}</div><h3>${esc(s.n)}</h3><p class="stamp-meta">${esc(s.c)}${rest?.city?` · ${esc(rest.city)}, NC`:""}</p></a>`}).join(""):`<div class="passport-empty-state"><h3>No stamps collected yet</h3><p>Explore local restaurants, reserve a table, or place an order to start filling your passport.</p><a class="btn" href="explore.html" style="text-decoration:none">Explore restaurants <span aria-hidden="true">→</span></a></div>`}</div>
 </section>
 </div>`;
}

/* community */
const byMe=p=>U()&&p.by.includes(U().email);
function community(){
 const u=U(),q=($("cs")?.value||"").toLowerCase(),f=posts.filter(p=>(p.u+p.r+p.d+p.t).toLowerCase().includes(q));
 $("ps").innerHTML=f.length?f.map(p=>`<article class="card post"><div class="post-h"><div class="av">${esc(p.u[0])}</div><div><b>${esc(p.u)}</b><div class="meta">at <a href="menu.html?id=${Math.max(0,R.findIndex(r=>r.n===p.r))}" style="text-decoration:underline">${esc(p.r)}</a> · <b>${esc(p.d)}</b></div></div></div><p style="margin:0">${esc(p.t)}</p><div class="post-f"><button class="like ${byMe(p)?"on":""}" data-like="${p.id}">♥ <span>${p.b}</span></button><button class="like" data-tog="${p.id}">💬 ${p.re.length} ${p.re.length===1?"reply":"replies"}</button></div><div class="replies hide" id="rep-${p.id}">${p.re.map(r=>`<div class="reply"><b>${esc(r.u)}:</b> ${esc(r.t)}</div>`).join("")}${u?`<form class="rform" data-rf="${p.id}"><input placeholder="Write a reply…" required><button class="btn" style="padding:9px 16px">Reply</button></form>`:""}</div></article>`).join(""):'<p class="sub">No posts match your search.</p>';
}
$("cs")?.addEventListener("input",community);
$("ps")?.addEventListener("click",e=>{
 const l=e.target.closest("[data-like]");
 if(l){const u=U();if(!u)return auth("in","c");const p=posts.find(x=>x.id===+l.dataset.like);const i=p.by.indexOf(u.email);if(i<0){p.by.push(u.email);p.b++}else{p.by.splice(i,1);p.b--}sv("nomo_posts",posts);community();return}
 const t=e.target.closest("[data-tog]");if(t)$("rep-"+t.dataset.tog).classList.toggle("hide");
});
$("ps")?.addEventListener("submit",e=>{
 const f=e.target.closest("[data-rf]");if(!f)return;e.preventDefault();
 const u=U();if(!u)return auth("in","c");const inp=f.querySelector("input"),t=inp.value.trim();if(!t)return;
 posts.find(x=>x.id===+f.dataset.rf).re.push({u:u.fn,t});sv("nomo_posts",posts);community();$("rep-"+f.dataset.rf).classList.remove("hide");
});
$("pf")?.addEventListener("submit",e=>{
 e.preventDefault();const u=U();if(!u)return auth("in","c");
 const r=$("pr").value.trim(),d=$("pd").value.trim(),t=$("pt").value.trim();if(!r||!d||!t)return;
 posts.unshift({id:Date.now(),u:u.fn+" "+u.ln[0]+".",r,d,t,by:[],b:0,re:[]});sv("nomo_posts",posts);
 $("pf").reset();toast("Post shared!");community();
});

/* restaurant dashboard */
function dash(){
 const r=rests[rme],v=$("v-dash");
 if(!r){v.innerHTML=`<div class="card" style="text-align:center;padding:40px"><h2>Restaurant partners</h2><p class="sub">Sign in with a restaurant code to view reservations and edit your profile.</p><button class="btn" onclick="auth('in','r')">Partner sign in</button></div>`;return}
 const mine=res.filter(x=>x.rid===r.id||x.r===r.n);
 v.innerHTML=`<div class="dash-head"><div><h1>${esc(r.n)}</h1><p class="sub">Code <b>${esc(r.code)}</b> · ${esc(r.cu)} · ${esc(r.ad)}</p></div><button class="btn o" id="do">Sign out</button></div>
 <div class="grid2"><div class="card"><h3>Reservations (${mine.length})</h3>${mine.length?mine.map(x=>`<div class="res-row"><div><b>${esc(x.who)}</b><div class="meta">${esc(x.email)}</div></div><span class="tag g">${esc(x.day)} · ${esc(x.time)} · ${x.sz} guests</span></div>`).join(""):'<p class="sub">No reservations yet.</p>'}</div>
 <div class="card"><h3>Restaurant profile</h3><div class="f2" style="margin-top:12px"><div><label>Name</label><input id="rn2" value="${esc(r.n)}"></div><div><label>Phone</label><input id="rp2" value="${esc(r.ph||"")}"></div><div class="full"><label>Address</label><input id="ra2" value="${esc(r.ad)}"></div><div class="full"><label>Owner / manager</label><input id="ro2" value="${esc(r.ow)}"></div></div><button class="btn" id="rs" style="margin-top:16px">Save profile</button></div></div>`;
 $("do").onclick=()=>{rme=null;sv("nomo_rme",null);location.href="index.html"};
 $("rs").onclick=()=>{r.n=$("rn2").value.trim()||r.n;r.ph=$("rp2").value.trim();r.ad=$("ra2").value.trim()||r.ad;r.ow=$("ro2").value.trim()||r.ow;sv("nomo_rests",rests);toast("Profile saved");dash()};
}

/* settings */
function settings(){const u=U(),v=$("v-settings");if(!u){v.innerHTML=`<div class="settings-page"><header class="settings-heading"><span class="settings-kicker">YOUR NOMO ACCOUNT</span><h1>Make yourself<br><em>at home.</em></h1><p>Sign in to review and update the details on your food passport.</p><button class="btn" onclick="auth('in')">Log in <span aria-hidden="true">→</span></button></header></div>`;return}
 const f=(id,l,val,t="text")=>`<div><label for="s${id}">${l}</label><input id="s${id}" type="${t}" value="${esc(val)}"></div>`;
 v.innerHTML=`<div class="settings-page"><header class="settings-heading"><span class="settings-kicker">YOUR NOMO ACCOUNT</span><h1>Make yourself<br><em>at home.</em></h1><p>Keep the details on your food passport up to date.</p></header><div class="settings-layout"><aside class="settings-profile"><span class="settings-avatar">${esc(u.fn[0])}${esc(u.ln[0])}</span><span class="settings-kicker">FOOD EXPLORER</span><h2>${esc(u.fn)} ${esc(u.ln)}</h2><p>${esc(u.email)}</p><a href="passport.html">View your passport <span aria-hidden="true">↗</span></a></aside><section class="settings-form"><div class="settings-form-heading"><div><span class="settings-kicker">PERSONAL DETAILS</span><h2>Your information</h2></div><span class="settings-edit-note">Changes appear on your passport</span></div><div class="f2">${f("fn","First name",u.fn)}${f("ln","Last name",u.ln)}${f("ag","Age",u.ag,"number")}<div><label for="sgn">Gender</label><select id="sgn">${["Female","Male","Non-binary","Prefer not to say"].map(g=>`<option ${g===u.gn?"selected":""}>${g}</option>`).join("")}</select></div>${f("co","Country of residence",u.co)}<div class="full"><label for="sem">Email used to sign up</label><input id="sem" value="${esc(u.email)}" readonly></div></div><p class="settings-save"><button class="btn" id="ss">Save changes <span aria-hidden="true">→</span></button></p></section></div></div>`;
 $("ss").onclick=()=>{const g=id=>$("s"+id).value.trim();if(!g("fn")||!g("ln")||!g("co")||!(+g("ag")>0))return toast("Fill in every field");Object.assign(u,{fn:g("fn"),ln:g("ln"),ag:+g("ag"),gn:$("sgn").value,co:g("co")});sv("nomo_users",users);toast("Changes saved")};
 if(!$("saved-panel")){const panelHost=document.createElement("section");panelHost.id="saved-panel";panelHost.className="saved-panel-wrap";v.querySelector(".settings-page")?.appendChild(panelHost)}
 renderSavedPanel();
}

/* saved restaurants & collections (sachith) */
let savedCollectionFilter="All",savedActiveCollectionId=null;
function normalizeSavedStore(u){
 if(!u||typeof u!=="object")return{ids:[],collections:[]};
 if(!Array.isArray(u.savedIds))u.savedIds=[];
 if(!Array.isArray(u.collections))u.collections=[];
 const validRestaurantIds=new Set(R.map(r=>r.id));
 const seenIds=new Set();
 u.savedIds=u.savedIds.map(Number).filter(id=>Number.isInteger(id)&&validRestaurantIds.has(id)&&!seenIds.has(id)&&seenIds.add(id));
 const savedSet=new Set(u.savedIds);
 const seenColIds=new Set();
 u.collections=u.collections.filter(col=>col&&typeof col==="object").map((col,idx)=>{
  const rawId=String(col.id||"").trim()||`col_${idx+1}`;
  const id=seenColIds.has(rawId)?`${rawId}_${idx+1}`:rawId;
  seenColIds.add(id);
  const name=String(col.name||"").trim().slice(0,40)||"Untitled Collection";
  const cSeen=new Set();
  const restaurantIds=(Array.isArray(col.restaurantIds)?col.restaurantIds:[]).map(Number).filter(rid=>Number.isInteger(rid)&&savedSet.has(rid)&&!cSeen.has(rid)&&cSeen.add(rid));
  return{id,name,restaurantIds};
 });
 return{ids:u.savedIds,collections:u.collections};
}
function getUserSavedData(){
 const u=U();
 if(!u)return null;
 const prevSnapshot=JSON.stringify({savedIds:u.savedIds,collections:u.collections});
 const store=normalizeSavedStore(u);
 const nextSnapshot=JSON.stringify({savedIds:u.savedIds,collections:u.collections});
 if(prevSnapshot!==nextSnapshot)sv("nomo_users",users);
 return store;
}
function isRestaurantSaved(id){
 const u=U();
 if(!u)return false;
 return normalizeSavedStore(u).ids.includes(Number(id));
}
function toggleSaveRestaurant(id,opts={}){
 const u=U();
 if(!u){if(!opts.silent)auth("in","c");return false}
 const rid=Number(id);
 if(!Number.isInteger(rid)||!R[rid])return false;
 const store=normalizeSavedStore(u);
 const idx=store.ids.indexOf(rid);
 let savedNow=false;
 if(idx>=0){
  store.ids.splice(idx,1);
  store.collections.forEach(col=>{col.restaurantIds=col.restaurantIds.filter(x=>x!==rid)});
  savedNow=false;
  if(!opts.silent)toast("Removed from saved restaurants");
 }else{
  store.ids.unshift(rid);
  savedNow=true;
  if(!opts.silent)toast("Saved to your restaurants");
 }
 sv("nomo_users",users);
 if(!opts.skipRefresh){
  if($("v-explore"))explore();
  if($("v-menu")?.firstElementChild)menuPage();
  if($("v-settings"))renderSavedPanel();
 }
 return savedNow;
}
function createUserCollection(rawName){
 const u=U();
 if(!u){auth("in","c");return{ok:false,error:"Sign in to create a collection."}}
 const name=String(rawName||"").trim().replace(/\s+/g," ");
 if(!name)return{ok:false,error:"Enter a collection name."};
 if(name.length>40)return{ok:false,error:"Collection name must be 40 characters or fewer."};
 const store=normalizeSavedStore(u);
 if(store.collections.some(c=>c.name.toLowerCase()===name.toLowerCase()))return{ok:false,error:"You already have a collection with that name."};
 const col={id:"col_"+Date.now()+"_"+Math.random().toString(36).slice(2,6),name,restaurantIds:[]};
 store.collections.push(col);
 sv("nomo_users",users);
 toast(`Created "${name}"`);
 return{ok:true,collection:col};
}
function renameUserCollection(colId,rawName){
 const u=U();
 if(!u)return{ok:false,error:"Sign in first."};
 const name=String(rawName||"").trim().replace(/\s+/g," ");
 if(!name)return{ok:false,error:"Enter a new collection name."};
 if(name.length>40)return{ok:false,error:"Collection name must be 40 characters or fewer."};
 const store=normalizeSavedStore(u);
 const col=store.collections.find(c=>c.id===colId);
 if(!col)return{ok:false,error:"Collection not found."};
 if(store.collections.some(c=>c.id!==colId&&c.name.toLowerCase()===name.toLowerCase()))return{ok:false,error:"Another collection already uses that name."};
 col.name=name;
 sv("nomo_users",users);
 toast(`Renamed to "${name}"`);
 return{ok:true,collection:col};
}
function deleteUserCollection(colId){
 const u=U();
 if(!u)return{ok:false,error:"Sign in first."};
 const store=normalizeSavedStore(u);
 const idx=store.collections.findIndex(c=>c.id===colId);
 if(idx<0)return{ok:false,error:"Collection not found."};
 const removedName=store.collections[idx].name;
 store.collections.splice(idx,1);
 if(savedCollectionFilter===colId)savedCollectionFilter="All";
 sv("nomo_users",users);
 toast(`Deleted "${removedName}" — saved restaurants stay in your list`);
 return{ok:true};
}
function setRestaurantInCollection(colId,restaurantId,shouldInclude){
 const u=U();
 if(!u){auth("in","c");return{ok:false,error:"Sign in first."}}
 const rid=Number(restaurantId);
 if(!Number.isInteger(rid)||!R[rid])return{ok:false,error:"Restaurant not found."};
 const store=normalizeSavedStore(u);
 const col=store.collections.find(c=>c.id===colId);
 if(!col)return{ok:false,error:"Collection not found."};
 if(shouldInclude){
  if(!store.ids.includes(rid))store.ids.unshift(rid);
  if(!col.restaurantIds.includes(rid))col.restaurantIds.push(rid);
  sv("nomo_users",users);
  toast(`Added ${R[rid].n} to "${col.name}"`);
 }else{
  col.restaurantIds=col.restaurantIds.filter(x=>x!==rid);
  sv("nomo_users",users);
  toast(`Removed ${R[rid].n} from "${col.name}"`);
 }
 return{ok:true};
}
function ensureSavedCollectionDialog(){
 let dlg=$("saved-col-dialog");
 if(!dlg){
  dlg=document.createElement("dialog");
  dlg.id="saved-col-dialog";
  dlg.className="saved-dialog";
  dlg.innerHTML=`<header class="saved-dialog-head"><span class="saved-kicker">PERSONAL COLLECTIONS</span><h2 id="saved-dlg-title">Organize restaurant</h2><p id="saved-dlg-sub"></p></header><div id="saved-dlg-body"></div><p class="err" id="saved-dlg-err" role="alert"></p><div class="saved-dialog-actions"><button class="btn" id="saved-dlg-primary" type="button">Save</button><button class="btn o" id="saved-dlg-close" type="button">Close</button></div>`;
  document.body.appendChild(dlg);
  $("saved-dlg-close").onclick=()=>dlg.close();
 }
 return dlg;
}
function openCollectionMembershipDialog(restaurantId){
 const u=U();
 if(!u)return auth("in","c");
 const rid=Number(restaurantId);
 const r=R[rid];
 if(!r)return;
 if(!isRestaurantSaved(rid))toggleSaveRestaurant(rid,{silent:true,skipRefresh:true});
 const store=normalizeSavedStore(u);
 const dlg=ensureSavedCollectionDialog();
 $("saved-dlg-err").textContent="";
 $("saved-dlg-title").textContent=r.n;
 $("saved-dlg-sub").textContent=`Choose which personal collections include ${r.n} (${r.city}, NC).`;
 $("saved-dlg-body").innerHTML=`<div class="saved-checklist">${store.collections.length?store.collections.map(col=>{const checked=col.restaurantIds.includes(rid);return`<label class="saved-check-row"><input type="checkbox" data-col-toggle="${esc(col.id)}" ${checked?"checked":""}><span>${esc(col.name)}</span><small>${col.restaurantIds.length}</small></label>`}).join(""):`<p class="saved-empty-inline">No collections yet. Create one below to start grouping saved spots.</p>`}</div><div class="saved-inline-create"><label for="saved-quick-col-name">New collection</label><div class="saved-inline-row"><input id="saved-quick-col-name" type="text" maxlength="40" placeholder="e.g., Date night or Try later"><button class="btn sm-btn" id="saved-quick-col-btn" type="button">Add</button></div></div>`;
 $("saved-dlg-body").querySelectorAll("[data-col-toggle]").forEach(cb=>{
  const applyToggle=()=>{
   $("saved-dlg-err").textContent="";
   setRestaurantInCollection(cb.dataset.colToggle,rid,cb.checked);
   if($("v-explore"))explore();
   if($("v-menu")?.firstElementChild)menuPage();
   if($("v-settings"))renderSavedPanel();
  };
  cb.addEventListener("change",applyToggle);
 });
 $("saved-quick-col-btn").onclick=()=>{
  const inp=$("saved-quick-col-name");
  const resCreate=createUserCollection(inp.value);
  if(!resCreate.ok){$("saved-dlg-err").textContent=resCreate.error;return}
  setRestaurantInCollection(resCreate.collection.id,rid,true);
  if($("v-explore"))explore();
  if($("v-menu")?.firstElementChild)menuPage();
  if($("v-settings"))renderSavedPanel();
  openCollectionMembershipDialog(rid);
 };
 $("saved-dlg-primary").textContent="Done";
 $("saved-dlg-primary").onclick=()=>dlg.close();
 if(!dlg.open)dlg.showModal();
}
function openCollectionEditorDialog(modeType,colId=null){
 const u=U();
 if(!u)return auth("in","c");
 const store=normalizeSavedStore(u);
 const existing=colId?store.collections.find(c=>c.id===colId):null;
 const dlg=ensureSavedCollectionDialog();
 $("saved-dlg-err").textContent="";
 $("saved-dlg-title").textContent=modeType==="rename"?"Rename collection":"New collection";
 $("saved-dlg-sub").textContent=modeType==="rename"?`Update the name for "${existing?.name||""}".`:"Create a personal list like “Date night” or “Try later”.";
 $("saved-dlg-body").innerHTML=`<div class="saved-field"><label for="saved-col-input">Collection name</label><input id="saved-col-input" type="text" maxlength="40" value="${existing?esc(existing.name):""}" placeholder="e.g., Date night"></div>`;
 $("saved-dlg-primary").textContent=modeType==="rename"?"Save name":"Create collection";
 $("saved-dlg-primary").onclick=()=>{
  const val=$("saved-col-input").value;
  const result=modeType==="rename"?renameUserCollection(colId,val):createUserCollection(val);
  if(!result.ok){$("saved-dlg-err").textContent=result.error;return}
  if(modeType==="rename")savedActiveCollectionId=null;
  dlg.close();
  renderSavedPanel();
 };
 if(!dlg.open)dlg.showModal();
 $("saved-col-input")?.focus();
}
function renderSavedPanel(){
 const host=$("saved-panel");
 if(!host)return;
 const u=U();
 if(!u){
  host.innerHTML=`<div class="saved-card-box"><span class="settings-kicker">SAVED & COLLECTIONS</span><h2>Your saved spots live in your account</h2><p class="sub">Sign in to bookmark restaurants and organize personal collections.</p><button class="btn" type="button" onclick="auth('in','c')">Sign in to view saved spots</button></div>`;
  return;
 }
 const store=normalizeSavedStore(u);
 const savedRestaurants=store.ids.map(id=>R[id]).filter(Boolean);
 const activeCol=savedActiveCollectionId?store.collections.find(c=>c.id===savedActiveCollectionId)||null:null;
 const filteredList=savedCollectionFilter==="All"?savedRestaurants:savedRestaurants.filter(r=>{const col=store.collections.find(c=>c.id===savedCollectionFilter);return col?col.restaurantIds.includes(r.id):false});
 host.innerHTML=`<div class="saved-card-box" id="saved-restaurants-section"><div class="saved-section-top"><div><span class="settings-kicker">BOOKMARKED PLACES</span><h2>Saved restaurants <span class="saved-count-pill">${savedRestaurants.length}</span></h2><p class="sub">All restaurants you have saved stay here even if a collection is deleted.</p></div><button class="btn" id="saved-new-col-btn" type="button">+ New collection</button></div>
 <div class="saved-collections-bar" aria-label="Personal collections"><button class="chip ${savedCollectionFilter==="All"?"on":""}" type="button" data-saved-filter="All">All saved (${savedRestaurants.length})</button>${store.collections.map(col=>`<div class="saved-col-pill-wrap"><button class="chip ${savedCollectionFilter===col.id?"on":""}" type="button" data-saved-filter="${esc(col.id)}">${esc(col.name)} (${col.restaurantIds.length})</button><button class="saved-col-manage" type="button" data-col-manage="${esc(col.id)}" aria-label="Manage ${esc(col.name)}">Manage</button></div>`).join("")}</div>
 ${activeCol?`<div class="saved-col-drawer" id="saved-col-drawer"><div class="saved-col-drawer-head"><div><span class="settings-kicker">COLLECTION DETAILS</span><h3>${esc(activeCol.name)} <small>(${activeCol.restaurantIds.length} saved)</small></h3></div><div class="saved-col-drawer-actions"><button class="btn sm-btn" type="button" data-col-rename="${esc(activeCol.id)}">Rename</button><button class="btn o sm-btn" type="button" data-col-delete="${esc(activeCol.id)}">Delete collection</button><button class="btn o sm-btn" type="button" id="saved-col-close-drawer">Close</button></div></div><div class="saved-col-items">${activeCol.restaurantIds.length?activeCol.restaurantIds.map(rid=>R[rid]).filter(Boolean).map(r=>`<div class="saved-col-member"><span><b>${esc(r.n)}</b> · ${esc(r.city)}, NC</span><button class="saved-link-btn" type="button" data-col-remove-rid="${r.id}" data-col-id="${esc(activeCol.id)}">Remove from list</button></div>`).join(""):`<p class="sub">No restaurants in "${esc(activeCol.name)}" yet. Use "Collections" on any saved restaurant below to add places.</p>`}</div></div>`:""}
 <div class="saved-list-grid" id="saved-list-grid">${filteredList.length?filteredList.map(r=>{const colsForR=store.collections.filter(c=>c.restaurantIds.includes(r.id));return`<article class="saved-item-card" data-saved-rid="${r.id}"><div class="saved-item-main"><div class="saved-item-title-row"><h3><a href="menu.html?id=${r.id}">${esc(r.n)}</a></h3><span class="tag">${esc(r.c)}</span></div><p class="rest-meta">${esc(r.city)}, NC · ${esc(r.a)} · ${r.p} · ★ ${r.s}</p><div class="saved-item-cols">${colsForR.length?colsForR.map(c=>`<span class="saved-col-tag">${esc(c.name)}</span>`).join(""):`<span class="saved-unassigned">Not in a collection yet</span>`}</div></div><div class="saved-item-actions"><button class="btn o sm-btn" type="button" data-saved-cols="${r.id}">Collections</button><button class="btn o sm-btn" type="button" data-saved-unsave="${r.id}">Unsave</button></div></article>`}).join(""):savedRestaurants.length?`<div class="saved-empty"><p>No saved restaurants in this collection yet.</p><button class="btn o sm-btn" type="button" data-saved-filter="All">Show all saved restaurants</button></div>`:`<div class="saved-empty"><p>You haven't saved any restaurants yet.</p><a class="btn sm-btn" href="explore.html" style="text-decoration:none">Explore restaurants</a></div>`}</div></div>`;
 $("saved-new-col-btn")?.addEventListener("click",()=>openCollectionEditorDialog("create"));
 host.querySelectorAll("[data-saved-filter]").forEach(btn=>{btn.onclick=()=>{savedCollectionFilter=btn.dataset.savedFilter;renderSavedPanel()}});
 host.querySelectorAll("[data-col-manage]").forEach(btn=>{btn.onclick=()=>{const targetId=btn.dataset.colManage;savedActiveCollectionId=savedActiveCollectionId===targetId?null:targetId;renderSavedPanel()}});
 $("saved-col-close-drawer")?.addEventListener("click",()=>{savedActiveCollectionId=null;renderSavedPanel()});
 host.querySelectorAll("[data-col-rename]").forEach(btn=>{btn.onclick=()=>openCollectionEditorDialog("rename",btn.dataset.colRename)});
 host.querySelectorAll("[data-col-delete]").forEach(btn=>{btn.onclick=()=>{deleteUserCollection(btn.dataset.colDelete);if(savedActiveCollectionId===btn.dataset.colDelete)savedActiveCollectionId=null;renderSavedPanel()}});
 host.querySelectorAll("[data-col-remove-rid]").forEach(btn=>{btn.onclick=()=>{setRestaurantInCollection(btn.dataset.colId,+btn.dataset.colRemoveRid,false);renderSavedPanel()}});
 host.querySelectorAll("[data-saved-cols]").forEach(btn=>{btn.onclick=()=>openCollectionMembershipDialog(+btn.dataset.savedCols)});
 host.querySelectorAll("[data-saved-unsave]").forEach(btn=>{btn.onclick=()=>toggleSaveRestaurant(+btn.dataset.savedUnsave)});
}

/* scroll-driven food ring */
const ring=$("ring");
if(ring){
 const dishes=["photo-1574071318508-1cdbab80d002","photo-1563245372-f21724e3856d","photo-1603894584373-5ac82b2ae398","photo-1565299507177-b0ac66763828","photo-1512621776951-a57141f2eefd","photo-1544025162-d76694265947","photo-1540189549336-e6e99c3679fe","photo-1555126634-323283e090fa"];
 dishes.forEach((photo,i)=>{const s=document.createElement("span"),img=document.createElement("img");s.style.transform=`rotate(${i*360/dishes.length}deg) translateY(-${window.innerWidth<500?132:190}px)`;img.src=`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=240&q=78`;img.alt="";img.loading="lazy";s.appendChild(img);ring.appendChild(s)});
 let k=0;addEventListener("scroll",()=>{if(!k){k=1;requestAnimationFrame(()=>{ring.style.transform=`rotate(${scrollY*.25}deg)`;k=0})}},{passive:true});
}

const worldDestinations={
 mexico:["Oaxaca · Mexico","Oaxaca","Mole negro","A deep, slow-built sauce layered with chiles, toasted spices and a little chocolate."],
 "new-york":["New York · United States","New York","New York–style pizza","A wide, foldable slice with a crisp base, bright tomato and bubbling cheese."],
 "new-orleans":["Louisiana · United States","New Orleans","Gumbo","A slow-simmered roux with layered spice, local seafood and Creole tradition."],
 peru:["Lima · Peru","Lima","Ceviche","Fresh fish cured in citrus with ají, red onion and a bright leche de tigre."],
 senegal:["Dakar · Senegal","Dakar","Thieboudienne","Senegal's celebrated rice and fish, cooked with tomato and vegetables."],
 morocco:["Marrakech · Morocco","Marrakech","Chicken tagine","Tender chicken, preserved lemon and olives gently cooked with warm spices."],
 italy:["Campania · Italy","Naples","Pizza Margherita","A blistered Neapolitan crust, sweet tomato, milky mozzarella and basil."],
 lebanon:["Beirut · Lebanon","Beirut","Mezze & hummus","Velvety chickpea hummus, olive oil and a table made for sharing."],
 india:["Delhi · India","Delhi","Butter chicken","Tandoor-kissed chicken in a gently spiced tomato and butter sauce."],
 thailand:["Bangkok · Thailand","Bangkok","Pad Thai","Tamarind-bright noodles wok-tossed with peanuts, lime and fresh herbs."],
 "south-korea":["Seoul · South Korea","Seoul","Bibimbap","A colorful bowl of rice, seasonal vegetables, gochujang and a sizzling finish."],
 japan:["Tokyo · Japan","Tokyo","Edomae sushi","Seasoned rice and carefully prepared seafood, shaped by craft and season."],
 france:["Île-de-France · France","Paris","Butter croissant","Laminated pastry with delicate crisp layers and a tender, buttery center."]
};
const mapTrack=$("world-map-track"),mapTemplate=mapTrack?.querySelector(".world-map"),worldDetail=$("world-detail");
if(mapTrack&&mapTemplate){
 const repeat=mapTemplate.cloneNode(true);
 repeat.setAttribute("aria-hidden","true");
 repeat.querySelectorAll("button").forEach(button=>{
  const marker=document.createElement("span");
  marker.className=button.className;marker.dataset.destination=button.dataset.destination;
  marker.dataset.code=button.dataset.code;marker.style.cssText=button.style.cssText;
  marker.setAttribute("aria-hidden","true");button.replaceWith(marker);
 });
 mapTrack.appendChild(repeat);
}
const hideWorldDestination=()=>{
 if(worldDetail)worldDetail.hidden=true;
 document.querySelectorAll(".world-marker").forEach(marker=>{
  if(marker instanceof HTMLButtonElement)marker.setAttribute("aria-pressed","false");
  marker.classList.remove("is-active");
 });
};
const showWorldDestination=(button,select=false)=>{
 const place=worldDestinations[button.dataset.destination];
 if(!place)return;
 if(select)document.querySelectorAll(".world-marker").forEach(marker=>{
  const active=marker.dataset.destination===button.dataset.destination;
  if(marker instanceof HTMLButtonElement)marker.setAttribute("aria-pressed",String(active));
  marker.classList.toggle("is-active",active);
 });
 $("world-region").textContent=place[0];$("world-city").textContent=place[1];$("world-food").textContent=place[2];$("world-description").textContent=place[3];
 if(worldDetail)worldDetail.hidden=false;
};
const worldExperience=worldDetail?.closest(".world-experience");
const nearestWorldMarker=(x,y)=>{
 const globe=worldExperience?.querySelector(".world-globe"),bounds=globe?.getBoundingClientRect();
 if(!bounds)return null;
 let nearest=null,nearestDistance=Infinity;
 mapTrack?.querySelectorAll(".world-marker").forEach(marker=>{
  const rect=marker.getBoundingClientRect(),centerX=rect.left+rect.width/2,centerY=rect.top+rect.height/2;
  if(centerX<bounds.left||centerX>bounds.right||centerY<bounds.top||centerY>bounds.bottom)return;
  const distance=(centerX-x)**2+(centerY-y)**2;
  if(distance<nearestDistance){nearest=marker;nearestDistance=distance}
 });
 return nearest;
};
worldExperience?.addEventListener("pointermove",event=>{
 if(event.pointerType!=="mouse")return;
 const marker=event.target.closest(".world-marker");
 if(marker){showWorldDestination(nearestWorldMarker(event.clientX,event.clientY)||marker,true);return}
 if(event.target.closest("#world-detail")||document.activeElement?.matches(".world-marker"))return;
 hideWorldDestination();
});
worldExperience?.addEventListener("pointerleave",event=>{
 if(event.pointerType==="mouse"&&!worldExperience.contains(document.activeElement))hideWorldDestination();
});
worldExperience?.addEventListener("focusin",event=>{
 const marker=event.target.closest(".world-marker");
 if(marker)showWorldDestination(marker,true);
});
worldExperience?.addEventListener("focusout",event=>{
 if(!worldExperience.contains(event.relatedTarget))hideWorldDestination();
});
mapTrack?.addEventListener("click",event=>{
 const marker=event.target.closest(".world-marker");
 if(marker)showWorldDestination(nearestWorldMarker(event.clientX,event.clientY)||marker,true);
 else hideWorldDestination();
});

/* cart badge on load + a one-time welcome toast after a redirecting login */
cSave();
const _w=ld("nomo_welcome",null);
if(_w){sv("nomo_welcome",null);setTimeout(()=>toast("Welcome, "+_w),250)}