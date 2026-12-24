import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import styles from "./Landing.module.css";

const STEPS = [
  {
    number: "01",
    title: "Register your device",
    description:
      "Record the product name, brand, model, serial number, purchase date, and purchase price. Search your list anytime by name, brand, or serial number.",
  },
  {
    number: "02",
    title: "Attach coverage and documents",
    description:
      "Add the warranty provider, type, start date, and end date. Upload the original receipt or warranty certificate as a JPG, PNG, WEBP, or PDF file.",
  },
  {
    number: "03",
    title: "Check status and log repairs",
    description:
      "WarrantyFlow calculates whether each policy is Active, Expiring Soon (within 30 days), or Expired directly from its end date. Record every service visit, repair center, description, and cost as your hardware ages.",
  },
];

const CAPABILITIES = [
  {
    term: "Product Inventory",
    description:
      "Create, edit, search, and remove hardware records with serial numbers and purchase prices.",
  },
  {
    term: "Live Coverage Status",
    description:
      "Remaining days and coverage status update automatically from your warranty end dates rather than relying on manual status edits.",
  },
  {
    term: "Receipt and Certificate Storage",
    description:
      "Upload purchase invoices and warranty documents (up to 10 MB per file) and link them directly to the matching product.",
  },
  {
    term: "Service and Repair History",
    description:
      "Track service dates, repair centers, work descriptions, and out-of-pocket costs per device.",
  },
  {
    term: "Role-Based Access for Teams",
    description:
      "Standard users manage their own devices and files, while administrators can manage product categories and oversee registered accounts.",
  },
];

const FAQS = [
  {
    id: "faq-files",
    question:
      "What file types can I upload for receipts and warranty documents?",
    answer:
      "You can upload JPG, PNG, WEBP, and PDF files up to 10 MB each.",
  },
  {
    id: "faq-status",
    question: "How is warranty status calculated?",
    answer:
      "Status is computed from each warranty's end date: Expired if the date has passed, Expiring Soon if 30 days or fewer remain, and Active if more than 30 days remain.",
  },
  {
    id: "faq-roles",
    question:
      "What is the difference between a standard user and an administrator?",
    answer:
      "Standard users create and manage their own products, warranties, service records, and uploaded files. Administrators have additional access to manage product categories and view user accounts.",
  },
  {
    id: "faq-avatar",
    question: "Is a profile picture required to sign up?",
    answer:
      "Yes, standard user accounts require a JPG, PNG, or WEBP profile picture during registration. It is optional for administrators.",
  },
];

export default function Landing() {
  const [openFaqId, setOpenFaqId] = useState(FAQS[0].id);

  const toggleFaq = (id) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  return (
    <Layout>
      <div className={styles.page}>
        {/* Section 1: Hero */}
        <section
          aria-labelledby="landing-hero-heading"
          className={styles.heroSection}
        >
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <h1 id="landing-hero-heading" className={styles.heroHeadline}>
                  Track warranties, receipts, and repairs for your devices.
                </h1>
                <p className={styles.heroSubheading}>
                  WarrantyFlow gives individuals and small teams one place to
                  record hardware serial numbers, monitor coverage end dates,
                  store purchase proofs, and log repair costs.
                </p>
                <div className={styles.heroActions}>
                  <Link to="/register" className={styles.primaryCta}>
                    Create your account
                  </Link>
                  <p className={styles.secondaryLinkWrap}>
                    Already have an account?{" "}
                    <Link to="/login" className={styles.secondaryLink}>
                      Sign in
                    </Link>
                  </p>
                </div>
              </div>

              <figure className={styles.placeholderFigure}>
                <div
                  className={styles.placeholderCanvas}
                  role="img"
                  aria-label="Placeholder for a real WarrantyFlow product screenshot"
                >
                  <span className={styles.placeholderTag}>
                    [PRODUCT SCREENSHOT PLACEHOLDER]
                  </span>
                  <p className={styles.placeholderText}>
                    Replace this frame with a real screenshot of the
                    WarrantyFlow Dashboard or Products ledger once captured.
                  </p>
                </div>
                <figcaption className={styles.placeholderCaption}>
                  Placeholder — real WarrantyFlow application screenshot to be
                  supplied.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Section 2: The Problem */}
        <section
          aria-labelledby="landing-problem-heading"
          className={styles.section}
        >
          <div className={styles.container}>
            <div className={styles.problemWrap}>
              <h2
                id="landing-problem-heading"
                className={styles.sectionHeading}
              >
                Why warranty claims fail when you need them
              </h2>
              <p className={styles.bodyParagraph}>
                When a laptop, monitor, or appliance stops working, proof of
                purchase is usually buried in an old email thread or faded on
                thermal paper. You end up guessing whether the warranty expired
                last month or still has weeks left, with no record of what was
                repaired before.
              </p>
              <p className={styles.bodyParagraph}>
                WarrantyFlow keeps the purchase record, coverage dates, and
                service history attached to the device itself so you can check
                your options in seconds.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: How WarrantyFlow Works */}
        <section
          aria-labelledby="landing-steps-heading"
          className={styles.section}
        >
          <div className={styles.container}>
            <h2 id="landing-steps-heading" className={styles.sectionHeading}>
              Three steps from purchase to repair log
            </h2>
            <ol className={styles.ledgerList}>
              {STEPS.map((step) => (
                <li key={step.number} className={styles.ledgerRow}>
                  <div className={styles.ledgerTitleCol}>
                    <span className={styles.stepNumber}>{step.number}</span>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                  </div>
                  <p className={styles.bodyParagraph}>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section 4: What Is Included */}
        <section
          aria-labelledby="landing-included-heading"
          className={styles.section}
        >
          <div className={styles.container}>
            <div className={styles.includedGrid}>
              <div>
                <h2
                  id="landing-included-heading"
                  className={styles.sectionHeading}
                >
                  Built around the records you actually use
                </h2>
              </div>
              <dl className={styles.capabilityList}>
                {CAPABILITIES.map((item) => (
                  <div key={item.term} className={styles.capabilityItem}>
                    <dt className={styles.capabilityTerm}>{item.term}</dt>
                    <dd className={styles.capabilityDesc}>
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Section 5: FAQ */}
        <section
          aria-labelledby="landing-faq-heading"
          className={styles.section}
        >
          <div className={styles.container}>
            <h2 id="landing-faq-heading" className={styles.sectionHeading}>
              Common questions
            </h2>
            <div className={styles.faqPanel}>
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const buttonId = `${faq.id}-button`;
                const panelId = `${faq.id}-panel`;

                return (
                  <div key={faq.id} className={styles.faqItem}>
                    <h3 className={styles.faqHeading}>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(faq.id)}
                        className={`${styles.faqTrigger} ${
                          isOpen ? styles.faqTriggerSelected : ""
                        }`}
                      >
                        <span>{faq.question}</span>
                        <span className={styles.faqSymbol} aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={styles.faqAnswer}
                      >
                        <p className={styles.bodyParagraph}>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 6: Final CTA */}
        <section
          aria-labelledby="landing-cta-heading"
          className={styles.finalCtaSection}
        >
          <div className={styles.container}>
            <div className={styles.finalCtaInner}>
              <div className={styles.finalCtaCopy}>
                <h2 id="landing-cta-heading" className={styles.sectionHeading}>
                  Keep your device records ready before something breaks.
                </h2>
                <p className={styles.bodyParagraph}>
                  Register your account and add your first product in under a
                  minute.
                </p>
              </div>
              <div>
                <Link to="/register" className={styles.primaryCta}>
                  Create your account
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
