

import Footer from "../components/footer";
import Navbar from "../components/navbar";

export default function ContactPage() {
  return (
    <main className="font-sans">
      <Navbar />
      <section className="p-8 mx-auto max-w-md space-y-6">
        <h1 className="text-4xl font-bold text-center">Contact Us</h1>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-2 w-full border rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-2 w-full border rounded"
          />
          <textarea
            placeholder="Your Message"
            className="p-2 w-full border rounded"
          ></textarea>
          <button
            type="submit"
            className="px-4 py-2 w-full text-white bg-green-600 rounded"
          >
            Send
          </button>
        </form>
      </section>
      <Footer />
    </main>
  );
}
