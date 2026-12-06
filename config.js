/* پیکربندی سایت — هیربدِ واژه‌ها
 *
 * FORM_ENDPOINT: نشانی دریافت‌کننده‌ی فرم تماس.
 *   - برای Formspree: پس از ساخت فرم در formspree.io، نشانی آن را اینجا بگذارید،
 *     مثلاً: "https://formspree.io/f/xqab1234"
 *   - تا وقتی مقدار پیش‌فرض زیر سر جایش است، فرم پیام «هنوز فعال نشده» نشان می‌دهد
 *     و چیزی ارسال نمی‌شود.
 * CONTACT_EMAIL: ایمیل دبیر (برای پیوند mailto به‌عنوان راه جایگزین).
 *   تا وقتی خالی است، پیوند mailto نمایش داده نمی‌شود.
 */
window.SITE_CONFIG = {
  FORM_ENDPOINT: "FORMSPREE_ENDPOINT",
  CONTACT_EMAIL: ""
};
