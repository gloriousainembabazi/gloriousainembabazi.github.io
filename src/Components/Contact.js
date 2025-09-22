import React, { useState } from 'react';

const ContactForm = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);

    try {
      
      const response = await fetch("https://formspree.io/f/xovkanao", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section className="py-20 bg-gray-50" id="contact">
      <div className="max-w-5xl mx-auto px-6">
        {/* Flex container: Socials on left, Form on right */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10">

          {/* 👇 SOCIAL LINKS - LEFT SIDE */}
          <div className="lg:w-1/3 text-center lg:text-left">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Connect With Me</h3>
            <p className="text-gray-600 mb-8">
              Let’s build, learn and grow together. Reach out or follow my journey!
            </p>

            <div className="space-y-5">
              {/* GitHub Button — NO SPACES in href! */}
              <a
                href="https://github.com/gloriousainembabazi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center lg:justify-start gap-3 bg-gray-800 hover:bg-gray-900 text-white px-6 py-4 rounded-lg font-semibold w-full transition-all transform hover:-translate-y-1 shadow-md hover:shadow-lg"
              >
                <i className="fab fa-github text-2xl"></i>
                <span>GitHub</span>
              </a>

              {/* LinkedIn Button — NO SPACES in href! */}
              <a
                href="https://www.linkedin.com/in/gloriousainembabazi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center lg:justify-start gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold w-full transition-all transform hover:-translate-y-1 shadow-md hover:shadow-lg"
              >
                <i className="fab fa-linkedin text-2xl"></i>
                <span>LinkedIn</span>
              </a>
            </div>

            {/* Email fallback */}
            <p className="mt-8 text-gray-500">
              Or email me directly:{" "}
              <a href="mailto:gloriousainembabazi16@gmail.com" className="text-purple-600 underline">
                gloriousainembabazi16@gmail.com
              </a>
            </p>
          </div>

          {/* 👇 CONTACT FORM - RIGHT SIDE */}
          <div className="lg:w-2/3 w-full">
            <h2 className="text-4xl font-bold mb-4 text-center lg:text-left">Let’s Work Together 🤝</h2>
            <p className="text-lg text-gray-600 mb-10 text-center lg:text-left">
              I’m open to internships, freelance projects and tech collaborations. Send me a message — I’d love to hear from you!
            </p>

            {/* ✅ ADDED method="POST" — REQUIRED BY FORMSPREE */}
            <form onSubmit={handleSubmit} method="POST" className="space-y-6 text-left">
              <input type="hidden" name="_subject" value="New submission from portfolio!" />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 bg-white"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 bg-white"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 bg-white resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-70"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="text-green-600 font-medium mt-4">✅ Message sent! I’ll reply soon.</p>
              )}
              {status === "error" && (
                <p className="text-red-600 font-medium mt-4">❌ Oops! Something went wrong. Try again.</p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;