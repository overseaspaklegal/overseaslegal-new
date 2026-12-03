
import { useState } from 'react';

const categories = [
  'Civil Law',
  'Family Law',
  'Property Law',
  'Criminal Law',
  'Corporate & Business Law',
  'Immigration Law',
  'Employment & Labour Law',
  'Tax Law',
  'Contract & Commercial Law',
  'Intellectual Property',
  'Banking & Finance',
  'Consumer Protection',
  'Other / Not Sure',
];

const initial = {
  name: '',
  phone: '',
  email: '',
  country: '',
  preferredTime: '',
  message: '',
};

export default function CallbackForm() {
  const [values, setValues] = useState(initial);
  const [selected, setSelected] = useState([]);
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  // Update form fields
  const update = (e) => {
    setValues((v) => ({
      ...v,
      [e.target.name]: e.target.value,
    }));
  };

  // Select or deselect legal categories
  const toggle = (item) => {
    setSelected((s) =>
      s.includes(item)
        ? s.filter((x) => x !== item)
        : [...s, item]
    );
  };

  // Submit callback request
  async function submit(e) {
    e.preventDefault();

    if (!selected.length) {
      setStatus('Please select at least one legal category.');
      return;
    }

    setSending(true);
    setStatus('');

    const payload = {
      ...values,
      categories: selected.join(', '),
      _subject: 'New callback request — Overseas Legal',
      _template: 'table',
    };

    try {
      const res = await fetch(
        'https://formsubmit.co/ajax/overseaspaklegal@gmail.com',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (
        !res.ok ||
        data.success === false ||
        data.success === 'false'
      ) {
        throw new Error('Submission failed');
      }

      setStatus(
        'Thank you. Your enquiry has been submitted. We will contact you soon.'
      );

      setValues(initial);
      setSelected([]);

    } catch (error) {
      setStatus(
        'We could not submit your request. Please try again or contact us through WhatsApp.'
      );

    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">

        {/* Contact Introduction */}
        <div className="contact-intro">
          <span className="eyebrow">
            LET'S DISCUSS YOUR MATTER
          </span>

          <h2>
            Request a
            <br />
            <em>call back.</em>
          </h2>

          <p>
            Whether you are in the UK, Europe, North America, the Gulf or elsewhere, you can start your enquiry from wherever you are. Share a few details and tell us the best way to reach you.
          </p>

          <div className="contact-promise">
            <span>✦</span>

            <div>
              <b>Your enquiry starts here</b>

              <small>
                Provide only the information needed for
                an initial contact.
              </small>
            </div>
          </div>
        </div>

        {/* Callback Form */}
        <form
          className="callback-form"
          onSubmit={submit}
        >
          <div className="form-title">
            <h3>How can we reach you?</h3>
            <p>Fields marked * are required.</p>
          </div>

          {/* Name and Phone */}
          <div className="form-row">

            <label>
              Full name *

              <input
                name="name"
                value={values.name}
                onChange={update}
                required
                maxLength="100"
                placeholder="Your full name"
              />
            </label>

            <label>
              Phone number *

              <input
                name="phone"
                type="tel"
                value={values.phone}
                onChange={update}
                required
                maxLength="30"
                placeholder="Include country code"
              />
            </label>

          </div>

          <div className="form-row">
            <label>Email address
              <input name="email" type="email" value={values.email} onChange={update} maxLength="150" placeholder="you@example.com" />
            </label>
            <label>Country you are currently in
              <input name="country" value={values.country} onChange={update} maxLength="80" placeholder="e.g. United Kingdom" />
            </label>
          </div>

          {/* Legal Categories */}
          <fieldset>
            <legend>
              Legal category *{' '}
              <small>(select all that apply)</small>
            </legend>

            <div className="category-grid">
              {categories.map((item) => (
                <label
                  className="category-option"
                  key={item}
                >
                  <input
                    type="checkbox"
                    checked={selected.includes(item)}
                    onChange={() => toggle(item)}
                  />

                  <span>{item}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Preferred Call Time */}
          <label>
            Preferred call time (Pakistan time)

            <input
              name="preferredTime"
              type="time"
              value={values.preferredTime}
              onChange={update}
            />
          </label>

          {/* Message */}
          <label>
            Message

            <textarea
              name="message"
              value={values.message}
              onChange={update}
              rows="4"
              maxLength="3000"
              placeholder="Briefly tell us how we can help..."
            />
          </label>

          {/* Submit Button */}
          <button
            className="btn btn-gold submit-btn"
            type="submit"
            disabled={sending}
          >
            {sending
              ? 'Sending...'
              : 'Request a call back'}

            <span>→</span>
          </button>

          {/* Submission Status */}
          {status && (
            <p className="form-status" role="status">
              {status}
            </p>
          )}

          <small className="privacy-note">
            Please do not include highly sensitive personal
            information or confidential documents in this
            initial enquiry.
          </small>

        </form>
      </div>
    </section>
  );
}
