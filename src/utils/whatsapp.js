const WHATSAPP_NUMBER = '919597872888';

export const getWhatsAppUrl = (productName) => {
  const message = productName
    ? `Hello KMS Industries, I am interested in ${productName}. Please share the price and more details.`
    : 'Hello KMS Industries, I would like to enquire about your food processing machinery.';

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
