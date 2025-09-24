

import Footer from "../components/footer";
import Navbar from "../components/navbar";

export default function AboutPage() {
  return (
    <main className="font-sans">
      <Navbar />
      <section className="p-8 text-center space-y-4">
        <h1 className="text-4xl font-bold">About FitLife</h1>
        <p className="mx-auto max-w-2xl text-gray-600">
          At FitLife Gym, we’re committed to helping you reach your fitness
          goals with expert trainers, modern equipment, and a supportive
          community. Whether you’re a beginner or an athlete, we have something
          for you.
        </p>
        <img
          src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800"
          alt="About Gym"
          className="mx-auto mt-6 rounded-xl shadow-lg"
        />
      </section>
      <Footer />
    </main>
  );
}
