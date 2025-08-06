export interface Recipe {
  id: string;
  name: string;
  region: 'Europa' | 'América' | 'Oriental';
  country: string;
  time: number;
  servings: number;
  glutenFree: boolean;
  image: string;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  ingredients: Array<{
    item: string;
    amount: string;
    household: string;
  }>;
  steps: string[];
  techniques: string[];
  tips: string;
}

export const recipes: Recipe[] = [
  // EUROPA
  {
    id: '1',
    name: 'Paella Valenciana Sin Gluten',
    region: 'Europa',
    country: 'España',
    time: 45,
    servings: 4,
    glutenFree: true,
    image: '🥘',
    difficulty: 'Medio',
    nutrition: {
      calories: 520,
      protein: 28,
      carbs: 65,
      fat: 18
    },
    ingredients: [
      { item: 'Arroz bomba', amount: '320g', household: '2 tazas de café colmadas' },
      { item: 'Pollo troceado', amount: '400g', household: '2 pechugas medianas' },
      { item: 'Judías verdes', amount: '200g', household: '2 puñados generosos' },
      { item: 'Tomate rallado', amount: '100g', household: '1 tomate grande' },
      { item: 'Pimiento rojo', amount: '150g', household: '1 pimiento mediano' },
      { item: 'Azafrán', amount: '0.5g', household: '1 sobre pequeño' },
      { item: 'Caldo de pollo', amount: '800ml', household: '4 tazas de té' }
    ],
    steps: [
      'Calentar aceite en paellera y dorar el pollo (8 min)',
      'Añadir judías verdes y pimiento, sofreír (5 min)',
      'Incorporar tomate rallado y cocinar (3 min)',
      'Agregar arroz y mezclar con sofrito (2 min)',
      'Verter caldo caliente con azafrán (1 min)',
      'Cocinar a fuego fuerte 10 min, luego medio-bajo 15 min',
      'Reposar 5 min antes de servir'
    ],
    techniques: ['sofrito', 'coccion-arroz'],
    tips: 'No remover el arroz una vez añadido el caldo. El socarrat (fondo tostado) es la clave de una buena paella.'
  },
  {
    id: '2',
    name: 'Risotto de Setas',
    region: 'Europa',
    country: 'Italia',
    time: 35,
    servings: 4,
    glutenFree: true,
    image: '🍄',
    difficulty: 'Medio',
    nutrition: {
      calories: 450,
      protein: 12,
      carbs: 58,
      fat: 20
    },
    ingredients: [
      { item: 'Arroz Arborio', amount: '300g', household: '1.5 tazas de café' },
      { item: 'Setas variadas', amount: '300g', household: '3 puñados grandes' },
      { item: 'Cebolla', amount: '100g', household: '1 cebolla mediana' },
      { item: 'Vino blanco', amount: '100ml', household: '1/2 vaso de vino' },
      { item: 'Caldo vegetal', amount: '1L', household: '5 tazas de té' },
      { item: 'Parmesano rallado', amount: '80g', household: '6 cucharadas colmadas' },
      { item: 'Mantequilla', amount: '50g', household: '3 cucharadas' }
    ],
    steps: [
      'Saltear setas cortadas hasta dorar (6 min)',
      'En otra sartén, pochar cebolla picada (4 min)',
      'Añadir arroz y tostar ligeramente (2 min)',
      'Verter vino blanco y remover hasta evaporar (2 min)',
      'Incorporar caldo de cucharón en cucharón, removiendo (18 min)',
      'Finalizar con mantequilla y parmesano (2 min)',
      'Servir inmediatamente'
    ],
    techniques: ['saltear', 'coccion-arroz'],
    tips: 'El caldo debe estar siempre caliente. Remover constantemente para liberar el almidón del arroz.'
  },
  {
    id: '3',
    name: 'Moussaka Sin Gluten',
    region: 'Europa',
    country: 'Grecia',
    time: 60,
    servings: 4,
    glutenFree: true,
    image: '🍆',
    difficulty: 'Difícil',
    nutrition: {
      calories: 580,
      protein: 32,
      carbs: 25,
      fat: 38
    },
    ingredients: [
      { item: 'Berenjenas', amount: '800g', household: '2 berenjenas grandes' },
      { item: 'Carne picada cordero', amount: '400g', household: '2 envases pequeños' },
      { item: 'Tomate triturado', amount: '400g', household: '1 lata mediana' },
      { item: 'Queso feta', amount: '150g', household: '1 envase pequeño' },
      { item: 'Yogur griego', amount: '250g', household: '1 tarrina' },
      { item: 'Huevos', amount: '2 unidades', household: '2 huevos' },
      { item: 'Canela molida', amount: '5g', household: '1 cucharadita' }
    ],
    steps: [
      'Cortar berenjenas en rodajas y salar (15 min)',
      'Saltear la carne hasta dorar (8 min)',
      'Añadir tomate triturado y canela, cocinar (12 min)',
      'Asar berenjenas hasta dorar (10 min)',
      'Mezclar yogur, huevos y feta para bechamel (3 min)',
      'Montar capas: berenjena, carne, bechamel (5 min)',
      'Hornear a 180°C hasta gratinar (25 min)'
    ],
    techniques: ['asar', 'gratinar'],
    tips: 'Salar las berenjenas elimina el amargor. La bechamel de yogur es más ligera que la tradicional.'
  },
  {
    id: '4',
    name: 'Salmón Noruego al Eneldo',
    region: 'Europa',
    country: 'Noruega',
    time: 25,
    servings: 4,
    glutenFree: true,
    image: '🐟',
    difficulty: 'Fácil',
    nutrition: {
      calories: 420,
      protein: 35,
      carbs: 8,
      fat: 28
    },
    ingredients: [
      { item: 'Filetes de salmón', amount: '600g', household: '4 filetes medianos' },
      { item: 'Eneldo fresco', amount: '30g', household: '1 manojo pequeño' },
      { item: 'Limón', amount: '1 unidad', household: '1 limón' },
      { item: 'Mostaza de Dijon', amount: '20g', household: '1 cucharada' },
      { item: 'Miel', amount: '15g', household: '1 cucharada' },
      { item: 'Patatas nuevas', amount: '600g', household: '12-15 patatas pequeñas' }
    ],
    steps: [
      'Hervir patatas nuevas con piel (15 min)',
      'Mezclar mostaza, miel y eneldo picado (2 min)',
      'Salpimentar salmón y marcar en sartén (3 min por lado)',
      'Glasear salmón con salsa de mostaza (2 min)',
      'Servir con patatas y rodajas de limón'
    ],
    techniques: ['marcar', 'glasear'],
    tips: 'No cocinar demasiado el salmón, debe quedar rosado en el centro. El eneldo fresco es fundamental.'
  },
  {
    id: '5',
    name: 'Goulash Húngaro',
    region: 'Europa',
    country: 'Hungría',
    time: 50,
    servings: 4,
    glutenFree: true,
    image: '🥩',
    difficulty: 'Medio',
    nutrition: {
      calories: 520,
      protein: 38,
      carbs: 32,
      fat: 26
    },
    ingredients: [
      { item: 'Ternera en cubos', amount: '600g', household: '600g de carne' },
      { item: 'Pimentón dulce', amount: '20g', household: '2 cucharadas colmadas' },
      { item: 'Cebolla', amount: '200g', household: '2 cebollas medianas' },
      { item: 'Pimiento rojo', amount: '150g', household: '1 pimiento grande' },
      { item: 'Tomate', amount: '200g', household: '2 tomates medianos' },
      { item: 'Patatas', amount: '400g', household: '3 patatas medianas' },
      { item: 'Caldo de carne', amount: '500ml', household: '2.5 tazas de té' }
    ],
    steps: [
      'Dorar cubos de ternera en tandas (8 min)',
      'Sofreír cebolla hasta transparente (5 min)',
      'Añadir pimentón y remover rápidamente (30 seg)',
      'Incorporar carne, pimiento y tomate (5 min)',
      'Cubrir con caldo y guisar tapado (25 min)',
      'Agregar patatas cortadas y cocinar (15 min)',
      'Ajustar sazón y servir caliente'
    ],
    techniques: ['dorar', 'guisar'],
    tips: 'El pimentón no debe quemarse o amargará el plato. Usar pimentón húngaro dulce si es posible.'
  },

  // AMÉRICA
  {
    id: '6',
    name: 'Tacos de Pescado Estilo Baja',
    region: 'América',
    country: 'México',
    time: 30,
    servings: 4,
    glutenFree: true,
    image: '🌮',
    difficulty: 'Medio',
    nutrition: {
      calories: 380,
      protein: 28,
      carbs: 35,
      fat: 16
    },
    ingredients: [
      { item: 'Pescado blanco', amount: '500g', household: '4 filetes medianos' },
      { item: 'Tortillas de maíz', amount: '8 unidades', household: '8 tortillas' },
      { item: 'Col blanca', amount: '200g', household: '1/4 de col pequeña' },
      { item: 'Aguacate', amount: '2 unidades', household: '2 aguacates' },
      { item: 'Lime', amount: '3 unidades', household: '3 limas' },
      { item: 'Cilantro', amount: '30g', household: '1 manojo pequeño' },
      { item: 'Chipotle en adobo', amount: '15g', household: '2 chiles' }
    ],
    steps: [
      'Marinar pescado con lima y especias (10 min)',
      'Cortar col en juliana fina (3 min)',
      'Preparar guacamole con aguacate y lima (5 min)',
      'Asar pescado en plancha (3 min por lado)',
      'Calentar tortillas de maíz (1 min)',
      'Montar tacos con pescado, col y guacamole (3 min)',
      'Servir con cilantro y lima'
    ],
    techniques: ['marinar', 'asar-plancha'],
    tips: 'Las tortillas de maíz son naturalmente sin gluten. El pescado debe quedar jugoso, no seco.'
  },
  {
    id: '7',
    name: 'Ceviche Peruano',
    region: 'América',
    country: 'Perú',
    time: 20,
    servings: 4,
    glutenFree: true,
    image: '🐟',
    difficulty: 'Fácil',
    nutrition: {
      calories: 220,
      protein: 26,
      carbs: 18,
      fat: 6
    },
    ingredients: [
      { item: 'Pescado blanco', amount: '500g', household: '500g filete fresco' },
      { item: 'Limones', amount: '8 unidades', household: '8 limones grandes' },
      { item: 'Cebolla morada', amount: '150g', household: '1 cebolla mediana' },
      { item: 'Ají amarillo', amount: '20g', household: '2 ajíes' },
      { item: 'Camote', amount: '300g', household: '2 camotes medianos' },
      { item: 'Maíz cancha', amount: '100g', household: '1/2 taza' },
      { item: 'Cilantro', amount: '20g', household: '1/2 manojo' }
    ],
    steps: [
      'Cortar pescado en cubos de 2cm (5 min)',
      'Hervir camote hasta tierno (15 min)',
      'Cortar cebolla en juliana fina (3 min)',
      'Mezclar pescado con zumo de limón (2 min)',
      'Añadir cebolla, ají y cilantro (2 min)',
      'Marinar en frío 10 minutos',
      'Servir con camote y cancha'
    ],
    techniques: ['cortar-pescado', 'marinar-acido'],
    tips: 'El pescado debe ser súper fresco. El ácido del limón "cocina" el pescado, debe quedar opaco.'
  },
  {
    id: '8',
    name: 'Churrasco Brasileño',
    region: 'América',
    country: 'Brasil',
    time: 25,
    servings: 4,
    glutenFree: true,
    image: '🥩',
    difficulty: 'Fácil',
    nutrition: {
      calories: 480,
      protein: 42,
      carbs: 12,
      fat: 30
    },
    ingredients: [
      { item: 'Entrecot', amount: '800g', household: '4 filetes gruesos' },
      { item: 'Sal marina gruesa', amount: '20g', household: '2 cucharadas' },
      { item: 'Ajo', amount: '6 dientes', household: '6 dientes' },
      { item: 'Perejil', amount: '30g', household: '1 manojo' },
      { item: 'Aceite de oliva', amount: '60ml', household: '4 cucharadas' },
      { item: 'Yuca', amount: '600g', household: '1 yuca mediana' },
      { item: 'Farofa', amount: '100g', household: '1/2 taza' }
    ],
    steps: [
      'Salar generosamente la carne (10 min antes)',
      'Hervir yuca pelada hasta tierna (20 min)',
      'Preparar chimichurri con ajo, perejil y aceite (5 min)',
      'Asar carne a fuego fuerte (4 min por lado)',
      'Dejar reposar la carne (3 min)',
      'Servir con yuca, farofa y chimichurri'
    ],
    techniques: ['asar-fuego-fuerte', 'reposar-carne'],
    tips: 'La sal marina gruesa crea una costra perfecta. La carne debe reposar para redistribuir jugos.'
  },
  {
    id: '9',
    name: 'Empanadas Argentinas Sin Gluten',
    region: 'América',
    country: 'Argentina',
    time: 45,
    servings: 4,
    glutenFree: true,
    image: '🥟',
    difficulty: 'Medio',
    nutrition: {
      calories: 420,
      protein: 22,
      carbs: 38,
      fat: 22
    },
    ingredients: [
      { item: 'Harina sin gluten', amount: '300g', household: '2 tazas colmadas' },
      { item: 'Carne picada', amount: '400g', household: '2 envases' },
      { item: 'Cebolla', amount: '200g', household: '2 cebollas medianas' },
      { item: 'Huevos duros', amount: '2 unidades', household: '2 huevos' },
      { item: 'Aceitunas verdes', amount: '80g', household: '12 aceitunas' },
      { item: 'Comino', amount: '5g', household: '1 cucharadita' },
      { item: 'Pimentón dulce', amount: '10g', household: '1 cucharada' }
    ],
    steps: [
      'Preparar masa con harina sin gluten y agua (10 min)',
      'Sofreír cebolla hasta dorar (8 min)',
      'Añadir carne, comino y pimentón (10 min)',
      'Incorporar huevo duro y aceitunas (2 min)',
      'Estirar masa y cortar círculos (8 min)',
      'Rellenar y cerrar empanadas (10 min)',
      'Hornear a 200°C hasta dorar (15 min)'
    ],
    techniques: ['amasar', 'sofreir', 'hornear'],
    tips: 'La masa sin gluten es más frágil, trabajar con cuidado. El relleno debe estar frío para armar.'
  },
  {
    id: '10',
    name: 'Salmón Teriyaki Canadiense',
    region: 'América',
    country: 'Canadá',
    time: 30,
    servings: 4,
    glutenFree: true,
    image: '🍣',
    difficulty: 'Fácil',
    nutrition: {
      calories: 450,
      protein: 38,
      carbs: 28,
      fat: 22
    },
    ingredients: [
      { item: 'Salmón del Atlántico', amount: '600g', household: '4 filetes' },
      { item: 'Salsa de soja sin gluten', amount: '60ml', household: '4 cucharadas' },
      { item: 'Miel', amount: '30g', household: '2 cucharadas' },
      { item: 'Jengibre fresco', amount: '15g', household: '1 trozo pequeño' },
      { item: 'Arroz basmati', amount: '200g', household: '1 taza' },
      { item: 'Brócoli', amount: '300g', household: '1 brócoli mediano' },
      { item: 'Sésamo', amount: '20g', household: '2 cucharadas' }
    ],
    steps: [
      'Cocinar arroz basmati al vapor (18 min)',
      'Preparar salsa teriyaki con soja, miel y jengibre (3 min)',
      'Marinar salmón en la salsa (10 min)',
      'Saltear brócoli hasta tierno (5 min)',
      'Asar salmón glaseando con teriyaki (8 min)',
      'Tostar sésamo en sartén seca (2 min)',
      'Servir con arroz, brócoli y sésamo'
    ],
    techniques: ['marinar', 'glasear', 'saltear'],
    tips: 'Usar salsa de soja certificada sin gluten. El salmón canadiense tiene textura perfecta para teriyaki.'
  },

  // ORIENTAL
  {
    id: '11',
    name: 'Pad Thai Sin Gluten',
    region: 'Oriental',
    country: 'Tailandia',
    time: 25,
    servings: 4,
    glutenFree: true,
    image: '🍜',
    difficulty: 'Medio',
    nutrition: {
      calories: 420,
      protein: 18,
      carbs: 58,
      fat: 14
    },
    ingredients: [
      { item: 'Fideos de arroz', amount: '300g', household: '1 paquete mediano' },
      { item: 'Gambas peladas', amount: '200g', household: '200g' },
      { item: 'Huevos', amount: '2 unidades', household: '2 huevos' },
      { item: 'Brotes de soja', amount: '150g', household: '1 puñado grande' },
      { item: 'Salsa de pescado', amount: '30ml', household: '2 cucharadas' },
      { item: 'Tamarindo', amount: '20g', household: '1 cucharada pasta' },
      { item: 'Cacahuetes', amount: '60g', household: '1/2 taza' }
    ],
    steps: [
      'Remojar fideos de arroz en agua caliente (8 min)',
      'Preparar salsa con tamarindo y pescado (2 min)',
      'Saltear gambas hasta rosadas (3 min)',
      'Añadir huevos batidos y cuajar (2 min)',
      'Incorporar fideos escurridos y salsa (5 min)',
      'Agregar brotes de soja y saltear (2 min)',
      'Servir con cacahuetes y lima'
    ],
    techniques: ['remojar', 'saltear-wok'],
    tips: 'Los fideos de arroz no deben quedar blandos. El wok debe estar muy caliente para el salteado perfecto.'
  },
  {
    id: '12',
    name: 'Curry Japonés',
    region: 'Oriental',
    country: 'Japón',
    time: 40,
    servings: 4,
    glutenFree: true,
    image: '🍛',
    difficulty: 'Medio',
    nutrition: {
      calories: 480,
      protein: 25,
      carbs: 62,
      fat: 18
    },
    ingredients: [
      { item: 'Ternera en cubos', amount: '400g', household: '400g carne' },
      { item: 'Curry en polvo sin gluten', amount: '25g', household: '3 cucharadas' },
      { item: 'Cebolla', amount: '200g', household: '2 cebollas' },
      { item: 'Zanahoria', amount: '200g', household: '2 zanahorias grandes' },
      { item: 'Patata', amount: '300g', household: '2 patatas medianas' },
      { item: 'Arroz japonés', amount: '200g', household: '1 taza' },
      { item: 'Caldo de ternera', amount: '600ml', household: '3 tazas' }
    ],
    steps: [
      'Cocinar arroz japonés al vapor (18 min)',
      'Dorar cubos de ternera (6 min)',
      'Sofreír cebolla hasta transparente (5 min)',
      'Añadir zanahoria y patata cortadas (3 min)',
      'Incorporar curry en polvo y tostar (1 min)',
      'Cubrir con caldo y guisar (20 min)',
      'Servir sobre arroz caliente'
    ],
    techniques: ['dorar', 'guisar', 'tostar-especias'],
    tips: 'El curry japonés es más suave que el indio. Verificar que el curry en polvo sea sin gluten.'
  },
  {
    id: '13',
    name: 'Bibimbap Coreano',
    region: 'Oriental',
    country: 'Corea del Sur',
    time: 35,
    servings: 4,
    glutenFree: true,
    image: '🍳',
    difficulty: 'Medio',
    nutrition: {
      calories: 520,
      protein: 22,
      carbs: 68,
      fat: 18
    },
    ingredients: [
      { item: 'Arroz blanco', amount: '280g', household: '1.5 tazas' },
      { item: 'Ternera marinada', amount: '200g', household: '200g filetes finos' },
      { item: 'Espinacas frescas', amount: '200g', household: '1 bolsa' },
      { item: 'Zanahoria', amount: '150g', household: '1 zanahoria grande' },
      { item: 'Brotes de soja', amount: '150g', household: '1 puñado' },
      { item: 'Huevos', amount: '4 unidades', household: '4 huevos' },
      { item: 'Gochujang sin gluten', amount: '30g', household: '2 cucharadas' }
    ],
    steps: [
      'Cocinar arroz y mantener caliente (18 min)',
      'Blanquear espinacas y escurrir (3 min)',
      'Saltear zanahoria en juliana (4 min)',
      'Saltear brotes de soja (3 min)',
      'Cocinar ternera marinada (5 min)',
      'Freír huevos con yema líquida (2 min)',
      'Montar bowls con arroz, verduras, carne y huevo'
    ],
    techniques: ['blanquear', 'saltear', 'marinar'],
    tips: 'Cada verdura se cocina por separado para mantener colores y texturas. El gochujang debe ser sin gluten.'
  },
  {
    id: '14',
    name: 'Pollo Kung Pao',
    region: 'Oriental',
    country: 'China',
    time: 20,
    servings: 4,
    glutenFree: true,
    image: '🐔',
    difficulty: 'Fácil',
    nutrition: {
      calories: 380,
      protein: 32,
      carbs: 22,
      fat: 20
    },
    ingredients: [
      { item: 'Pechuga de pollo', amount: '500g', household: '2 pechugas grandes' },
      { item: 'Cacahuetes', amount: '100g', household: '1 taza' },
      { item: 'Pimiento rojo', amount: '150g', household: '1 pimiento' },
      { item: 'Cebolletas', amount: '80g', household: '4 cebolletas' },
      { item: 'Salsa de soja sin gluten', amount: '45ml', household: '3 cucharadas' },
      { item: 'Vinagre de arroz', amount: '15ml', household: '1 cucharada' },
      { item: 'Chiles secos', amount: '6 unidades', household: '6 chiles pequeños' }
    ],
    steps: [
      'Cortar pollo en cubos de 2cm (5 min)',
      'Preparar salsa con soja y vinagre (2 min)',
      'Saltear cacahuetes hasta dorar (2 min)',
      'Saltear pollo hasta cocinar (5 min)',
      'Añadir pimiento y chiles (3 min)',
      'Incorporar salsa y cebolletas (2 min)',
      'Servir inmediatamente caliente'
    ],
    techniques: ['saltear-wok', 'cortar-uniforme'],
    tips: 'El wok debe estar muy caliente. No cocinar demasiado el pollo para que quede tierno.'
  },
  {
    id: '15',
    name: 'Rendang Indonesio',
    region: 'Oriental',
    country: 'Indonesia',
    time: 55,
    servings: 4,
    glutenFree: true,
    image: '🥥',
    difficulty: 'Difícil',
    nutrition: {
      calories: 520,
      protein: 35,
      carbs: 15,
      fat: 36
    },
    ingredients: [
      { item: 'Ternera en cubos', amount: '600g', household: '600g carne' },
      { item: 'Leche de coco', amount: '400ml', household: '1 lata' },
      { item: 'Chalotes', amount: '100g', household: '4 chalotes' },
      { item: 'Jengibre', amount: '30g', household: '1 trozo mediano' },
      { item: 'Galanga', amount: '20g', household: '1 trozo pequeño' },
      { item: 'Chiles rojos', amount: '4 unidades', household: '4 chiles' },
      { item: 'Pasta de tamarindo', amount: '15g', household: '1 cucharada' }
    ],
    steps: [
      'Preparar pasta de especias con chalotes, jengibre y chiles (8 min)',
      'Dorar cubos de ternera (8 min)',
      'Sofreír pasta de especias hasta fragante (5 min)',
      'Añadir carne y leche de coco (2 min)',
      'Cocinar a fuego lento removiendo ocasionalmente (35 min)',
      'Continuar hasta que el líquido se evapore (10 min)',
      'Servir con arroz basmati'
    ],
    techniques: ['preparar-pasta-especias', 'coccion-lenta'],
    tips: 'El rendang auténtico se cocina hasta que está casi seco. La cocción lenta es clave para la textura.'
  }
];