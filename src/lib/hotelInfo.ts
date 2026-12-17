export const HOTEL_INFO = {
  name: 'Hotel Jay Palace',
  tagline: 'Hotel • Resort • Restaurant • Weddings & Events',
  address: 'N.H.-52, Opp. Bawdi ka Balaji, Reengus, Near Khatu Shyam Ji, Sikar, Rajasthan',
  shortAddress: 'N.H.-52, Opp. Bawdi ka Balaji, Reengus, Sikar, Rajasthan',
  phoneDisplay: '+91 83024 45555',
  phoneHref: 'tel:+918302445555',
  whatsappNumber: '918302445555',
  availability: '24×7 Open',
  websiteUrl: 'https://hotaljay.vercel.app',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Hotel+Jay+Palace+NH-52+Opp+Bawdi+ka+Balaji+Reengus+Sikar+Rajasthan',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Hotel+Jay+Palace+Reengus+NH-52+Sikar+Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed',
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
