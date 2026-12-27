import React from "react";
import { links } from "../data/profile";
import { Send, ArrowUp } from "lucide-react";
export default function Contact() {
  function draft(e) {
    e.preventDefault();
    const { sender, email, message } = Object.fromEntries(
      new FormData(e.currentTarget),
    );
    location.href =
      links.email +
      "?subject=" +
      encodeURIComponent("Portfolio enquiry from " + sender) +
      "&body=" +
      encodeURIComponent(message + "\n\n" + sender + "\n" + email);
  }
  return (
    <section id="contact">
      <div className="wrap split">
        <div className="reveal">
          <small>08 / CONTACT</small>
          <h2>
            Let’s <em>talk.</em>
          </h2>
          <p>
            Have a role or a project in mind? I’m open to backend and full-stack
            opportunities.
          </p>
          <a className="link" href={links.email}>
            {links.email.slice(7)} ↗
          </a>
          <a className="link" href={links.linkedin}>
            LinkedIn ↗
          </a>
        </div>
        <form className="reveal" onSubmit={draft}>
          <label>
            Name
            <input name="sender" autoComplete="name" required maxLength={80} />
          </label>
          <label>
            Email
            <input required type="email" name="email" autoComplete="email" />
          </label>
          <label>
            Message
            <textarea required name="message" maxLength={1200} />
          </label>
          <button className="pill blue">
            Open email draft <Send />
          </button>
          <p>Review and send in your email app.</p>
        </form>
      </div>
      <footer>
        © Harsh{" "}
        <a href="#home" className="link">
          Back to top <ArrowUp />
        </a>
      </footer>
    </section>
  );
}
