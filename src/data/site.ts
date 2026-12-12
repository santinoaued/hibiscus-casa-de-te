// TODO: confirm Hibiscus' WhatsApp number. This is the landline in mobile format and may not have WhatsApp.
export const WHATSAPP = '5491127577535';

export const SITE = {
  phone: '011 2757-7535',
  phoneHref: 'tel:+541127577535',
  address: 'Ruta 202 1571',
  city: 'Don Torcuato, Buenos Aires',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hibiscus+Ruta+202+1571+Don+Torcuato',
  reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Hibiscus+casa+de+t%C3%A9+Don+Torcuato',
};

export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
