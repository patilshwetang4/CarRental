import React, { useState } from 'react';
import styles from './Faq.module.css';
import { FaChevronRight, FaPhone, FaClock } from 'react-icons/fa';

const faqs = [
  {
    category: 'Payment',
    questions: [
      'Are there any extra fees that I will have to pay on top of the listed price?',
      'Should I print a receipt to show when I arrive?',
      'How much does it cost to do a private limousine?',
    ],
  },
  {
    category: 'Preparation',
    questions: [
      'What should I wear?',
      'What do I need to bring?',
      'How much does it cost to do a private limousine?',
    ],
  },
  {
    category: 'Reservation',
    questions: [
      'What is your refund policy?',
      'Do you offer 30 days money back guarantee?',
      'Do I have to make reservation?',
    ],
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleQuestion = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const loremText = `Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labolore magna aliqua. Ut enim ad minim veniam. Lorem ipsum dosectetur adipisicing elit, sed do.Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labolore magna aliqua. Ut enim ad minim veniam.`;

  return (
    <div>
      <div
        className={styles.heroSection}
        style={{ backgroundImage: "url('/herocar.jpg')" }}
      >
        <div className={styles.overlay}>
          <h1 className={styles.title1}>FAQ's</h1>
          <p className={styles.tagline}>
            This is sample of page tagline and you can set it up using page option
          </p>
        </div>
      </div>

      <div className={styles.wrapper}>
        <div className={styles.faq}>
          {faqs.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              <h2>{section.category}</h2>
              {section.questions.map((q, qIdx) => {
                const idx = `${sectionIdx}-${qIdx}`;
                const isOpen = openIndex === idx;

                return (
                  <div key={idx} className={styles.questionBlock}>
                    <div className={styles.questionRow}>
                      <span
                        className={`${styles.icon} ${isOpen ? styles.rotate : ''}`}
                        onClick={() => toggleQuestion(idx)}
                      >
                        <FaChevronRight />
                      </span>
                      <p>{q}</p>
                    </div>
                    {isOpen && <p className={styles.answer}>{loremText}</p>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className={styles.rightPanel}>
          <div className={styles.formContainer}>
            <h2>Can't Find Answer? Ask Us</h2>
            <form>
              <input type="text" placeholder="Your Name*" required />
              <input type="email" placeholder="Your Email*" required />
              <input type="text" placeholder="Subject" />
              <textarea placeholder="Your Message" rows="5"></textarea>
              <button type="submit">Send</button>
            </form>
          </div>

          <div className={styles.infoBox}>
            <h3>For More Informations</h3>
            <div className={styles.infoItem}>
              <FaPhone className={styles.infoIcon} />
              <span>1-567-124-44227</span>
            </div>
            <div className={styles.infoItem}>
              <FaClock className={styles.infoIcon} />
              <span>Mon - Sat 8.00 - 18.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
