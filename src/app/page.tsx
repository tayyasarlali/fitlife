

import Footer from "./components/footer";
import Navbar from "./components/navbar";

export default function HomePage() {
  return (
    <main className="font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="p-8 text-center space-y-4">
        <h1 className="text-5xl font-bold">Welcome to FitLife Gym</h1>
        <p className="text-gray-600">Your journey to a healthier lifestyle starts here.</p>
        <img
          src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=900"
          alt="Fitness Hero"
          className="mx-auto mt-6 rounded-xl shadow-lg"
        />
      </section>

      {/* Programs Section */}
      <section className="p-8 space-y-6">
        <h2 className="text-3xl font-semibold text-center">Our Programs</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="p-4 rounded-lg shadow">
            <img
              src="https://images.unsplash.com/photo-1594737625785-c7c01f23d6f0?w=400"
              alt="Strength Training"
              className="mb-2 rounded"
            />
            <h3 className="font-semibold">Strength Training</h3>
          </div>
          <div className="p-4 rounded-lg shadow">
            <img
              src="https://images.unsplash.com/photo-1599058917212-d750089bc07a?w=400"
              alt="Yoga Classes"
              className="mb-2 rounded"
            />
            <h3 className="font-semibold">Yoga & Mindfulness</h3>
          </div>
          <div className="p-4 rounded-lg shadow">
            <img
              src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400"
              alt="Cardio Training"
              className="mb-2 rounded"
            />
            <h3 className="font-semibold">Cardio & Endurance</h3>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
