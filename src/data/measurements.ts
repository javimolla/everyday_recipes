export interface MeasurementEquivalent {
  ingredient: string;
  cup: string;
  tablespoon: string;
  density: 'Ligero' | 'Medio' | 'Pesado';
  visualReference: string;
}

export const measurementEquivalents: MeasurementEquivalent[] = [
  // Harinas y cereales
  { ingredient: 'Harina de trigo', cup: '120g', tablespoon: '8g', density: 'Ligero', visualReference: '1 taza de café = 120g' },
  { ingredient: 'Harina sin gluten', cup: '130g', tablespoon: '8g', density: 'Ligero', visualReference: '1 taza de café = 130g' },
  { ingredient: 'Arroz crudo', cup: '200g', tablespoon: '12g', density: 'Medio', visualReference: '1 taza de café = 200g' },
  { ingredient: 'Avena en copos', cup: '80g', tablespoon: '5g', density: 'Ligero', visualReference: '1 taza de café = 80g' },
  
  // Azúcares y endulzantes
  { ingredient: 'Azúcar blanco', cup: '200g', tablespoon: '12g', density: 'Medio', visualReference: '1 taza de café = 200g' },
  { ingredient: 'Azúcar moreno', cup: '220g', tablespoon: '14g', density: 'Medio', visualReference: '1 taza de café = 220g' },
  { ingredient: 'Miel', cup: '340g', tablespoon: '21g', density: 'Pesado', visualReference: '1 cucharada = 21g' },
  
  // Lácteos y grasas
  { ingredient: 'Mantequilla', cup: '230g', tablespoon: '14g', density: 'Medio', visualReference: '1 cucharada = 14g' },
  { ingredient: 'Aceite', cup: '240ml', tablespoon: '15ml', density: 'Medio', visualReference: '1 cucharada = 15ml' },
  { ingredient: 'Leche', cup: '250ml', tablespoon: '15ml', density: 'Medio', visualReference: '1 taza de café = 250ml' },
  
  // Frutos secos y semillas
  { ingredient: 'Almendras enteras', cup: '140g', tablespoon: '9g', density: 'Medio', visualReference: '1 taza de café = 140g' },
  { ingredient: 'Nueces picadas', cup: '120g', tablespoon: '8g', density: 'Ligero', visualReference: '1 taza de café = 120g' },
  { ingredient: 'Cacahuetes', cup: '150g', tablespoon: '9g', density: 'Medio', visualReference: '1 taza de café = 150g' },
  { ingredient: 'Sésamo', cup: '160g', tablespoon: '10g', density: 'Medio', visualReference: '1 taza de café = 160g' },
  
  // Especias y condimentos
  { ingredient: 'Sal', cup: '300g', tablespoon: '18g', density: 'Pesado', visualReference: '1 cucharada = 18g' },
  { ingredient: 'Pimentón dulce', cup: '100g', tablespoon: '6g', density: 'Ligero', visualReference: '1 cucharada = 6g' },
  { ingredient: 'Comino molido', cup: '120g', tablespoon: '7g', density: 'Ligero', visualReference: '1 cucharadita = 2g' },
  { ingredient: 'Curry en polvo', cup: '120g', tablespoon: '7g', density: 'Ligero', visualReference: '1 cucharada = 7g' },
  
  // Verduras comunes
  { ingredient: 'Cebolla picada', cup: '150g', tablespoon: '9g', density: 'Medio', visualReference: '1 cebolla mediana = 150g' },
  { ingredient: 'Tomate picado', cup: '180g', tablespoon: '11g', density: 'Medio', visualReference: '1 tomate grande = 200g' },
  { ingredient: 'Pimiento picado', cup: '140g', tablespoon: '9g', density: 'Ligero', visualReference: '1 pimiento = 150g' },
  { ingredient: 'Zanahoria rallada', cup: '110g', tablespoon: '7g', density: 'Ligero', visualReference: '1 zanahoria grande = 100g' },
  
  // Hierbas y aromáticos
  { ingredient: 'Perejil picado', cup: '60g', tablespoon: '4g', density: 'Ligero', visualReference: '1 manojo = 30g' },
  { ingredient: 'Cilantro picado', cup: '50g', tablespoon: '3g', density: 'Ligero', visualReference: '1 manojo = 25g' },
  { ingredient: 'Ajo picado', cup: '140g', tablespoon: '9g', density: 'Medio', visualReference: '1 diente = 5g' },
  { ingredient: 'Jengibre rallado', cup: '120g', tablespoon: '8g', density: 'Medio', visualReference: '1 trozo 3cm = 15g' }
];

export const commonMeasurements = {
  volume: {
    'Cucharadita': '5ml',
    'Cucharada': '15ml',
    'Taza de café': '150ml',
    'Taza de té': '200ml',
    'Vaso de agua': '250ml',
    'Vaso de vino': '125ml'
  },
  weight: {
    'Pizca': '1-2g',
    'Cucharadita rasa': '3-5g',
    'Cucharada rasa': '10-15g',
    'Puñado': '30-40g',
    'Puñado grande': '50-60g'
  },
  proteins: {
    'Pechuga de pollo': '200g por unidad',
    'Filete de pescado': '150g por unidad',
    'Huevo mediano': '50g por unidad',
    'Lomo de cerdo': '250g por unidad'
  },
  vegetables: {
    'Cebolla mediana': '150g',
    'Tomate grande': '200g',
    'Pimiento mediano': '150g',
    'Zanahoria grande': '100g',
    'Patata mediana': '150g'
  }
};