// Sample menu and catalogue for the proposal: replace with Hibiscus' real items and prices.

type Item = { name: string; price: string; text: string };
type Category = { id: string; tab: string; title: string; note: string; items: Item[] };

export const CARTA: Category[] = [
  {
    id: 'tes', tab: 'Tés', title: 'Tés en hebras', note: '7 opciones, en tetera',
    items: [
      { name: 'Hibiscus y frutos rojos', price: '$4.200', text: 'El de la casa. Rosella, frutilla y frambuesa. Rojo, ácido, sin teína.' },
      { name: 'Earl Grey', price: '$3.900', text: 'Té negro con bergamota. Con leche o con una rodaja de limón.' },
      { name: 'Sencha', price: '$3.900', text: 'Té verde japonés, liviano y vegetal. Se infusiona a 80 grados.' },
      { name: 'Chai especiado', price: '$4.400', text: 'Té negro con canela, cardamomo y jengibre, servido con leche caliente.' },
      { name: 'Rooibos vainilla', price: '$3.900', text: 'Sin teína y suave. Para la tarde o para los chicos.' },
      { name: 'Té helado de hibisco', price: '$4.500', text: 'Rosella en frío con naranja y menta. En verano, en la terraza.' },
      { name: 'Tetera para dos', price: '$7.800', text: 'Cualquier té de la carta en tetera grande, con dos tazas.' },
    ],
  },
  {
    id: 'cafe', tab: 'Café', title: 'Café', note: '6 opciones',
    items: [
      { name: 'Espresso', price: '$2.600', text: 'Corto e intenso. Doble por $3.400.' },
      { name: 'Cortado', price: '$2.900', text: 'Espresso con un poco de leche espumada.' },
      { name: 'Café con leche', price: '$3.400', text: 'En taza grande, para acompañar las medialunas.' },
      { name: 'Flat white', price: '$3.900', text: 'Doble espresso con leche texturizada.' },
      { name: 'Capuchino', price: '$3.900', text: 'Con espuma de leche y cacao amargo.' },
      { name: 'Café helado', price: '$4.200', text: 'Espresso sobre hielo con leche fría.' },
    ],
  },
  {
    id: 'pasteleria', tab: 'Pastelería', title: 'Pastelería casera', note: '8 opciones',
    items: [
      { name: 'Merienda Hibiscus para dos', price: '$19.800', text: 'Tetera para dos, scones con manteca y mermelada y dos porciones de torta.' },
      { name: 'Scones', price: '$3.800', text: 'Dos scones tibios con manteca y mermelada de frutos rojos.' },
      { name: 'Torta de zanahoria', price: '$5.200', text: 'Con nueces y frosting de queso crema.' },
      { name: 'Lemon pie', price: '$5.200', text: 'Masa sablée, crema de limón y merengue tostado.' },
      { name: 'Cheesecake de frutos rojos', price: '$5.600', text: 'Base de galletita y coulis de frambuesa.' },
      { name: 'Alfajores de maicena', price: '$3.300', text: 'Tres, con dulce de leche y coco rallado.' },
      { name: 'Medialunas de manteca', price: '$2.400', text: 'Dos, recién horneadas a la mañana.' },
      { name: 'Budín de limón y amapola', price: '$3.200', text: 'Porción con glaseado de limón.' },
    ],
  },
  {
    id: 'almuerzos', tab: 'Almuerzos', title: 'Almuerzos', note: 'de 12 a 16',
    items: [
      { name: 'Menú del día', price: '$14.500', text: 'Plato del día, bebida y postre. Preguntá qué hay hoy.' },
      { name: 'Quiche de puerros', price: '$9.800', text: 'Con ensalada de hojas verdes.' },
      { name: 'Hojas, pera y queso azul', price: '$10.500', text: 'Con nueces y vinagreta de miel.' },
      { name: 'Sándwich de pollo y palta', price: '$11.200', text: 'En pan de masa madre, con papas rústicas.' },
      { name: 'Tarta de calabaza', price: '$9.800', text: 'Con queso de cabra y cebolla caramelizada.' },
      { name: 'Wok de vegetales', price: '$10.900', text: 'Con arroz yamaní y semillas tostadas.' },
    ],
  },
];

export const DELI = [
  { name: 'Blend Hibiscus', size: 'lata de 100 g', price: '$6.500', order: 'un Blend Hibiscus de 100 g' },
  { name: 'Earl Grey', size: 'lata de 100 g', price: '$5.900', order: 'un Earl Grey de 100 g' },
  { name: 'Sencha', size: 'lata de 100 g', price: '$5.900', order: 'un Sencha de 100 g' },
  { name: 'Mermelada de frutos rojos', size: 'frasco de 350 g', price: '$4.800', order: 'una mermelada de frutos rojos' },
  { name: 'Dulce de leche artesanal', size: 'frasco de 450 g', price: '$5.200', order: 'un dulce de leche artesanal' },
  { name: 'Budín de limón entero', size: 'para 8 porciones', price: '$12.500', order: 'un budín de limón entero' },
  { name: 'Caja para regalar', size: 'dos tés, mermelada y taza', price: '$24.000', order: 'una caja para regalar' },
];
