import React from "react";
import { FaSnapchat, FaFacebook, FaXTwitter } from "react-icons/fa6";
import styles from "./Contacts.module.css";

const Contacts = () => {
  return (
    <section className={styles.contactsSection}>
      <div className={styles.contactInfo}>
        <h1>Контакты</h1>
        <ul className={styles.contactList}>
          <li>Телефон: +3 (123) 756-58-99</li>
          <li>Email: info@tutsi.com</li>
        </ul>
        <form className={styles.feedbackForm}>
          <input type="email" placeholder="Ваш email" required />
          <input type="text" placeholder="Ваше имя" required />
          <textarea placeholder="Ваше сообщение" required />
          <button type="submit">Отправить</button>
        </form>
      </div>
      <div className={styles.socialLinks}>
        <p>Найдите нас на:</p>
        <div className={styles.socialIcons}>
          <a
            href="https://snapchat.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaSnapchat size={40} />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook size={40} />
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer">
            <FaXTwitter size={40} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
