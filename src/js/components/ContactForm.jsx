import { useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

function ContactForm() {
  const formRef = useRef(null);

  useEffect(() => {
    emailjs.init("xgV4cJyJJoBigJ8Ls");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_list123",
        "template_si14m9k",
        formRef.current
      )
      .then(() => {
        formRef.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
      });
  };

  return (
     <div className="container">
    <form className="send-mail" ref={formRef} onSubmit={handleSubmit}>
      <input type="text" name="user_name" placeholder="Your name" />
      <input type="email" name="user_email" placeholder="Your email" />
      <textarea name="message" placeholder="Your message"></textarea>
      <button type="submit">Send Mail</button>
    </form>
    </div>
  );
}

export default ContactForm;
