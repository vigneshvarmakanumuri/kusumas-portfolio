import { useEffect, useState } from 'react';
import { Maximize2, QrCode, X } from 'lucide-react';
import { PAYMENT_QRS } from '../data/portfolioData';

export default function PaymentQrs() {
  const [selectedQr, setSelectedQr] = useState(null);

  useEffect(() => {
    if (!selectedQr) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedQr(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedQr]);

  return (
    <section id="payments" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <QrCode size={15} aria-hidden="true" />
            Google Pay &amp; UPI Payments
          </span>
          <h2 className="section-title">Scan &amp; Pay via UPI QR</h2>
          <p className="section-subtitle">
            Scan any of the QR codes below using Google Pay, PhonePe, Paytm, or any UPI app.
            Click a QR code to enlarge it for easier scanning.
          </p>
        </div>

        <div className="grid-3">
          {PAYMENT_QRS.map((qr) => (
            <article
              key={qr.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '14px',
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 4px', color: 'var(--forest)', fontSize: '1.15rem' }}>
                  {qr.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.88rem' }}>
                  {qr.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedQr(qr)}
                aria-label={`Enlarge ${qr.title}`}
                style={{
                  width: '100%',
                  maxWidth: '250px',
                  aspectRatio: '1 / 1',
                  padding: '12px',
                  borderRadius: '16px',
                  backgroundColor: 'var(--cream)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={qr.image}
                  alt={qr.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    borderRadius: '10px',
                  }}
                />
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSelectedQr(qr)}
                style={{ fontSize: '0.86rem', padding: '8px 16px' }}
              >
                <Maximize2 size={14} aria-hidden="true" />
                Enlarge QR
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedQr && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          onClick={() => setSelectedQr(null)}
        >
          <div
            className="modal-content"
            style={{ maxWidth: '440px', textAlign: 'center' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close enlarged QR code"
              onClick={() => setSelectedQr(null)}
            >
              <X size={18} />
            </button>

            <span className="section-eyebrow">Scan with Google Pay / UPI</span>
            <h3
              id="qr-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                color: 'var(--forest)',
                margin: '4px 0 4px',
              }}
            >
              {selectedQr.title}
            </h3>
            <p style={{ margin: '0 0 18px', color: 'var(--muted)', fontSize: '0.9rem' }}>
              {selectedQr.subtitle}
            </p>

            <div
              style={{
                padding: '14px',
                borderRadius: '16px',
                backgroundColor: 'var(--cream)',
                border: '1px solid var(--border)',
              }}
            >
              <img
                src={selectedQr.image}
                alt={selectedQr.alt}
                style={{
                  width: '100%',
                  maxHeight: '360px',
                  objectFit: 'contain',
                  margin: '0 auto',
                  borderRadius: '10px',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
