/**
 * The restaurant menus of the year-round Casa Nizuc, shown in a pop-up with a tab for each part of the menu (client 2026-12-10: "not like a
 * PDF, more like the website"). Keyed by the restaurant's slug; a restaurant without an entry here keeps the plain menu section.
 * The text is the client's menu, word for word, in English and in Spanish: the pop-up shows English first and has an English / Español switch
 * (client 2026-12-22). Ashan has the prices of the client's Soft Opening dinner menu (MXN); Zait and Noam have none yet.
 */

export interface MenuItem {
  name: string;
  /** The Spanish name, when the menu has one. */
  nameEs?: string;
  text?: string;
  textEs?: string;
  /** The price as printed, e.g. "MX$ 120.00" (a dish without one on the client's menu has none). */
  price?: string;
  /** The supplement line printed after the description, e.g. "MX$280" (shown as "Sup. MX$280"). */
  sup?: string;
  /** A small gold line under the description (the coffees: "Hot · Kosher Pareve"). */
  tag?: string;
  tagEs?: string;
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
  labelEs?: string;
  sections: MenuSection[];
}

export interface VenueMenu {
  title: string;
  /** The restaurant's name as its logo writes it (Ashan's tildes), shown above the menu; the title in capitals when missing. */
  wordmark?: string;
  subtitle: string;
  subtitleEs?: string;
  /** A small line above the sections ("Soft Opening Menu · Dinner Menu"). */
  kicker?: string;
  kickerEs?: string;
  /** The line under the menu about the prices. */
  priceNote?: string;
  priceNoteEs?: string;
  tabs: MenuTab[];
  /** The line under the menu, as on the client's printed menu. */
  footer: string;
}

/** Client 2026-12-23: the Sushi tab of Ashan (the Zait, Rainbow... rolls) is off for now. Set to true to bring it back. */
const SHOW_ASHAN_SUSHI = false;

// The client's Soft Opening dinner menu (OpenTable PDFs, 2026-12-22), English and Spanish, with its prices. The Sushi tab is from the earlier menu (no prices): the new dinner menu has no sushi.
const ASHAN: VenueMenu = {
  title: "Ashan",
  wordmark: "ÃSHÃN",
  subtitle: "Steak House at Casa Nizuc",
  subtitleEs: "Steak House en Casa Nizuc",
  kicker: "Soft Opening Menu · Dinner Menu",
  kickerEs: "Menú de Soft Opening · Menú de cena",
  priceNote: "All prices are in Mexican pesos (MXN) and include 16% VAT.",
  priceNoteEs: "Todos los precios están en pesos mexicanos (MXN) e incluyen 16% de IVA.",
  footer: "F&B by Diamond Club Vacations",
  tabs: [
    {
      label: "To Begin",
      labelEs: "Para comenzar",
      sections: [
        {
          title: "To Begin",
          titleEs: "Para comenzar",
          items: [
            {
              name: "Bread with Dips",
              nameEs: "Pan con dips",
              text: "Cauliflower dip, chimichurri and Casa Nizuc chiles. Vegan.",
              textEs: "Dip de coliflor, chimichurri y chiles Casa Nizuc. Vegano.",
              price: "MX$ 120.00",
            },
            {
              name: "Bluefin Tuna",
              nameEs: "Atún aleta azul",
              text: "Fresh bluefin tuna, puffed rice and crispy fried seaweed, balancing freshness with delicate marine aromas. Contains soy.",
              textEs: "Atún fresco aleta azul, arroz inflado y algas fritas; un juego de frescura y aromas marinos. Contiene soya.",
              price: "MX$ 690.00",
              sup: "MX$280",
            },
            {
              name: "Beef Carpaccio",
              nameEs: "Carpaccio de res",
              text: "Thinly sliced beef with olive oil, capers and garlic confit. Gluten free.",
              textEs: "Láminas finas de res con aceite de oliva, alcaparras y ajo confitado. Sin gluten.",
              price: "MX$ 580.00",
              sup: "MX$180",
            },
            {
              name: "Crispy Rice",
              nameEs: "Arroz crujiente",
              text: "Golden crispy rice, avocado and braised short rib, with pickled red onion and toasted sesame seeds.",
              textEs: "Arroz dorado y crujiente, aguacate y short rib braseado, con cebolla morada y ajonjolí tostado.",
              price: "MX$ 490.00",
            },
            {
              name: "Smoked Brisket Tacos",
              nameEs: "Tacos de brisket ahumado",
              text: "Slow-smoked beef brisket served with avocado cream and fresh cilantro.",
              textEs: "Brisket de res ahumado lentamente, acompañado de crema de aguacate y cilantro fresco.",
              price: "MX$ 580.00",
              sup: "MX$180",
            },
          ],
        },
      ],
    },
    {
      label: "Salads",
      labelEs: "Ensaladas",
      sections: [
        {
          title: "Salads",
          titleEs: "Ensaladas",
          items: [
            {
              name: "Ashan Salad",
              nameEs: "Ensalada Ashan",
              text: "Fresh, crisp lettuce, house-made Caesar dressing and croutons with garlic confit. Vegan; gluten free.",
              textEs: "Lechugas frescas y crujientes, aderezo César de la casa y crutones con ajo confitado. Vegano; sin gluten.",
              price: "MX$ 410.00",
            },
            {
              name: "Heirloom Tomato Salad",
              nameEs: "Ensalada de betabel y tomates heirloom",
              text: "Heirloom tomatoes with fresh herbs, extra-virgin olive oil, vinegar and vegan feta. Gluten free; vegan.",
              textEs: "Tomates heirloom, hierbas frescas, aceite de oliva extra virgen, vinagre y feta vegano. Sin gluten; vegano.",
              price: "MX$ 410.00",
            },
            {
              name: "Leek & Potato Velouté",
              nameEs: "Crema de poro y papa",
              text: "Leek and potato velouté simmered in vegetable broth, with extra-virgin olive oil and fresh chives. Gluten free; vegan.",
              textEs: "Crema de poro y papa cocinada en fondo de vegetales, con aceite de oliva extra virgen y cebollín fresco. Sin gluten; vegano.",
              price: "MX$ 310.00",
            },
          ],
        },
      ],
    },
    {
      label: "Sushi",
      labelEs: "Sushi",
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
      labelEs: "Del mar",
      sections: [
        {
          title: "From the Sea",
          titleEs: "Del mar",
          items: [
            {
              name: "Fire-Grilled Zarandeado Fish",
              nameEs: "Pescado zarandeado",
              text: "Fresh fish marinated with spices and citrus, grilled over glowing embers until delicately charred and smoky outside while remaining succulent within. Gluten free.",
              textEs: "Pescado fresco marinado con especias y cítricos, terminado sobre la brasa hasta lograr una piel delicadamente ahumada y una carne jugosa. Sin gluten.",
              price: "MX$ 1,290.00",
            },
            {
              name: "Ember-Grilled Hamachi",
              nameEs: "Hamachi a la brasa",
              text: "Fresh hamachi grilled over embers and served with olive oil, lemon and aromatic herbs. Gluten free.",
              textEs: "Hamachi fresco cocinado sobre brasas, acompañado de aceite de oliva, limón y hierbas aromáticas. Sin gluten.",
              price: "MX$ 980.00",
            },
          ],
        },
      ],
    },
    {
      label: "From the Grill",
      labelEs: "De la parrilla",
      sections: [
        {
          title: "From the Grill",
          titleEs: "De la parrilla",
          items: [
            {
              name: "Rib Eye",
              text: "A flavorful beef cut grilled over embers, with a satisfying texture. Gluten free.",
              textEs: "Corte de res asado a la brasa, de textura firme y sabor profundo. Sin gluten.",
              price: "MX$ 1,350.00",
            },
            {
              name: "Teres Major/Petit Filet",
              text: "Tender beef cut, cooked to your preferred doneness. Gluten free.",
              textEs: "Corte tierno de res, cocinado al punto deseado. Sin gluten.",
              price: "MX$ 990.00",
            },
            {
              name: "Lamb Chops",
              nameEs: "Chuletas de cordero",
              text: "Lamb chops seared over glowing embers. Gluten free.",
              textEs: "Chuletas de cordero selladas a la brasa. Sin gluten.",
              price: "MX$ 1,900.00",
              sup: "MX$650",
            },
            {
              name: "Cowboy",
              text: "Premium bone-in ribeye cut grilled over glowing embers. Gluten free.",
              textEs: "Corte premium de res asado a las brasas. Sin gluten.",
              price: "MX$ 1,650.00",
              sup: "MX$350",
            },
          ],
        },
      ],
    },
    {
      label: "Vegetables",
      labelEs: "Vegetales",
      sections: [
        {
          title: "Vegetables Transformed by Fire",
          titleEs: "Vegetales transformados por el fuego",
          items: [
            {
              name: "French Fries",
              nameEs: "Papas fritas",
              price: "MX$ 240.00",
            },
            {
              name: "Ember-Grilled Asparagus",
              nameEs: "Espárragos a la brasa",
              text: "Fresh asparagus finished over the embers, with an extra-virgin olive oil emulsion and crisp garlic chips. Gluten free; vegan.",
              textEs: "Espárragos frescos terminados sobre la brasa, con emulsión de aceite de oliva extra virgen y chips de ajo. Sin gluten; vegano.",
              price: "MX$ 240.00",
            },
            {
              name: "Smoked Green Beans",
              nameEs: "Ejotes ahumados",
              text: "Lightly smoked, fire-grilled green beans with black garlic and hazelnut mousse. Gluten free; vegan.",
              textEs: "Terminados sobre el fuego y ligeramente ahumados, acompañados de ajo negro y una delicada mousse de avellana. Sin gluten; vegano.",
              price: "MX$ 220.00",
            },
            {
              name: "Truffle-Scented Mashed Potatoes",
              nameEs: "Puré de papa con aroma de trufa",
              text: "Creamy mashed potatoes delicately infused with truffle. Gluten free; vegan.",
              textEs: "Puré de papa cremoso, delicadamente perfumado con trufa. Sin gluten; vegano.",
              price: "MX$ 240.00",
            },
            {
              name: "Glazed Carrots",
              nameEs: "Zanahorias glaseadas",
              text: "Slow-roasted carrots finished with a balsamic glaze and aromatic pixtle. Gluten free; vegan.",
              textEs: "Zanahorias asadas lentamente, terminadas con glaseado de vinagre balsámico y un toque aromático de pixtle. Sin gluten; vegano.",
              price: "MX$ 220.00",
            },
            {
              name: "Confit Artichoke Hearts",
              nameEs: "Corazones de alcachofa confitados",
              text: "Tender artichoke hearts slowly confited in coconut oil and infused with lemongrass. Gluten free; vegan.",
              textEs: "Tiernos corazones de alcachofa confitados lentamente en aceite de coco y aromatizados con zacate limón. Sin gluten; vegano.",
              price: "MX$ 240.00",
            },
          ],
        },
      ],
    },
    {
      label: "Signature Dishes",
      labelEs: "Especialidades",
      sections: [
        {
          title: "Ashan Signature Dishes",
          titleEs: "Especialidades Ashan",
          items: [
            {
              name: "Chicken Thighs with Aromatic Rice",
              nameEs: "Muslos de pollo con arroz aromático",
              text: "Marinated, slow-cooked chicken thighs served with aromatic rice and fresh herbs. Gluten free.",
              textEs: "Muslos de pollo marinados y cocinados lentamente, acompañados de arroz aromático y hierbas frescas. Sin gluten.",
              price: "MX$ 650.00",
            },
            {
              name: "Chef’s Burger",
              nameEs: "Hamburguesa del chef",
              text: "Juicy beef topped with onion jam, beef bacon and truffle honey, served with potatoes.",
              textEs: "Jugosa carne de res, mermelada de cebolla, tocino de res y miel de trufa, servida con papas.",
              price: "MX$ 580.00",
            },
            {
              name: "Beef Marrow Bones with Rib Eye Cubes",
              nameEs: "Tuétanos de res con cubitos de Rib Eye",
              text: "Marrow bones roasted in a charcoal oven, served with house-made tortillas and Mexican-style refried beans. Gluten free.",
              textEs: "Tuétanos horneados en horno de brasa, servidos con tortillas hechas en casa y frijoles refritos al estilo mexicano. Sin gluten.",
              price: "MX$ 740.00",
            },
          ],
        },
      ],
    },
    {
      label: "Desserts",
      labelEs: "Postres",
      sections: [
        {
          title: "Ashan Desserts",
          titleEs: "Postres Ashan",
          items: [
            {
              name: "Cocoa Fondant",
              nameEs: "Fondant de cacao",
              text: "Warm chocolate cake with a molten center, cocoa crumble and vanilla ice cream. Gluten free; vegan.",
              textEs: "Bizcocho de chocolate caliente con centro líquido, crumble de cacao y helado de vainilla. Sin gluten; vegano.",
              price: "MX$ 360.00",
            },
            {
              name: "Amarena Velvet",
              text: "A creamy espresso dessert with Amarena cherries and marinated blueberries. Gluten free; vegan.",
              textEs: "Textura cremosa de café espresso, cerezas Amarena y arándanos marinados. Sin gluten; vegano.",
              price: "MX$ 360.00",
            },
            {
              name: "Crème Brûlée",
              nameEs: "Crème brûlée",
              price: "MX$ 360.00",
            },
            {
              name: "Apple and Walnut Crumble with Vanilla Ice Cream",
              nameEs: "Crumble de manzana y nuez con helado de vainilla",
              text: "Vegan; contains nuts.",
              textEs: "Vegano; contiene nueces.",
              price: "MX$ 360.00",
            },
            {
              name: "Assorted Ice Creams",
              nameEs: "Helados variados",
              text: "Dulce de leche, cookies & cream or cotton candy. Gluten free; vegan.",
              textEs: "Dulce de leche, galletas con crema o algodón de azúcar. Sin gluten; vegano.",
              price: "MX$ 290.00",
            },
          ],
        },
      ],
    },
    {
      label: "Coffee & Espresso",
      labelEs: "Café y espresso",
      sections: [
        {
          title: "Specialty Coffee & Espresso",
          titleEs: "Café de especialidad y espresso",
          items: [
            {
              name: "Americano Zaj",
              text: "A fragrant hot Americano infused with kosher elderflower syrup and star anise.",
              textEs: "Aromático espresso americano caliente, infusionado con jarabe de flor de saúco kosher y anís estrella.",
              price: "MX$ 390.00",
              tag: "Hot · Kosher Pareve",
              tagEs: "Caliente · Kosher Parve",
            },
            {
              name: "Tonic Kfar",
              text: "Bright tonic water and grapefruit juice paired with a short espresso.",
              textEs: "Refrescante agua tónica y jugo de toronja, acompañados de un espresso corto.",
              price: "MX$ 390.00",
            },
            {
              name: "Affogato Eilat",
              text: "Pareve mango ice cream finished with a double espresso and fresh mint.",
              textEs: "Helado de mango parve terminado con doble espresso y menta fresca.",
              tag: "Iced · Kosher Pareve",
              tagEs: "Frío · Kosher Parve",
            },
            {
              name: "Tonic Hermon",
              text: "Tonic water and coconut water with a few drops of kosher vanilla syrup and a shot of espresso, served cold.",
              textEs: "Agua tónica y agua de coco con unas gotas de jarabe de vainilla kosher y un espresso, servido frío.",
              price: "MX$ 390.00",
              tag: "Iced · Kosher Pareve",
              tagEs: "Frío · Kosher Parve",
            },
            {
              name: "Americano Jerico",
              text: "A warming hot Americano with dehydrated guava and a cinnamon stick.",
              textEs: "Reconfortante espresso americano caliente con guayaba deshidratada y canela en rama.",
              price: "MX$ 390.00",
              tag: "Hot · Kosher Pareve",
              tagEs: "Caliente · Kosher Parve",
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
  subtitleEs: "Mediterráneo en Casa Nizuc",
  footer: "F&B by Diamond Club Vacations",
  tabs: [
    {
      label: "Mezze",
      labelEs: "Mezze",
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
      labelEs: "Entradas",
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
      labelEs: "Ensaladas",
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
      labelEs: "Platos fuertes",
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
      labelEs: "Pastas",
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
      labelEs: "Postres",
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

// The first three tabs are the client's NOAM Coffee & Lounge menu (PDF, 2026-12-23), with its prices (MXN, taxes included); the others are the earlier pastry and grab-and-go menu.
const NOAM: VenueMenu = {
  title: "Noam",
  subtitle: "Cafe Coffee Menu at Casa Nizuc",
  subtitleEs: "Menú de café en Casa Nizuc",
  kicker: "Coffee & Lounge",
  kickerEs: "Cafetería",
  priceNote: "Prices in Mexican Pesos (MXN), taxes included.",
  priceNoteEs: "Precios expresados en Pesos Mexicanos (MXN), incluyen IVA.",
  footer: "F&B by Diamond Club Vacations",
  tabs: [
    {
      label: "Hot Coffees",
      labelEs: "Cafés calientes",
      sections: [
        {
          title: "Hot Coffees",
          titleEs: "Cafés Calientes",
          items: [
            { name: "Single Espresso", nameEs: "Espresso Sencillo", price: "$70" },
            { name: "Double Espresso", nameEs: "Espresso Doble", price: "$85" },
            { name: "Lungo Espresso", nameEs: "Lungo", price: "$95" },
            { name: "Americano Coffee", nameEs: "Espresso Americano", price: "$105" },
            { name: "Caffè Latte", nameEs: "Latte", price: "$130" },
            { name: "Cappuccino", nameEs: "Capuchino", price: "$130" },
            { name: "Caffè Mocha", nameEs: "Mocachino", price: "$145" },
          ],
        },
        {
          title: "Artisanal Syrups",
          titleEs: "Jarabes Artesanales",
          intro: "Add a splash of flavor · $30",
          introEs: "Agrega un toque de sabor · $30",
          compact: true,
          items: [
            { name: "Vanilla", nameEs: "Vainilla" },
            { name: "Cinnamon", nameEs: "Canela" },
            { name: "Hazelnut", nameEs: "Avellana" },
            { name: "Almond", nameEs: "Almendra" },
            { name: "Irish Cream", nameEs: "Crema Irlandesa" },
            { name: "Dark Chocolate", nameEs: "Chocolate Oscuro" },
            { name: "Elderflower" },
            { name: "Chai Tea", nameEs: "Té Chai" },
            { name: "Raspberry", nameEs: "Frambuesa" },
            { name: "Lychee", nameEs: "Lichi" },
          ],
        },
      ],
    },
    {
      label: "Coffee Mixology",
      labelEs: "Mixología con café",
      sections: [
        {
          title: "Coffee Mixology",
          titleEs: "Mixología con Café",
          items: [
            {
              name: "Nahi",
              text: "Orange juice, sparkling water & espresso",
              textEs: "Jugo de naranja, agua mineral y espresso",
              tag: "Citrus Espresso Tonic",
              price: "$150",
            },
            {
              name: "Tamar",
              text: "Raspberry syrup, tonic water & espresso",
              textEs: "Jarabe de frambuesa, agua tónica y espresso",
              tag: "Raspberry Espresso Tonic",
              price: "$150",
            },
            {
              name: "Chai Style",
              text: "Chai tea syrup, ginger syrup & milk",
              textEs: "Jarabe de té chai, jarabe de jengibre y leche",
              tag: "Spiced Chai Latte",
              price: "$150",
            },
            {
              name: "Simja",
              text: "Elderflower syrup, tonic water & espresso",
              textEs: "Jarabe de elderflower, agua tónica y espresso",
              tag: "Floral Espresso Tonic",
              price: "$150",
            },
            {
              name: "Shira",
              text: "Fresh mint, lime juice, simple syrup & espresso",
              textEs: "Menta fresca, jugo de limón, jarabe natural y espresso",
              tag: "Mint Citrus Espresso",
              price: "$150",
            },
          ],
        },
      ],
    },
    {
      label: "Cold Drinks",
      labelEs: "Bebidas frías",
      sections: [
        {
          title: "Soft Drinks & Juices",
          titleEs: "Refrescos y Jugos",
          items: [
            { name: "Pepsi", text: "355 ml", price: "$85" },
            { name: "Pepsi Black", text: "237 ml", price: "$65" },
            { name: "Squirt Grapefruit", nameEs: "Squirt", text: "237 ml", price: "$65" },
            { name: "Squirt Light", text: "237 ml", price: "$65" },
            { name: "Apple Soda", nameEs: "Manzanita", text: "237 ml", price: "$65" },
            { name: "7 Up Lemon-Lime", nameEs: "7 Up", text: "237 ml", price: "$65" },
            { name: "Schweppes Tonic Water", nameEs: "Agua Quina Schweppes", text: "296 ml", price: "$85" },
            { name: "Jumex Orange Juice", nameEs: "Jugo Jumex Naranja", text: "335 ml", price: "$55" },
          ],
        },
        {
          title: "Sparkling Waters",
          titleEs: "Aguas Minerales",
          items: [
            { name: "Sparkling Water", nameEs: "Agua Mineral", text: "300 ml", price: "$65" },
            { name: "Topo Chico", nameEs: "Topo Chico Mineral", text: "600 ml", price: "$90" },
            { name: "Perrier Can", nameEs: "Perrier Lata", text: "330 ml", price: "$120" },
            { name: "S.Pellegrino", text: "750 ml", price: "$170" },
            { name: "Perrier Bottle", nameEs: "Perrier", text: "750 ml", price: "$180" },
          ],
        },
        {
          title: "Energy Drinks",
          titleEs: "Bebidas Energéticas",
          items: [
            { name: "Red Bull", text: "250 ml", price: "$150" },
            { name: "Red Bull Sugar Free", text: "250 ml", price: "$150" },
          ],
        },
        {
          title: "NOAM Experience",
          titleEs: "Experiencia NOAM",
          intro: "Crafted with selected beans & dedicated barista service in a serene atmosphere.",
          introEs: "Cafés elaborados con granos seleccionados y servicio de barista en un ambiente sereno.",
          items: [],
        },
      ],
    },
    {
      label: "Fine Pastries",
      labelEs: "Pastelería fina",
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
      labelEs: "Galletas",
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
      labelEs: "Para llevar · Lácteos",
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
      labelEs: "Para llevar · Carne",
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
      labelEs: "Para llevar · Fruta",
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

/** A row of short names without descriptions, with the Spanish names in the same order. */
const names = (en: string[], es: string[]): MenuItem[] => en.map((name, index) => ({ name, nameEs: es[index] }));

/** The six rotating salads of the Shabbat dinner and lunch. */
const SHABBAT_SALADS: MenuItem[] = [
  {
    name: "Roasted Beetroot Salad",
    nameEs: "Ensalada de Betabel Rostizado",
    text: "Orange segments, pistachios, pomegranate, fresh mint and citrus vinaigrette.",
    textEs: "Gajos de naranja, pistaches, granada, menta fresca y vinagreta cítrica.",
  },
  {
    name: "Heirloom Tomato Salad",
    nameEs: "Ensalada de Tomates Heirloom",
    text: "Pickled shallots, basil, za’atar, aged balsamic and extra virgin olive oil.",
    textEs: "Chalotes encurtidos, albahaca, za’atar, balsámico añejado y aceite de oliva extra virgen.",
  },
  {
    name: "Roasted Cauliflower",
    nameEs: "Coliflor Rostizada",
    text: "Green tahini, toasted almonds, pickled red onion and preserved lemon.",
    textEs: "Tahina verde, almendras tostadas, cebolla morada encurtida y limón en conserva.",
  },
  {
    name: "Crunchy Cabbage Salad",
    nameEs: "Ensalada Crujiente de Col",
    text: "Red and white cabbage, fresh herbs, toasted pistachios and citrus-sesame vinaigrette.",
    textEs: "Col morada y blanca, hierbas frescas, pistaches tostados y vinagreta cítrica de ajonjolí.",
  },
  {
    name: "Broccoli Salad",
    nameEs: "Ensalada de Brócoli",
    text: "Dried cranberries, red onion, toasted sunflower seeds and honey-Dijon vinaigrette.",
    textEs: "Arándanos deshidratados, cebolla morada, semillas de girasol tostadas y vinagreta de miel y Dijon.",
  },
  {
    name: "French Carrot Salad",
    nameEs: "Ensalada Francesa de Zanahoria",
    text: "Finely julienned carrots, black raisins, fresh parsley and orange-lemon vinaigrette.",
    textEs: "Zanahoria en juliana fina, pasas negras, perejil fresco y vinagreta de naranja y limón.",
  },
];

const GARDEN_SALAD = {
  title: "Fresh Garden Salad",
  titleEs: "Ensalada Fresca del Huerto",
  intro: "Mixed leafy greens, radishes, tomatoes, cucumber, red onion and citrus dressing.",
  introEs: "Mezcla de hojas verdes, rábanos, tomates, pepino, cebolla morada y aderezo cítrico.",
  items: [],
};

// The client's "The Shabbat Experience" menu (PDFs, 2026-12-23), English and Spanish: Friday night dinner, Shabbat breakfast, Shabbat lunch and Seudah Shlishit.
// Shown from the Shabbat page. It has no prices (the package is booked on the site).
const SHABBAT: VenueMenu = {
  title: "Shabbat",
  wordmark: "SHABBAT",
  subtitle: "A curated culinary package from Friday evening through Havdalah",
  subtitleEs: "Un paquete culinario curado desde el viernes por la noche hasta Havdalá",
  kicker: "The Shabbat Experience",
  kickerEs: "La Experiencia de Shabat",
  // The closing line of the client's last page, under the Seudah Shlishit menu.
  priceNote: "Shabbat Shalom from Casa Nizuc",
  priceNoteEs: "Shabat Shalom de parte de Casa Nizuc",
  footer: "Casa Nizuc by Diamond Club Vacations",
  tabs: [
    {
      label: "Friday Night Dinner",
      labelEs: "Cena de Shabat",
      sections: [
        {
          title: "Shabbat Table",
          titleEs: "Mesa de Shabat",
          compact: true,
          items: names(["Grape Juice", "Individual Crown Challah", "Salt"], ["Jugo de uva", "Jalá individual en corona", "Sal"]),
        },
        {
          title: "Dips & Mediterranean Mezze",
          titleEs: "Dips y Mezze Mediterráneo",
          compact: true,
          items: names(
            [
              "Hummus with olive oil, za’atar and whole chickpeas",
              "Moroccan Matbucha",
              "Baba Ganoush",
              "Charred Eggplant Carpaccio with Tehina",
              "Charred Hot Peppers & Green Picante Schug",
              "Traditional Gefilte Fish with Red Horseradish",
              "Pickles & Olives",
            ],
            [
              "Hummus con aceite de oliva, za’atar y garbanzos enteros",
              "Matbucha marroquí",
              "Baba ganoush",
              "Carpaccio de berenjena tatemada con tahina",
              "Chiles tatemados y schug verde picante",
              "Gefilte fish tradicional con rábano picante rojo",
              "Pepinillos y aceitunas",
            ],
          ),
        },
        GARDEN_SALAD,
        {
          title: "Rotating Salad Selection",
          titleEs: "Selección Rotativa de Ensaladas",
          intro: "Chef’s Selection of Two Salads",
          introEs: "Selección del chef de dos ensaladas",
          items: SHABBAT_SALADS,
        },
        {
          title: "First Course | Fish",
          titleEs: "Primer Tiempo | Pescado",
          items: [
            {
              name: "Moroccan-Style Salmon",
              nameEs: "Salmón al Estilo Marroquí",
              text: "Braised in a fragrant sauce of tomatoes, peppers, garlic and Moroccan spices.",
              textEs: "Estofado en una aromática salsa de tomates, pimientos, ajo y especias marroquíes.",
            },
          ],
        },
        {
          title: "Second Course | Soup",
          titleEs: "Segundo Tiempo | Sopa",
          items: [{ name: "Traditional Chicken Soup with Matzah Balls", nameEs: "Sopa Tradicional de Pollo con Bolitas de Matzá" }],
        },
        {
          title: "Main Course",
          titleEs: "Plato Fuerte",
          items: [
            {
              name: "Slow-Braised Boneless Beef Short Rib",
              nameEs: "Costilla Corta de Res sin Hueso Braseada a Fuego Lento",
              text: "Classic Bordelaise sauce.",
              textEs: "Salsa bordelesa clásica.",
            },
            {
              name: "Chicken Thighs with Spinach & Exotic Mushrooms",
              nameEs: "Muslos de Pollo con Espinaca y Hongos Exóticos",
              text: "Boneless chicken thighs filled with baby spinach and exotic mushrooms, finished with a black pepper and red wine jus.",
              textEs: "Muslos de pollo deshuesados rellenos de espinaca baby y hongos exóticos, terminados con jus de pimienta negra y vino tinto.",
            },
          ],
        },
        {
          title: "Accompaniments",
          titleEs: "Guarniciones",
          compact: true,
          items: names(["Silky Potato Purée", "Fire-Charred Root Vegetables"], ["Puré sedoso de papa", "Vegetales de raíz tatemados al fuego"]),
        },
        {
          title: "Children’s Menu",
          titleEs: "Menú Infantil",
          compact: true,
          items: names(["Golden Crispy Chicken Schnitzel", "Mashed Potatoes"], ["Schnitzel crujiente y dorado de pollo", "Puré de papa"]),
        },
        {
          title: "Dessert",
          titleEs: "Postres",
          items: [
            {
              name: "Apple Crumble",
              nameEs: "Crumble de Manzana",
              text: "Cinnamon-spiced apples with a golden crumble, served with parve vanilla gelato.",
              textEs: "Manzanas especiadas con canela y crumble dorado, servido con gelato parve de vainilla.",
            },
            {
              name: "Seasonal Fresh Fruit",
              nameEs: "Fruta Fresca de Temporada",
              text: "A selection of beautifully presented seasonal fruits.",
              textEs: "Selección de frutas de temporada delicadamente presentadas.",
            },
          ],
        },
      ],
    },
    {
      label: "Shabbat Breakfast",
      labelEs: "Desayuno de Shabat",
      sections: [
        {
          title: "Beverages",
          titleEs: "Bebidas",
          compact: true,
          items: names(
            ["Coffee & Tea", "Orange Juice or Green Juice", "Grape Juice Available"],
            ["Café y té", "Jugo de naranja o jugo verde", "Jugo de uva disponible"],
          ),
        },
        {
          title: "Breakfast Selection",
          titleEs: "Selección de Desayuno",
          compact: true,
          items: names(["Cereal & Milk", "Yogurts"], ["Cereal y leche", "Yogures"]),
        },
        {
          title: "Salads & Savory Selections",
          titleEs: "Ensaladas y Selección Salada",
          compact: true,
          items: names(
            [
              "Crudité Platter & Dips",
              "Israeli Salad",
              "Egg Salad",
              "Hard-Boiled Eggs",
              "Two Additional Salads – Chef’s Choice",
              "Olives",
              "Nuts",
              "Sliced Cheese",
              "Mini Challah Rolls",
            ],
            [
              "Tabla de crudités y dips",
              "Ensalada israelí",
              "Ensalada de huevo",
              "Huevos duros",
              "Dos ensaladas adicionales a elección del chef",
              "Aceitunas",
              "Frutos secos",
              "Queso rebanado",
              "Mini bollos de jalá",
            ],
          ),
        },
        {
          title: "Fruit, Cakes & Pastries",
          titleEs: "Fruta, Pasteles y Repostería",
          items: [
            { name: "Assorted Fruit Platter", nameEs: "Tabla de frutas de temporada" },
            {
              name: "Assorted Cake & Pastry Platter",
              nameEs: "Tabla surtida de pasteles y repostería",
              text: "Chocolate Kokosh Cake & Cheesecake · Chocolate & Cinnamon Rugelach",
              textEs: "Pastel kokosh de chocolate y cheesecake · Rugelach de chocolate y canela",
            },
          ],
        },
      ],
    },
    {
      label: "Shabbat Lunch",
      labelEs: "Almuerzo de Shabat",
      sections: [
        {
          title: "Shabbat Table",
          titleEs: "Mesa de Shabat",
          compact: true,
          items: names(["Grape Juice", "Challah", "Salt"], ["Jugo de uva", "Jalá", "Sal"]),
        },
        {
          title: "Dips & Mediterranean Mezze",
          titleEs: "Dips y Mezze Mediterráneo",
          compact: true,
          items: names(
            [
              "Hummus with tehina, olive oil, za’atar and whole chickpeas",
              "Moroccan Matbucha",
              "Baba Ganoush",
              "Charred Hot Peppers & Green Picante Schug",
              "Traditional Gefilte Fish with Red Horseradish",
              "Pickles & Olives",
            ],
            [
              "Hummus con tahina, aceite de oliva, za’atar y garbanzos enteros",
              "Matbucha marroquí",
              "Baba ganoush",
              "Chiles tatemados y schug verde picante",
              "Gefilte fish tradicional con rábano picante rojo",
              "Pepinillos y aceitunas",
            ],
          ),
        },
        GARDEN_SALAD,
        {
          title: "Rotating Salad Selection",
          titleEs: "Selección Rotativa de Ensaladas",
          intro: "Chef’s Selection of Two Salads (distinct from Friday night)",
          introEs: "Selección del chef de dos ensaladas (distintas a las del viernes por la noche)",
          items: SHABBAT_SALADS,
        },
        {
          title: "First Course | Fish",
          titleEs: "Primer Tiempo | Pescado",
          items: [
            {
              name: "Honey-Dijon Crusted Salmon",
              nameEs: "Salmón con Costra de Miel y Mostaza Dijon",
              text: "Finished with a golden, crispy panko crust.",
              textEs: "Terminado con una crujiente costra dorada de panko.",
            },
          ],
        },
        {
          title: "Main Course",
          titleEs: "Plato Fuerte",
          intro: "All main course components served together on one individual plate.",
          introEs: "Todos los componentes del plato fuerte se sirven juntos en un solo plato individual.",
          items: [
            {
              name: "Slow-Cooked Beef Cholent",
              nameEs: "Cholent de Res a Fuego Lento",
              text: "A traditional Shabbat stew, slowly simmered until rich and tender.",
              textEs: "Estofado tradicional de Shabat, cocinado lentamente hasta quedar suave y lleno de sabor.",
            },
            {
              name: "Potato Kugel",
              nameEs: "Kugel de Papa",
              text: "Classic baked potato kugel with a golden crust and tender center.",
              textEs: "Kugel clásico de papa horneado con costra dorada y centro suave.",
            },
            {
              name: "Grilled Pargiot & Crispy Chicken Schnitzel",
              nameEs: "Pargiot a la Parrilla y Schnitzel Crujiente de Pollo",
              text: "Juicy, flame-grilled boneless chicken thighs and golden, crispy chicken schnitzel.",
              textEs: "Jugosos muslos de pollo deshuesados a la parrilla y schnitzel dorado y crujiente.",
            },
            {
              name: "Sliced Pastrami",
              nameEs: "Pastrami Rebanado",
              text: "Delicately sliced, richly seasoned pastrami.",
              textEs: "Pastrami delicadamente rebanado y exquisitamente sazonado.",
            },
          ],
        },
        {
          title: "Dessert",
          titleEs: "Postre",
          items: [
            {
              name: "Pavlova Meringue",
              nameEs: "Merengue Pavlova",
              text: "A delicate, crisp meringue with a soft, cloud-like center.",
              textEs: "Merengue delicado y crujiente con centro suave y ligero.",
            },
          ],
        },
      ],
    },
    {
      label: "Seudah Shlishit",
      labelEs: "Seudá Shlishit",
      sections: [
        {
          title: "Grab & Go Pickup",
          titleEs: "Para Llevar",
          intro: "Available at Café NOAM · 3:00 – 5:00 PM. Each sandwich is served on a challah roll and includes a fresh fruit, a snack, and a soft drink.",
          introEs:
            "Disponible para recoger en Café NOAM · 3:00 – 5:00 PM. Cada sándwich se sirve en pan jalá e incluye una fruta fresca, un snack y un refresco.",
          items: [],
        },
        {
          title: "Sandwich Selection",
          titleEs: "Selección de Sándwiches",
          items: [
            {
              name: "Tuna Sandwich",
              nameEs: "Sándwich de Atún",
              text: "Tuna, lettuce, tomato and cucumber.",
              textEs: "Atún, lechuga, tomate y pepino.",
            },
            {
              name: "Sabich Sandwich",
              nameEs: "Sándwich Sabich",
              text: "Tehina, grilled eggplant, pickles, tomato, shredded lettuce and hard-boiled egg.",
              textEs: "Tahina, berenjena a la parrilla, pepinillos, tomate, lechuga rallada y huevo duro.",
            },
            {
              name: "Egg Salad Sandwich",
              nameEs: "Sándwich de Ensalada de Huevo",
              text: "Egg salad, lettuce and tomato.",
              textEs: "Ensalada de huevo, lechuga y tomate.",
            },
          ],
        },
      ],
    },
  ],
};

export const CASA_NIZUC_MENUS: Record<string, VenueMenu> = {
  ashan: SHOW_ASHAN_SUSHI ? ASHAN : { ...ASHAN, tabs: ASHAN.tabs.filter((tab) => tab.label !== "Sushi") },
  zait: ZAIT,
  noam: NOAM,
  // Not a restaurant: the Shabbat page opens it ("The Shabbat Experience").
  shabbat: SHABBAT,
};
