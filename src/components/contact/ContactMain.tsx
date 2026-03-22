import { useFadeUp } from '../../hooks/useFadeUp';

export const ContactMain: React.FC = () => {
  const sectionRef = useFadeUp();

  return (
    <section ref={sectionRef} className="contact-main">
      <div className="contact-inner">
        <div className="contact-grid">

          <div className="contact-details-card fade-up">
            <span className="contact-card-eyebrow">Company Details</span>
            <p className="contact-card-title">FLAME WORLD LIMITED</p>
            <p className="contact-card-sub">
              UK wholesale supplier to independent retailers.
              Registered in England &amp; Wales.
            </p>

            <div className="contact-detail-items">
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M2.5 4.5c0-.8.7-1.5 1.5-1.5h7c.8 0 1.5.7 1.5 1.5v6c0 .8-.7 1.5-1.5 1.5H4c-.8 0-1.5-.7-1.5-1.5v-6Z" stroke="#f97316" strokeWidth="1.3" />
                    <path d="M2.5 5l5 3.5L12.5 5" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <p className="contact-detail-label">Email</p>
                  <p className="contact-detail-value">
                    <a href="mailto:Sadikabrar38@gmail.com">Sadikabrar38@gmail.com</a>
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M7.5 1C4.5 1 2 3.5 2 6.5c0 4 5.5 7.5 5.5 7.5S13 10.5 13 6.5C13 3.5 10.5 1 7.5 1Z" stroke="#f97316" strokeWidth="1.3" />
                    <circle cx="7.5" cy="6.5" r="1.5" stroke="#f97316" strokeWidth="1.3" />
                  </svg>
                </div>
                <div>
                  <p className="contact-detail-label">Business Type</p>
                  <p className="contact-detail-value">Wholesale supply to independent retailers</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <rect x="2" y="2" width="11" height="11" rx="2" stroke="#f97316" strokeWidth="1.3" />
                    <path d="M5 7.5h5M7.5 5v5" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <p className="contact-detail-label">Registered</p>
                  <p className="contact-detail-value">England &amp; Wales</p>
                </div>
              </div>
            </div>

            <div className="company-number-badge">
              <div className="company-number-badge-icon">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M6.5 1L1.5 3.5v4c0 3 2 5 5 5.5 3-0.5 5-2.5 5-5.5v-4L6.5 1Z"
                    stroke="#f97316" strokeWidth="1.3" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="company-number-label">Company Number</p>
                <p className="company-number-value">16901294</p>
              </div>
            </div>
          </div>

          <div className="trade-enquiry-card fade-up">
            <div className="trade-card-header">
              <div className="trade-card-tag">
                <div className="trade-card-tag-dot" />
                <span className="trade-card-tag-text">Trade Enquiries</span>
              </div>
              <p className="trade-card-title">Open a Trade Account</p>
              <p className="trade-card-desc">
                If you're an off-licence, convenience shop, or independent
                retailer — get in touch and we'll discuss your requirements.
              </p>
            </div>
            <div className="trade-card-body">
              <div className="trade-card-points">
                <div className="trade-card-point">
                  <div className="trade-card-point-check">
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                      <path d="M1.5 4.5l2 2 4-4" stroke="#f97316" strokeWidth="1.4"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="trade-card-point-text">We'll discuss your product requirements</span>
                </div>
                <div className="trade-card-point">
                  <div className="trade-card-point-check">
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                      <path d="M1.5 4.5l2 2 4-4" stroke="#f97316" strokeWidth="1.4"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="trade-card-point-text">We'll share pricing and availability</span>
                </div>
                <div className="trade-card-point">
                  <div className="trade-card-point-check">
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                      <path d="M1.5 4.5l2 2 4-4" stroke="#f97316" strokeWidth="1.4"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="trade-card-point-text">No obligation — just a conversation</span>
                </div>
                <div className="trade-card-point">
                  <div className="trade-card-point-check">
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                      <path d="M1.5 4.5l2 2 4-4" stroke="#f97316" strokeWidth="1.4"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="trade-card-point-text">We respond as soon as possible</span>
                </div>
              </div>
              <a href="mailto:Sadikabrar38@gmail.com?subject=Trade%20Enquiry%20-%20Open%20Account"
                className="btn-trade-primary">
                Send Trade Enquiry
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7h9M7.5 3.5l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.6"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <p className="trade-card-note">
                Opens your email app with a pre-filled subject line
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
