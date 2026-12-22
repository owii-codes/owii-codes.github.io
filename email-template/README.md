# Contact form email (EmailJS)

`contact-notification.html` is the email you receive when someone uses the contact form.
It is not part of the website build; paste it into EmailJS.

1. emailjs.com → **Email Templates** → open **template_xmy0gs6**.
2. **Content** tab → switch the editor to **Code** (`<>`), delete what is there, paste the whole file.
3. **Settings**:
   - Subject: `New portfolio message from {{user_name}}`
   - To Email: `owais.athar.8092@gmail.com`
   - From Name: `owii_codes Portfolio`
   - Reply To: `{{user_email}}`  (so hitting Reply answers the sender)
4. Save.

Variables the form sends: `user_name`, `user_email`, `message`, `sent_at`, `page_url`.
