import { NavLink } from "react-router-dom";

export default function Homepage() {
  return (
    <div className="bg-dark text-light min-vh-100">
      {/* Header */}
      <header className="container py-4 d-flex justify-content-between align-items-center">
        <h3 className="m-0 fw-bold">AI Trip Planner</h3>
        <NavLink to={"/search"} className="btn btn-primary px-4">
          Plan a Trip
        </NavLink>
      </header>

      {/* Hero Section */}
      <main>
        <section className="container py-5">
          <div className="row align-items-center g-5">
            <div className="col-md-6">
              <h1 className="display-5 fw-bold">
                Travel planning,
                <span className="text-primary"> powered by AI</span>
              </h1>
              <p className="lead text-secondary mt-3">
                Your personal AI travel assistant that creates instant,
                personalized itineraries.
              </p>
              <NavLink to={"/search"} className="btn btn-primary btn-lg mt-3">
                Get Started
              </NavLink>
            </div>

            {/* Image */}
            <div className="col-md-6">
              <img
                src="https://plus.unsplash.com/premium_photo-1723629817274-5408105f3a48?q=80&w=1153&auto=format&fit=crop"
                alt="AI travel planning"
                className="img-fluid rounded-4 shadow"
              />
            </div>
          </div>
        </section>

        {/* AI Features */}
        <section className="bg-black py-5">
          <div className="container">
            <h3 className="text-center mb-5">How AI helps you plan better</h3>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="p-4 bg-dark rounded-4 h-100">
                  <h5 className="fw-bold">🤖 AI-Generated Itineraries</h5>
                  <p className="text-secondary mt-2">
                    Get structured day-by-day travel plans created instantly.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="p-4 bg-dark rounded-4 h-100">
                  <h5 className="fw-bold">🎯 Personalized Trips</h5>
                  <p className="text-secondary mt-2">
                    Plans tailored for first-time visitors and your travel
                    style.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="p-4 bg-dark rounded-4 h-100">
                  <h5 className="fw-bold">⚡ Instant Results</h5>
                  <p className="text-secondary mt-2">
                    No research. No guesswork. Just click and travel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Image Strip */}
        <section className="container py-5">
          <div className="row g-3">
            {[
              "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
              "https://images.unsplash.com/photo-1549693578-d683be217e58",
              "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
              "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
            ].map((img, i) => (
              <div className="col-6 col-md-3" key={i}>
                <img
                  src={img}
                  alt="destination"
                  className="img-fluid rounded-3"
                />
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black">
        <div className="container py-4 text-center">
          <h5 className="fw-bold">AI Trip Planner</h5>
          <p className="text-secondary mb-0">© 2026 All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}
