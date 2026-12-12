/**
 * The restaurant menus of the year-round Casa Nizuc, shown in a pop-up with a tab for each part of the menu (client 2026-12-10: "not like a
 * PDF, more like the website"). Keyed by the restaurant's slug; a restaurant without an entry here keeps the plain menu section.
 * No prices (the client's "NO PRICES" menu). The text is the client's menu, in English with the Spanish line under it, word for word.
 */

export interface MenuItem {
  name: string;
  /** The Spanish name, when the menu has one. */
  nameEs?: string;
  text?: string;
  textEs?: string;
}

export interface MenuSection {
  title: string;
  titleEs?: string;
  /** A line of introduction under the title, with its Spanish line (Noam's "Morning Selection"). */
  intro?: string;
  introEs?: string;
  items: MenuItem[];
  /** Short items without a description (the nigiris) are shown as a row of names instead of cards. */
  compact?: boolean;
}

export interface MenuTab {
  /** The tab's label. */
  label: string;
  sections: MenuSection[];
}

export interface VenueMenu {
  title: string;
  /** The restaurant's name as its logo writes it (Ashan's tildes), shown above the menu; the title in capitals when missing. */
  wordmark?: string;
  subtitle: string;
  tabs: MenuTab[];
  /** The line under the menu, as on the client's printed menu. */
  footer: string;
}

const ASHAN: VenueMenu = {
  title: "Ashan",
  wordmark: "ÃSHÃN",
  subtitle: "Steak House at Casa Nizuc",
  footer: "F&B by Diamond Club Vacations",
  tabs: [
    {
      label: "To Begin",
      sections: [
        {
          title: "To Begin",
          titleEs: "Para comenzar",
          items: [
            { name: "Bluefin Tuna", nameEs: "Atún aleta azul", text: "Fresh bluefin tuna with puffed rice and crispy seaweed.", textEs: "Atún fresco aleta azul con arroz inflado y algas crujientes." },
            { name: "Beef Carpaccio", nameEs: "Carpaccio de Res", text: "Thinly sliced beef with olive oil, capers, garlic confit.", textEs: "Láminas finas de res con aceite de oliva, alcaparras, ajo confitado." },
            {
              name: "Crispy Rice",
              nameEs: "Arroz crujiente",
              text: "Golden crispy rice, avocado and braised short rib, with pickled red onion and toasted sesame seeds.",
              textEs: "Arroz dorado y crujiente, aguacate y short rib braseado, con cebolla morada y ajonjolí tostado.",
            },
            {
              name: "Smoked Brisket Tacos",
              nameEs: "Tacos de brisket ahumado",
              text: "Slow-smoked beef brisket served with avocado cream and fresh cilantro.",
              textEs: "Brisket de res ahumado lentamente, acompañado de crema de aguacate y cilantro fresco.",
            },
          ],
        },
      ],
    },
    {
      label: "Salads",
      sections: [
        {
          title: "Salads",
          titleEs: "Ensaladas",
          items: [
            {
              name: "Caesar Salad",
              nameEs: "Ensalada César",
              text: "Fresh, crisp lettuce, house-made Caesar dressing, and croutons with garlic confit.",
              textEs: "Lechugas frescas y crujientes, aderezo César de la casa y crutones con ajo confitado.",
            },
            {
              name: "Heirloom Tomato Salad",
              nameEs: "Ensalada de betabel y tomates heirloom",
              text: "Heirloom tomatoes with fresh herbs, extra-virgin olive oil, vinegar, and vegan feta.",
              textEs: "Tomates heirloom, hierbas frescas, aceite de oliva extra virgen, vinagre y feta vegano.",
            },
            {
              name: "Leek & Potato Velouté",
              nameEs: "Crema de poro y papa",
              text: "Leek and potato velouté simmered in vegetable broth, with extra virgin olive oil and fresh chives.",
              textEs: "Crema de poro y papa cocinada en fondo de vegetales, con aceite de oliva extra virgen y cebollín fresco.",
            },
          ],
        },
      ],
    },
    {
      label: "Sushi",
      sections: [
        {
          title: "Sushi Rolls",
          titleEs: "Rollos de Sushi",
          items: [
            {
              name: "Zait",
              text: "Fresh salmon, avocado, cucumber and Mediterranean herbs, with olive oil, lemon and za’atar.",
              textEs: "Salmón fresco, aguacate, pepino y hierbas mediterráneas, con aceite de oliva, limón y za’atar.",
            },
            {
              name: "Rainbow",
              text: "Sushi roll filled with avocado and cucumber, topped with delicate slices of salmon, tuna and white fish, served with ponzu sauce and toasted sesame seeds.",
              textEs: "Rollo de sushi relleno de aguacate y pepino, cubierto con finas láminas de salmón, atún y pescado blanco, acompañado de salsa ponzu y ajonjolí tostado.",
            },
            {
              name: "Bluefin & Truffle",
              nameEs: "Bluefin & Trufa",
              text: "Bluefin tuna, avocado, and cucumber, topped with thinly sliced tuna, truffle oil, and toasted sesame.",
              textEs: "Atún aleta azul, aguacate y pepino, cubiertos con láminas de atún, aceite de trufa y ajonjolí tostado.",
            },
            {
              name: "Volcano",
              text: "Roll filled with salmon, avocado and cucumber, topped with a creamy, mildly spicy salmon mixture, finished with toasted sesame seeds.",
              textEs: "Relleno de salmón, aguacate y pepino, coronado con una cremosa mezcla ligeramente picante de salmón y ajonjolí.",
            },
            {
              name: "Fire-Roasted Crab",
              nameEs: "Cangrejo tatemado",
              text: "Fire-roasted crab, avocado, cucumber and asparagus, with yuzu emulsion, chives and olive oil.",
              textEs: "Cangrejo tatemado, aguacate, pepino y espárragos, con emulsión de yuzu, cebollín y aceite de oliva.",
            },
            {
              name: "Spicy Tuna Hand",
              text: "Chopped tuna, spicy kosher mayonnaise, avocado, chives, and a touch of chili.",
              textEs: "Atún picado, mayonesa spicy kosher, aguacate, cebollín y toque de chile.",
            },
            {
              name: "Vegetable",
              nameEs: "Vegetariano",
              text: "Fire-roasted eggplant, roasted red pepper, avocado, cucumber, and asparagus, finished with tahini, pomegranate, and miso.",
              textEs: "Berenjena tatemada, pimiento rojo asado, aguacate, pepino y espárragos, terminados con tahini, granada y miso.",
            },
            {
              name: "Hamachi Hand",
              text: "Fresh hamachi, scallion, cucumber, and citrusy ponzu sauce.",
              textEs: "Hamachi fresco, cebollín, pepino y salsa ponzu cítrica.",
            },
          ],
        },
        {
          title: "Nigiris",
          compact: true,
          items: [
            { name: "Salmon", nameEs: "Salmón" },
            { name: "Tuna", nameEs: "Atún" },
            { name: "O-toro" },
            { name: "Hamachi" },
            { name: "Catch of the Day", nameEs: "Pesca del día" },
            { name: "Crab", nameEs: "Cangrejo" },
          ],
        },
      ],
    },
    {
      label: "From the Sea",
      sections: [
        {
          title: "From the Sea",
          titleEs: "Del Mar",
          items: [
            {
              name: "Fire-Grilled Zarandeado Fish",
              nameEs: "Pescado zarandeado",
              text: "Fresh salmon, avocado, cucumber and Mediterranean herbs, with olive oil, lemon and za’atar.",
              textEs: "Salmón fresco, aguacate, pepino y hierbas mediterráneas, con aceite de oliva, limón y za’atar.",
            },
            {
              name: "Ember-Grilled Hamachi",
              nameEs: "Hamachi a la brasa",
              text: "Fresh hamachi grilled over embers and served with olive oil, lemon, and aromatic herbs.",
              textEs: "Hamachi fresco cocinado sobre brasas, acompañado de aceite de oliva, limón y hierbas aromáticas.",
            },
          ],
        },
      ],
    },
    {
      label: "From the Grill",
      sections: [
        {
          title: "From the Grill",
          titleEs: "De la Parrilla",
          items: [
            { name: "Tomahawk", text: "Beef cut grilled and finished over glowing embers.", textEs: "Corte de res a la parrilla, terminado sobre brasas." },
            { name: "Rib Eye", text: "A flavorful beef cut grilled over embers, with a satisfying texture.", textEs: "Corte de res asado a la brasa, de textura firme y sabor profundo." },
            { name: "Petit Filet", nameEs: "Teres Major", text: "Tender beef cut, cooked to your preferred doneness.", textEs: "Corte tierno de res, cocinado al punto deseado." },
            { name: "Lamb Chops", nameEs: "Chuletas de Cordero", text: "Lamb chops seared over glowing embers.", textEs: "Chuletas de cordero selladas a la brasa." },
          ],
        },
      ],
    },
    {
      label: "Vegetables",
      sections: [
        {
          title: "Vegetables Transformed by Fire",
          titleEs: "Vegetales transformados por el fuego",
          items: [
            { name: "French Fries" },
            {
              name: "Ember-Grilled Asparagus",
              nameEs: "Espárragos a la brasa",
              text: "Fresh asparagus finished over the embers, with an extra-virgin olive oil emulsion and crisp garlic chips.",
              textEs: "Espárragos frescos terminados sobre la brasa, con emulsión de aceite de oliva extra virgen y chips de ajo.",
            },
            {
              name: "Confit Artichoke Hearts",
              nameEs: "Corazones de alcachofa confitados",
              text: "Tender artichoke hearts slowly confited in coconut oil and infused with lemongrass.",
              textEs: "Tiernos corazones de alcachofa confitados lentamente en aceite de coco y aromatizados con zacate limón.",
            },
            {
              name: "Truffle-Scented Mashed Potatoes",
              nameEs: "Puré de papa con aroma de trufa",
              text: "Creamy mashed potatoes delicately infused with truffle.",
              textEs: "Puré de papa cremoso, delicadamente perfumado con trufa.",
            },
            {
              name: "Glazed Carrots",
              nameEs: "Zanahorias glaseadas",
              text: "Slow-roasted carrots finished with a balsamic glaze and aromatic pixtle.",
              textEs: "Zanahorias asadas lentamente, terminadas con glaseado de vinagre balsámico y un toque aromático de pixtle.",
            },
            {
              name: "Smoked Green Beans",
              nameEs: "Ejotes ahumados",
              text: "Lightly smoked, fire-grilled green beans with black garlic and hazelnut mousse.",
              textEs: "Terminados sobre el fuego y ligeramente ahumados, acompañado de ajo negro y una delicada mousse de avellana.",
            },
          ],
        },
      ],
    },
    {
      label: "Signature Dishes",
      sections: [
        {
          title: "Ashan Signature Dishes",
          titleEs: "Especialidades Ashan",
          items: [
            {
              name: "Chicken Thighs with Aromatic Rice",
              nameEs: "Muslos de pollo con arroz aromático",
              text: "Marinated, slow-cooked chicken thighs served with aromatic rice and fresh herbs.",
              textEs: "Muslos de pollo marinados y cocinados lentamente, acompañados de arroz aromático y hierbas frescas.",
            },
            {
              name: "Chef’s Burger",
              nameEs: "Hamburguesa del chef",
              text: "Juicy beef topped with onion jam, beef bacon, and truffle honey.",
              textEs: "Jugosa carne de res, mermelada de cebolla, tocino de res y miel de trufa.",
            },
            {
              name: "Beef Marrow Bones",
              nameEs: "Tuétanos de res",
              text: "Marrow bones roasted in a charcoal oven, served with house-made tortillas and Mexican-style refried beans.",
              textEs: "Tuétanos horneados en horno de brasa, servidos con tortillas hechas en casa y frijoles refritos al estilo mexicano.",
            },
          ],
        },
      ],
    },
    {
      label: "Desserts",
      sections: [
        {
          title: "Ashan Desserts",
          titleEs: "Postres Ashan",
          items: [
            {
              name: "Cocoa Fondant",
              nameEs: "Fondant de cacao",
              text: "Warm chocolate cake with a molten center, cocoa crumble, and vanilla ice cream.",
              textEs: "Bizcocho de chocolate caliente con centro líquido, crumble de cacao y helado de vainilla.",
            },
            {
              name: "Amarena Velvet",
              text: "A creamy espresso dessert with Amarena cherries and marinated blueberries.",
              textEs: "Textura cremosa de café espresso, cerezas Amarena y arándanos marinados.",
            },
            {
              name: "Crème Brûlée",
              text: "Baked apples with cinnamon, a crisp caramelized walnut crumble, and caramel ice cream.",
              textEs: "Manzanas horneadas con canela, crumble crujiente de nueces caramelizadas y helado de caramelo.",
            },
          ],
        },
      ],
    },
  ],
};

const ZAIT: VenueMenu = {
  title: "Zait",
  subtitle: "Mediterranean at Casa Nizuc",
  footer: "F&B by Diamond Club Vacations",
  tabs: [
    {
      label: "Mezze",
      sections: [
        {
          title: "Mezze",
          items: [
            {
              name: "Roasted Beet Salad",
              nameEs: "Ensalada de betabel rostizado",
              text: "Roasted beets, plant-based feta, pistachios, pomegranate vinaigrette, and fresh mint.",
              textEs: "Betabel rostizado, queso feta vegetal, pistache, vinagreta de granada y menta fresca.",
            },
            {
              name: "Charred Eggplant",
              nameEs: "Berenjena Tatemada",
              text: "Charred eggplant, tahini, pomegranate, and extra-virgin olive oil.",
              textEs: "Berenjena tatemada, tahini, granada y aceite de oliva extra virgen.",
            },
            {
              name: "Traditional Tabbouleh",
              nameEs: "Tabulé Tradicional",
              text: "Bulgur wheat, parsley, fresh mint, heirloom tomatoes, and lemon.",
              textEs: "Trigo bulgur, perejil, menta fresca, tomate heirloom y limón.",
            },
            {
              name: "Plant-Based Labneh",
              nameEs: "Labneh Vegetal",
              text: "Creamy plant-based yogurt, za'atar, extra-virgin olive oil, and Kalamata olives.",
              textEs: "Yogur vegetal de textura cremosa, za'atar, aceite de oliva extra virgen y aceitunas Kalamata.",
            },
            {
              name: "Artisanal Falafel",
              nameEs: "Falafel Artesanal",
              text: "Chickpea fritters with cilantro and Middle Eastern spices.",
              textEs: "Croquetas de garbanzo con cilantro y especias de Medio Oriente.",
            },
            {
              name: "Greek Salad",
              nameEs: "Ensalada Griega",
              text: "Cucumber, heirloom tomatoes, red onion, Kalamata olives, and plant-based feta.",
              textEs: "Pepino, tomate heirloom, cebolla morada, aceitunas Kalamata y queso feta vegetal.",
            },
            {
              name: "Smoked Baba Ganoush",
              nameEs: "Baba Ganoush Ahumado",
              text: "Smoked eggplant, lemon, and extra-virgin olive oil.",
              textEs: "Berenjena ahumada, limón y aceite de oliva extra virgen.",
            },
            {
              name: "Tomato Confit",
              nameEs: "Confitura de Tomate",
              text: "Slow-confit tomatoes, black olives, fresh thyme, and artisanal bread.",
              textEs: "Tomates confitados, aceitunas negras, tomillo fresco y pan artesanal.",
            },
          ],
        },
      ],
    },
    {
      label: "Starters",
      sections: [
        {
          title: "Starters / Soups",
          titleEs: "Entradas / Sopas",
          items: [
            {
              name: "Roasted Tomato Soup",
              nameEs: "Sopa de tomate rostizado",
              text: "Fresh basil, pistachio, and caramelized shallot emulsion.",
              textEs: "Albahaca fresca, pistache y emulsión de echalote caramelizado.",
            },
            {
              name: "Lamb Kebab",
              nameEs: "Kebab de Cordero",
              text: "Grilled lamb kebabs with herbs, Mediterranean spices and tahini sauce.",
              textEs: "Brochetas de cordero a la parrilla con hierbas, especias mediterráneas y salsa tahini.",
            },
            {
              name: "Phyllo Cigars with White Fish",
              nameEs: "Cigarrillos de Pasta Filo con Pescado",
              text: "Crispy phyllo rolls filled with white fish, herbs, and spices.",
              textEs: "Rollitos crujientes de pasta filo rellenos de pescado blanco con hierbas y especias.",
            },
            {
              name: "Beef Kebab",
              nameEs: "Kebab de Res",
              text: "Grilled beef kebabs with aromatic spices and mint and green mango chimichurri.",
              textEs: "Brochetas de res a la parrilla con especias aromáticas y chimichurri de menta y mango verde.",
            },
          ],
        },
      ],
    },
    {
      label: "Salads",
      sections: [
        {
          title: "Salads",
          titleEs: "Ensaladas",
          items: [
            {
              name: "Heirloom Tomato Salad",
              nameEs: "Ensalada de tomate heirloom",
              text: "Heirloom tomatoes, endives, red onion, baby greens, roasted beets and red wine vinaigrette.",
              textEs: "Tomates heirloom, endivias, cebolla morada, hojas tiernas, betabel rostizado y vinagreta de vino tinto.",
            },
            {
              name: "Baby Spinach Salad",
              nameEs: "Ensalada de espinaca baby",
              text: "Dehydrated pear, candied walnuts, Kalamata olives, and honey-Dijon vinaigrette.",
              textEs: "Pera deshidratada, nueces caramelizadas, aceitunas Kalamata y vinagreta de miel y Dijon.",
            },
          ],
        },
      ],
    },
    {
      label: "Main Courses",
      sections: [
        {
          title: "Main Courses",
          titleEs: "Platos Fuertes",
          items: [
            {
              name: "Catch of the Day",
              nameEs: "Pesca del Día",
              text: "Daily fresh catch, grilled or wood-fired, served with Mediterranean vegetables and preserved lemon sauce.",
              textEs: "Selección fresca del día, preparada a la parrilla o al fuego de leña, acompañada de vegetales mediterráneos y salsa de limón en conserva.",
            },
            {
              name: "Braised Short Rib",
              nameEs: "Short rib braseado",
              text: "Slow-braised for 18 hours, served with Yukon Gold potato purée and kosher red wine reduction.",
              textEs: "Cocinado lentamente durante 18 horas, con puré de papa Yukon Gold y reducción de vino tinto kosher.",
            },
            {
              name: "Atlantic Salmon",
              nameEs: "Salmón del Atlántico",
              text: "Za'atar crust, roasted cauliflower purée, and plant-based lemon beurre blanc.",
              textEs: "Costra de za'atar, puré de coliflor rostizada y beurre blanc vegetal al limón.",
            },
            {
              name: "Oven-Roasted Free-Range Chicken",
              nameEs: "Pollo de Libre Pastoreo al Horno",
              text: "Marinated chicken with lemon, garlic, oregano and za’atar, with baby potatoes and seasonal vegetables.",
              textEs: "Pollo marinado con limón, ajo, orégano y za’atar, con papas cambray y vegetales de temporada.",
            },
          ],
        },
      ],
    },
    {
      label: "Pasta",
      sections: [
        {
          title: "Pasta & Specialties",
          titleEs: "Pastas y Especialidades",
          items: [
            {
              name: "Osso Buco Ravioli",
              nameEs: "Ravioles de Ossobuco",
              text: "Fresh pasta filled with slow-cooked osso buco, served with a rich meat reduction and fresh mint oil.",
              textEs: "Pasta fresca rellena de ossobuco cocinado lentamente, acompañada de una intensa reducción de carne y aceite de menta fresca.",
            },
            {
              name: "Grilled Vegetable Lasagna",
              nameEs: "Lasaña de Vegetales a la Parrilla",
              text: "Fresh pasta layered with carefully grilled seasonal vegetables, finished with a delicate traditional aioli infused with truffle.",
              textEs: "Láminas de pasta fresca intercaladas con vegetales de temporada cuidadosamente asados a la parrilla, terminadas con un delicado alioli tradicional perfumado con trufa.",
            },
            {
              name: "Truffle Gnocchi",
              nameEs: "Gnocchi con Trufa",
              text: "Delicate potato gnocchi enveloped in a creamy sauce and perfumed with the distinctive aroma of truffle.",
              textEs: "Gnocchi de papa de textura delicada, bañados en una salsa cremosa y perfumados con el intenso aroma de la trufa.",
            },
          ],
        },
      ],
    },
    {
      label: "Desserts",
      sections: [
        {
          title: "Desserts",
          titleEs: "Postres",
          items: [
            {
              name: "Pavlova",
              text: "Crisp meringue, white chocolate Magnum, cocoa nibs, a selection of berries, and passion fruit crémeux.",
              textEs: "Merengue crujiente, magnum de chocolate blanco, nibs de cacao, selección de frutos rojos y cremoso de maracuyá.",
            },
            {
              name: "Chocolate Cake",
              nameEs: "Pastel de Chocolate",
              text: "Intense chocolate cake with a crisp chocolate crust and moist center, served with whipped cream and vanilla ice cream.",
              textEs: "Chocolate intenso, corteza crujiente de chocolate y centro húmedo, acompañado de crema batida y helado de vainilla.",
            },
            {
              name: "Baklava Crust",
              text: "Baklava, hazelnut, walnut, rose essence, berries, and caramel ice cream.",
              textEs: "Baklava, avellana, nuez, aroma de rosas, frutos rojos y helado de caramelo.",
            },
          ],
        },
        {
          title: "Ice Cream",
          titleEs: "Helados",
          compact: true,
          items: [
            { name: "Chocolate" },
            { name: "Vanilla", nameEs: "Vainilla" },
            { name: "Caramel", nameEs: "Caramelo" },
            { name: "Lemon", nameEs: "Limón" },
          ],
        },
      ],
    },
  ],
};

const NOAM: VenueMenu = {
  title: "Noam",
  subtitle: "Cafe Coffee Menu at Casa Nizuc",
  footer: "F&B by Diamond Club Vacations",
  tabs: [
    {
      label: "Fine Pastries",
      sections: [
        {
          title: "Morning Selection",
          titleEs: "Por la mañana",
          intro: "A refined selection of artisanal pastries, fresh fruits and light morning fare to begin the day.",
          introEs: "Una selección de panadería artesanal, frutas frescas y preparaciones ligeras para comenzar el día.",
          items: [],
        },
        {
          title: "Fine Pastries",
          titleEs: "Panadería Fina",
          items: [
            {
              name: "Butter Croissant",
              nameEs: "Croissant de Mantequilla",
              text: "Classic butter croissant, delicately laminated and freshly baked.",
              textEs: "Hojaldre artesanal, delicadamente laminado y horneado al momento.",
            },
            { name: "Pain au Chocolat", text: "French-style laminated pastry filled with rich chocolate.", textEs: "Hojaldre francés con corazón de chocolate." },
            {
              name: "Croissant Roll",
              text: "Artisanal laminated pastry, crisp on the outside and delicately tender within.",
              textEs: "Hojaldre artesanal, crujiente por fuera y delicadamente suave al centro.",
            },
            {
              name: "Pistachio Croissant",
              nameEs: "Croissant de Pistache",
              text: "French-style croissant filled with silky pistachio cream.",
              textEs: "Hojaldre francés relleno de fina crema de pistache.",
            },
          ],
        },
      ],
    },
    {
      label: "Cookies",
      sections: [
        {
          title: "Soft-Baked Cookies",
          titleEs: "Soft Cookies",
          items: [
            { name: "Nutella", text: "Soft-baked cookie with a luscious chocolate-hazelnut center.", textEs: "Galleta suave con centro cremoso de chocolate y avellana." },
            {
              name: "Chocolate & Marshmallow",
              nameEs: "Chocolate & Malvavisco",
              text: "Chocolate cookie with a delicate marshmallow center and rich cocoa notes.",
              textEs: "Galleta suave con centro cremoso de chocolate y avellana.",
            },
            {
              name: "Pistachio",
              nameEs: "Pistache",
              text: "Soft pistachio cookie with a delicately crisp finish.",
              textEs: "Galleta suave de pistache con textura delicadamente crujiente.",
            },
            { name: "Matcha", text: "Soft Japanese matcha cookie with delicate green tea aromas.", textEs: "Galleta de té verde japonés, suave y aromática." },
          ],
        },
      ],
    },
    // Grab & Go, one tab for each display (client 2026-12-12: "separate tabs", one dairy, one meat, one fruit)
    {
      label: "Grab & Go Dairy",
      sections: [
        {
          title: "Grab & Go",
          titleEs: "Selección para llevar",
          intro: "Double-sealed sandwiches • Refrigerated display",
          introEs: "Sándwiches con doble sellado • Exhibidor refrigerado",
          items: [],
        },
        {
          title: "Vegetarian, Dairy & Fish",
          titleEs: "Vegetariano, lácteos y pescado",
          items: [
            {
              name: "Grilled Vegetable Ciabatta",
              nameEs: "Chapata de Vegetales al Grill",
              text: "Grilled seasonal vegetables, chipotle hummus and fresh spinach.",
              textEs: "Vegetales a la parrilla, hummus de chipotle y espinaca fresca.",
            },
            {
              name: "Smoked Salmon Bagel",
              nameEs: "Bagel de Salmón Ahumado",
              text: "Smoked salmon, hard-boiled egg, capers and cream cheese.",
              textEs: "Salmón ahumado, huevo cocido, alcaparras y queso crema.",
            },
            {
              name: "Mozzarella & Tomato Baguette",
              nameEs: "Baguette de Mozzarella & Tomate",
              text: "Fresh mozzarella, ripe tomatoes, arugula and basil dressing.",
              textEs: "Mozzarella fresca, tomates maduros, arúgula y aderezo de albahaca.",
            },
            {
              name: "Falafel Pita Roll",
              nameEs: "Pita Roll de Falafel",
              text: "Artisanal falafel, hummus, pickles and yogurt.",
              textEs: "Falafel artesanal, hummus, pepinillos y yogur.",
            },
          ],
        },
      ],
    },
    {
      label: "Grab & Go Meat",
      sections: [
        {
          title: "Grab & Go",
          titleEs: "Selección para llevar",
          intro: "Double-sealed sandwiches • Refrigerated display",
          introEs: "Sándwiches con doble sellado • Exhibidor refrigerado",
          items: [],
        },
        {
          title: "Meat Selection",
          titleEs: "Selección de carnes",
          items: [
            {
              name: "Chicken & Pesto Focaccia",
              nameEs: "Focaccia de Pollo & Pesto",
              text: "Grilled chicken, pareve basil pesto and heirloom tomatoes on artisanal focaccia.",
              textEs: "Pollo a la parrilla, pesto de albahaca parve y tomates heirloom en focaccia artesanal.",
            },
            {
              name: "Grilled Beef Pita Roll",
              nameEs: "Pita Roll de Res a la Parrilla",
              text: "Grilled beef, pareve tzatziki, fresh cucumber and red onion.",
              textEs: "Res a la parrilla, tzatziki parve, pepino fresco y cebolla morada.",
            },
            {
              name: "Grilled Chicken Pita Roll",
              nameEs: "Pita Roll de Pollo a la Parrilla",
              text: "Grilled chicken, pareve jocoque, crisp lettuce and tomato.",
              textEs: "Pollo a la parrilla, jocoque parve, lechuga fresca y tomate.",
            },
          ],
        },
      ],
    },
    {
      label: "Grab & Go Fruit",
      sections: [
        {
          title: "Grab & Go",
          titleEs: "Selección para llevar",
          intro: "Fresh fruit, chilled parfaits & sweet treats",
          introEs: "Frutas frescas, parfaits refrigerados y postres",
          items: [],
        },
        {
          title: "Fresh Fruit & Parfaits",
          titleEs: "Frutas & Parfaits",
          items: [
            {
              name: "Seasonal Hand-Held Fruit",
              nameEs: "Fruta de Mano de Temporada",
              text: "Seasonal selection of fresh hand-held fruits.",
              textEs: "Selección de frutas frescas de temporada.",
            },
            {
              name: "Tropical Fruit Cup",
              nameEs: "Vaso de Frutas Tropicales",
              text: "Freshly cut selection of tropical fruits.",
              textEs: "Selección de frutas tropicales frescas, cortadas al momento.",
            },
            {
              name: "Tropical Fruit Parfait",
              nameEs: "Parfait de Frutas Tropicales",
              text: "Creamy yogurt layered with tropical fruits and toasted hazelnuts.",
              textEs: "Yogur cremoso, frutas tropicales y avellanas tostadas.",
            },
            {
              name: "Forest Berry Parfait",
              nameEs: "Parfait de Frutos del Bosque",
              text: "Creamy yogurt layered with forest berries and toasted almonds.",
              textEs: "Yogur cremoso, frutos del bosque y almendras tostadas.",
            },
            {
              name: "Strawberries & Vanilla Cream",
              nameEs: "Fresas & Crema de Vainilla",
              text: "Fresh strawberries, vanilla cream and delicate tapioca pearls.",
              textEs: "Fresas frescas, crema de vainilla y delicada tapioca.",
            },
          ],
        },
      ],
    },
  ],
};

export const CASA_NIZUC_MENUS: Record<string, VenueMenu> = {
  ashan: ASHAN,
  zait: ZAIT,
  noam: NOAM,
};
