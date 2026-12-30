/* ==========================================================================
   SUDANESE MEDIA CREATIVE STUDIO — Operational Dispatch Configuration
   Update these production endpoints before live deployment:
   1. whatsappBusinessNumber: Studio WhatsApp Business number (international digits, no +)
   2. studioEmail: Official studio intake email
   3. orderWebhookUrl: Optional live HTTPS webhook (e.g., Formspree, Make, n8n, or Studio API)
      When set, the order portal submits directly via POST and confirms only on HTTP 2xx.
   ========================================================================== */

window.SMCS_CONFIG = {
  brandName: 'SUDANESE MEDIA CREATIVE STUDIO',
  whatsappBusinessNumber: '249123281018', // Official Studio WhatsApp Business (+249123281018)
  studioEmail: 'studio@sudanesemedia.com',
  orderWebhookUrl: '', // Optional HTTPS endpoint (e.g. 'https://formspree.io/f/your-id')
  maxFiles: 5,
  maxFileSizeMB: 15,
  allowedExtensions: ['jpg', 'jpeg', 'png', 'webp', 'pdf', 'mp3', 'wav', 'mp4', 'zip']
};
