import type { OrderRecord, Product } from '../types';

export const BUSINESS_INFO = {
  brandName: 'Elegant Jewellery',
  phoneDisplay: '9908346156',
  phoneTel: '+919908346156',
  whatsappNumber: '919908346156',
  address: 'Hyderabad, Chandrayangutta, Bandlaguda, Telangana – 500005, India.',
  hours: 'Monday – Sunday: 10:30 AM – 9:00 PM',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Chandrayangutta,+Bandlaguda,+Hyderabad,+Telangana+500005,+India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Chandrayangutta+Bandlaguda+Hyderabad+Telangana+500005+India',
};

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  return inrFormatter.format(Math.round(amount));
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(product: Product): string {
  const lines = [
    `Hello ${BUSINESS_INFO.brandName},`,
    `I would like to enquire about this piece:`,
    ``,
    `• Product: ${product.name}`,
    `• SKU: ${product.sku}`,
    `• Sample Price: ${formatINR(product.price)}`,
    product.weight ? `• Weight: ${product.weight}` : null,
    `• Purity/Finish: ${product.purity}`,
    `• Availability: ${product.availability}`,
    ``,
    `Please share final showroom price, current availability, and ordering details.`,
  ].filter(Boolean);
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildOrderWhatsAppUrl(order: OrderRecord): string {
  const itemLines = order.items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.sku}) × ${item.quantity} = ${formatINR(item.lineTotal)}`
  );

  const lines = [
    `Hello ${BUSINESS_INFO.brandName},`,
    `I would like to place / confirm an order enquiry.`,
    ``,
    `Order Ref: ${order.orderId}`,
    `Customer: ${order.customer.fullName}`,
    `Phone: ${order.customer.phone}`,
    order.customer.email ? `Email: ${order.customer.email}` : null,
    `Address: ${order.customer.address}, ${order.customer.city} – ${order.customer.pincode}`,
    `Preference: ${order.customer.paymentPreference}`,
    ``,
    `Items:`,
    ...itemLines,
    ``,
    `Subtotal: ${formatINR(order.subtotal)}`,
    `Delivery: ${order.deliveryCharge === 0 ? 'Complimentary' : formatINR(order.deliveryCharge)}`,
    `Estimated Total: ${formatINR(order.total)}`,
    order.customer.notes ? `` : null,
    order.customer.notes ? `Notes: ${order.customer.notes}` : null,
    ``,
    `Note: Prices shown are sample storefront prices. Please confirm final invoice.`,
  ].filter((line): line is string => line !== null);

  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildContactWhatsAppUrl(
  name: string,
  phone: string,
  message: string
): string {
  const lines = [
    `Hello ${BUSINESS_INFO.brandName},`,
    name ? `My name is ${name}.` : '',
    phone ? `Phone: ${phone}` : '',
    ``,
    message || 'I would like to enquire about your jewellery collections and showroom visit.',
  ].filter((line) => line !== undefined);
  return buildWhatsAppUrl(lines.join('\n'));
}

export function generateOrderId(): string {
  const stamp = Date.now().toString().slice(-4);
  const rand = Math.floor(100 + Math.random() * 900);
  return `EJ-${stamp}${rand}`;
}
