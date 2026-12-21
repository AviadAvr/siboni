import { useEffect, useRef, useState } from 'react';
import Photo from './Photo';
import { asset } from '../lib/site';

// Details popup for one artwork, with a buy button.
// The payment step is TEMPORARY: a mock screen with "approve" / "decline" until a real
// payment provider is integrated. Only an approved mock payment calls the server.
export default function ArtworkDialog({ artwork, onClose, onSold }) {
  const ref = useRef(null);
  // details → payment → processing → success | failed | unavailable | error
  const [step, setStep] = useState('details');

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const busy = step === 'processing';
  const close = () => !busy && onClose();

  async function approve() {
    setStep('processing');
    try {
      const res = await fetch(asset('/api/mock-payment/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: artwork._id }),
      });
      if (res.ok) {
        onSold(artwork._id);
        setStep('success');
      } else if (res.status === 409) {
        onSold(artwork._id);
        setStep('unavailable');
      } else {
        setStep('error');
      }
    } catch {
      setStep('error');
    }
  }

  return (
    <dialog
      ref={ref}
      className="artwork-dialog"
      aria-labelledby="artwork-dialog-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => e.target === ref.current && close()}
    >
      <div className="artwork-dialog__inner">
        <button type="button" className="artwork-dialog__close" onClick={close} disabled={busy} aria-label="סגירה">×</button>

        {step === 'details' && (
          <div className="artwork-dialog__details">
            <Photo image={artwork.image} alt={artwork.title} width={560} aspect={4 / 5} className="artwork-dialog__photo" eager />
            <div className="artwork-dialog__body">
              <h2 id="artwork-dialog-title" className="artwork-dialog__title">{artwork.title}</h2>
              {artwork.details && <p className="artwork__details">{artwork.details}</p>}
              {artwork.description && <p className="artwork-dialog__text">{artwork.description}</p>}
              {artwork.price && <p className="artwork-dialog__price">מחיר: {artwork.price}</p>}
              <button type="button" className="btn btn--primary" onClick={() => setStep('payment')}>לרכישה</button>
            </div>
          </div>
        )}

        {(step === 'payment' || busy) && (
          <div className="artwork-dialog__message">
            <h2 id="artwork-dialog-title" className="artwork-dialog__title">תשלום (הדמיה)</h2>
            <p>זהו מסך זמני שמדמה את שירות התשלומים. בחרו את תוצאת התשלום עבור „{artwork.title}”:</p>
            <div className="artwork-dialog__actions">
              <button type="button" className="btn btn--primary" onClick={approve} disabled={busy}>
                {busy ? 'מעבד את ההזמנה…' : 'אישור תשלום'}
              </button>
              <button type="button" className="btn btn--outline" onClick={() => setStep('failed')} disabled={busy}>דחיית תשלום</button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <Message title="תודה! הרכישה הושלמה" onClose={onClose}>
            היצירה „{artwork.title}” שמורה עבורך. ניצור איתך קשר בקרוב לתיאום המסירה.
          </Message>
        )}

        {step === 'failed' && (
          <Message title="התשלום לא הושלם" onClose={onClose} onRetry={() => setStep('payment')}>
            ייתכן שהכרטיס נדחה או שתהליך התשלום לא הסתיים. לא בוצע חיוב.
          </Message>
        )}

        {step === 'unavailable' && (
          <Message title="היצירה כבר נמכרה" onClose={onClose}>
            מצטערים, מישהו הקדים אותך. לא בוצע חיוב.
          </Message>
        )}

        {step === 'error' && (
          <Message title="משהו השתבש" onClose={onClose} onRetry={() => setStep('payment')}>
            לא הצלחנו להשלים את ההזמנה. לא בוצע חיוב, נסו שוב בעוד רגע.
          </Message>
        )}
      </div>
    </dialog>
  );
}

function Message({ title, children, onClose, onRetry }) {
  return (
    <div className="artwork-dialog__message" role="status">
      <h2 id="artwork-dialog-title" className="artwork-dialog__title">{title}</h2>
      <p>{children}</p>
      <div className="artwork-dialog__actions">
        {onRetry && <button type="button" className="btn btn--primary" onClick={onRetry}>ניסיון נוסף</button>}
        <button type="button" className={onRetry ? 'btn btn--outline' : 'btn btn--primary'} onClick={onClose}>סגירה</button>
      </div>
    </div>
  );
}
