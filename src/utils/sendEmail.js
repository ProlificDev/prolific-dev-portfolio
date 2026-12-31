const RECIPIENT_EMAIL = 'prolificdevinnovations@gmail.com';
const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_KEY;
const FORMSPREE_ID = process.env.REACT_APP_FORMSPREE_ID;

function buildMailtoUrl(subject, fields) {
  const lines = Object.entries(fields).map(([key, value]) => `${key}: ${value}`);
  const body = lines.join('\n');
  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function sendPortfolioEmail({ subject, replyTo, fields }) {
  const cleanReplyTo =
    replyTo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo.trim())
      ? replyTo.trim()
      : undefined;

  // 1) Web3Forms (free key from https://web3forms.com)
  if (WEB3FORMS_KEY) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: fields.Name || fields.ReferrerName || 'Portfolio Visitor',
        replyto: cleanReplyTo,
        ...fields,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.success === false) {
      throw new Error(data.message || 'Could not send email.');
    }
    return { mode: 'api', data };
  }

  // 2) Formspree (free form ID from https://formspree.io)
  if (FORMSPREE_ID) {
    const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        ...(cleanReplyTo ? { _replyto: cleanReplyTo } : {}),
        ...fields,
      }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || 'Could not send email.');
    }
    return { mode: 'api', data };
  }

  // 3) Fallback until an email API key is configured: open a clean pre-filled email draft
  const mailtoUrl = buildMailtoUrl(subject, fields);
  window.location.href = mailtoUrl;
  return { mode: 'mailto', mailtoUrl };
}

export { RECIPIENT_EMAIL };
