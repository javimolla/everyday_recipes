export interface Technique {
  id: string;
  name: string;
  description: string;
  category: 'Preparación' | 'Cocción' | 'Presentación';
}

export const techniques: Technique[] = [
  {
    id: 'sofrito',
    name: 'Sofrito Perfecto',
    description: 'Técnica fundamental para crear la base aromática de muchos platos. Calentar aceite a temperatura media, añadir cebolla picada finamente y cocinar lentamente hasta que esté transparente y aromática, sin que se dore. Esto libera los azúcares naturales y crea una base de sabor profunda.',
    category: 'Preparación'
  },
  {
    id: 'coccion-arroz',
    name: 'Cocción de Arroz',
    description: 'Para arroz suelto y perfecto, usar la proporción 1:2 (1 taza arroz, 2 tazas líquido). Llevar a ebullición, reducir fuego al mínimo, tapar y cocinar 18 minutos sin destapar. Reposar 5 minutos antes de servir. Nunca remover durante la cocción.',
    category: 'Cocción'
  },
  {
    id: 'saltear',
    name: 'Salteado en Sartén',
    description: 'Técnica de cocción rápida a fuego alto con poco aceite. La sartén debe estar muy caliente antes de añadir los ingredientes. Mover constantemente para evitar que se peguen. Ideal para verduras que deben mantener su textura crujiente.',
    category: 'Cocción'
  },
  {
    id: 'marinar',
    name: 'Marinado Efectivo',
    description: 'Proceso de ablandar y dar sabor a carnes y pescados. Los ácidos (limón, vinagre) ablandan, los aceites mantienen jugosidad, las especias dan sabor. Tiempo mínimo 30 minutos, máximo 24 horas para carnes delicadas.',
    category: 'Preparación'
  },
  {
    id: 'asar',
    name: 'Asado al Horno',
    description: 'Cocción con calor seco que concentra sabores. Precalentar horno, usar temperatura alta inicial para sellar, luego reducir. La carne debe estar a temperatura ambiente antes del asado. Usar termómetro para punto exacto.',
    category: 'Cocción'
  },
  {
    id: 'gratinar',
    name: 'Gratinado Perfecto',
    description: 'Técnica para crear una superficie dorada y crujiente. Usar el grill del horno a máxima potencia, colocar el plato en la parte superior. Vigilar constantemente para evitar que se queme. El resultado debe ser dorado uniforme.',
    category: 'Cocción'
  },
  {
    id: 'marcar',
    name: 'Marcado en Plancha',
    description: 'Técnica para sellar carnes y pescados creando una costra exterior mientras mantiene el interior jugoso. Sartén muy caliente, poco aceite, no mover hasta que se forme la costra natural. Girar una sola vez.',
    category: 'Cocción'
  },
  {
    id: 'glasear',
    name: 'Glaseado de Alimentos',
    description: 'Aplicar una capa brillante y sabrosa usando salsas concentradas. Pincelar repetidamente durante los últimos minutos de cocción. La salsa debe reducirse hasta consistencia de jarabe para adherirse bien.',
    category: 'Presentación'
  },
  {
    id: 'dorar',
    name: 'Dorado de Carnes',
    description: 'Proceso de crear una superficie caramelizada rica en sabor. Sartén caliente, aceite humeante, no sobrecargar la sartén. El dorado correcto crea fondos oscuros que aportan sabor profundo al plato final.',
    category: 'Cocción'
  },
  {
    id: 'guisar',
    name: 'Guisado Tradicional',
    description: 'Cocción lenta en líquido a fuego suave para ablandar carnes duras y concentrar sabores. Sellar la carne primero, añadir líquido cubriendo parcialmente, cocinar tapado. Remover ocasionalmente y ajustar líquido si es necesario.',
    category: 'Cocción'
  },
  {
    id: 'asar-plancha',
    name: 'Asado a la Plancha',
    description: 'Cocción directa sobre superficie muy caliente que marca característicamente los alimentos. La plancha debe estar humeante, aceitar ligeramente el alimento, no la plancha. Crear marcas cruzadas girando 45 grados.',
    category: 'Cocción'
  },
  {
    id: 'marinar-acido',
    name: 'Marinado Ácido',
    description: 'Técnica especial donde el ácido "cocinará" el alimento sin calor, como en el ceviche. El pescado debe ser muy fresco, cortes uniformes, cubrir completamente con ácido. El tiempo exacto evita textura gomosa.',
    category: 'Preparación'
  },
  {
    id: 'asar-fuego-fuerte',
    name: 'Asado a Fuego Fuerte',
    description: 'Técnica para carnes gruesas que requieren sellado rápido. Fuego al máximo, carnes a temperatura ambiente, sellar por todos lados creando costra. Luego reducir calor o mover a zona menos caliente para terminar.',
    category: 'Cocción'
  },
  {
    id: 'reposar-carne',
    name: 'Reposo de Carnes',
    description: 'Paso fundamental después del cocinado. Dejar la carne en lugar templado, cubierta ligeramente, durante 5-10 minutos. Esto redistribuye jugos y garantiza cortes jugosos. Nunca saltar este paso.',
    category: 'Presentación'
  },
  {
    id: 'amasar',
    name: 'Amasado Sin Gluten',
    description: 'Técnica especial para harinas sin gluten que requieren más hidratación y trabajo diferente. Mezclar ingredientes secos primero, añadir líquidos gradualmente. Amasar suavemente hasta conseguir elasticidad.',
    category: 'Preparación'
  },
  {
    id: 'sofreir',
    name: 'Sofreír Ingredientes',
    description: 'Cocción suave en aceite caliente para desarrollar sabores base. Temperatura media, remover frecuentemente, cocinar hasta que los ingredientes estén tiernos y aromáticos sin dorarse excesivamente.',
    category: 'Cocción'
  },
  {
    id: 'hornear',
    name: 'Horneado Controlado',
    description: 'Cocción uniforme con calor envolvente. Precalentar siempre el horno, usar la posición central, no abrir la puerta innecesariamente. Controlar con termómetro interno si es posible para resultados perfectos.',
    category: 'Cocción'
  },
  {
    id: 'remojar',
    name: 'Remojado de Fideos',
    description: 'Técnica para fideos de arroz que requieren hidratación controlada. Agua caliente (no hirviendo), tiempo exacto según grosor. Los fideos deben quedar flexibles pero con textura al dente para el salteado posterior.',
    category: 'Preparación'
  },
  {
    id: 'saltear-wok',
    name: 'Salteado en Wok',
    description: 'Técnica asiática de cocción rápida a fuego muy alto. El wok debe estar humeante, añadir ingredientes en orden de tiempo de cocción, mover constantemente con movimientos envolventes. Cocción express que mantiene texturas.',
    category: 'Cocción'
  },
  {
    id: 'tostar-especias',
    name: 'Tostado de Especias',
    description: 'Proceso que intensifica el sabor de especias y curry en polvo. Sartén seca a fuego medio, remover constantemente, tostar hasta que liberen aroma. Cuidado de no quemar o amargarán el plato.',
    category: 'Preparación'
  },
  {
    id: 'blanquear',
    name: 'Blanqueado de Verduras',
    description: 'Cocción breve en agua hirviendo seguida de choque térmico en agua helada. Mantiene color vibrante y textura crujiente. Tiempo exacto según verdura: espinacas 30 segundos, brócoli 2-3 minutos.',
    category: 'Cocción'
  },
  {
    id: 'cortar-uniforme',
    name: 'Corte Uniforme',
    description: 'Técnica fundamental para cocción pareja. Todos los trozos del mismo tamaño se cocinan al mismo tiempo. Usar cuchillo afilado, cortes decididos, mantener dedos en garra para seguridad.',
    category: 'Preparación'
  },
  {
    id: 'preparar-pasta-especias',
    name: 'Pasta de Especias',
    description: 'Base aromática de la cocina asiática. Machacar ingredientes frescos hasta formar pasta homogénea. Añadir aceite si es necesario. El orden importa: duros primero, hojas al final. Conservar en nevera.',
    category: 'Preparación'
  },
  {
    id: 'coccion-lenta',
    name: 'Cocción Lenta',
    description: 'Método de cocción prolongada a temperatura baja que transforma ingredientes duros en tiernos. Remover ocasionalmente, añadir líquido si es necesario. La paciencia es clave para texturas perfectas.',
    category: 'Cocción'
  },
  {
    id: 'cortar-pescado',
    name: 'Corte de Pescado Crudo',
    description: 'Técnica específica para pescado destinado a marinado ácido. Cuchillo muy afilado, cortes limpios y decididos, cubos uniformes de 1.5-2cm. Trabajar rápido manteniendo cadena de frío.',
    category: 'Preparación'
  }
];