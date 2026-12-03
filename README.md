# Overseas Legal — React + Vite website

A responsive, single-page legal services website focused on enquiries from overseas Pakistanis about legal matters connected to Pakistan.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## WhatsApp

Set `VITE_WHATSAPP_NUMBER` in your local `.env` file to the business WhatsApp number in international format (digits only, including country code). Do not include `+`, spaces or dashes.

## Callback form

The callback form currently submits to the FormSubmit AJAX endpoint configured in `src/components/CallbackForm.jsx`. Confirm the destination inbox and complete FormSubmit's activation process before relying on live enquiries. Do not put private email credentials in frontend code.

## Before publishing

- Verify the enquiry email address and WhatsApp number.
- Confirm that the services and descriptions accurately reflect the legal services actually offered and the professionals responsible for them.
- Add a reviewed privacy policy and terms page with the correct business/operator details before collecting personal information at scale.
- Test the contact form, WhatsApp link, mobile navigation and all sections on desktop and mobile.

The site includes general-information wording and does not promise any legal outcome. Have all public legal claims and compliance wording reviewed for the applicable professional rules.
