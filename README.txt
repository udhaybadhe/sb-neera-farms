SB NEERA FARMS — Setup
1. Extract the ZIP. Open the SB-Neera-Farms folder in VS Code.
2. Edit config.js: set whatsapp to your actual international number (91 followed by the Indian mobile number), email and business content. Keep the quotes and commas. Confirm current availability before publishing.
3. Put your own JPEG photos in images/ as 1.jpg through 6.jpg. For PNG files change the corresponding filename in config.js. Missing photos show numbered placeholders.
4. Open index.html in Chrome or use VS Code Live Server. Save changes and refresh.
5. Test navigation, mobile layout, image loading and WhatsApp links. The enquiry form opens WhatsApp with a prepared message; the visitor must send it. No backend or data storage.
6. Deploy the entire folder to a static hosting provider when ready. No dependencies or build step.

7. English content is in config.js; Telugu content is in window.SB_CONFIG.te in the same file. Edit both. Language buttons remember the selection locally when browser storage is available. Static interface translations are in app.js.

PREMIUM UPDATE
Set whatsapp in config.js to your international number (91 followed by your ten-digit Indian number). Leave empty until confirmed. All enquiry buttons use it. Add images/1.jpg through images/6.jpg. Click any loaded photo to open the gallery; use arrow keys or Previous/Next. Edit English and Telugu content separately in config.js. The enquiry form includes quantity and opens WhatsApp; it does not send automatically. Test on desktop and mobile before publishing.
