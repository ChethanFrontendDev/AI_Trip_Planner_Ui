import axios from "axios";
import { useEffect, useState } from "react";
import { BASEURL } from "../utils";

export default function Searchpage() {
  const [placesData, setPlacesData] = useState(null);

  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [days, setDays] = useState("");

  const [travelPlan, setTravelPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const [limitExceedAlert, setLimitExceedAlert] = useState(null);

  const handleGenerateTravelPlan = async () => {
    setIsLoading(true);
    setSuccess(false);
    setError(null);

    try {
      const response = await axios.get(`${BASEURL}/api/travel-plan`, {
        params: {
          city,
          country,
          days,
        },
      });
      setTravelPlan(response.data);
      setSuccess(true);

      await axios.post(`${BASEURL}/saveTrips`, response.data);
    } catch (error) {
      console.error("Error fetching travel plan:", error);
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    axios
      .get(`${BASEURL}/api/place-list`)
      .then((response) => {
        setPlacesData(response.data);
      })
      .catch((error) => {
        console.error("Error fetching place list:", error);
        if (error?.response?.status === 500) {
          setLimitExceedAlert("Limit Exceeded, Please try again later.");
        }
      });
  }, []);

  return (
    <div className="bg-dark text-light min-vh-100 d-flex flex-column">
      <header className="container py-4">
        <h2 className="m-0 fw-bold text-light">AI Trip Planner</h2>
        <small
          className="text-secondary ps-4"
          style={{ letterSpacing: "0.14em" }}
        >
          Plan your next adventure
        </small>
      </header>

      {!limitExceedAlert ? (
        <main className="flex-grow-1">
          <div className="container mt-2">
            {/* Planner Card */}

            {placesData ? (
              <div className="card bg-secondary bg-opacity-25 text-light border border-secondary shadow">
                <div className="card-body">
                  <h5 className="card-title mb-4">Travel Planner</h5>

                  <div className="row g-3">
                    <div className="col-md-4">
                      <select
                        className="form-select"
                        onChange={(e) => setCity(e.target.value)}
                      >
                        <option>Select City</option>
                        {placesData?.city?.map((item, index) => (
                          <option key={index}>{item}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-4">
                      <select
                        className="form-select"
                        onChange={(e) => setCountry(e.target.value)}
                      >
                        <option>Select Country</option>
                        {placesData?.country?.map((item, index) => (
                          <option key={index}>{item}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-4">
                      <select
                        className="form-select"
                        onChange={(e) => setDays(e.target.value)}
                      >
                        <option>Days</option>
                        {[...Array(30)].map((_, i) => (
                          <option key={i} value={Math.ceil(i + 1)}>
                            {Math.ceil(i + 1)} days
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="d-grid mt-4">
                    <button
                      className="btn btn-primary"
                      onClick={handleGenerateTravelPlan}
                    >
                      {isLoading ? "Generating..." : " Generate Travel Plan"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center alert alert-info my-5">
                Please Wait...
              </div>
            )}

            {success ? (
              <div className="mt-5">
                {/* Destination */}
                <div className="mb-4">
                  <h2 className="fw-bold d-flex align-items-center gap-2">
                    <i className="bi bi-geo-alt-fill text-info"></i>
                    {travelPlan?.destination}
                  </h2>
                </div>

                {/* Info Cards */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="card bg-dark text-light border border-secondary h-100">
                      <div className="card-body">
                        <small className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-calendar3"></i>
                          best time to visit
                        </small>
                        <p className="mb-0">{travelPlan?.best_time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="card bg-dark text-light border border-secondary h-100">
                      <div className="card-body">
                        <small className="d-flex align-items-center gap-2 mb-2">
                          <i className="bi bi-clock"></i>
                          recommended duration
                        </small>
                        <h4 className="fw-bold mb-0">
                          {travelPlan?.duration_days} days
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Attractions */}
                <div className="py-3">
                  <h6 className="fw-bold mb-3">Top Attractions</h6>

                  <div className="d-flex gap-2 flex-wrap">
                    {travelPlan?.top_attractions?.map((attr, index) => (
                      <span
                        key={index}
                        className="badge rounded-pill bg-primary bg-opacity-25 text-info px-3 py-2"
                      >
                        <i className="bi bi-geo-alt me-1"></i>
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Itinerary */}
                <div className="py-4">
                  <h6 className="fw-bold mb-3">📅 Sample Itinerary</h6>

                  <ul className="list-group list-group-flush">
                    {travelPlan?.sample_itinerary?.map((itinerary, index) => (
                      <li
                        key={index}
                        className="list-group-item bg-transparent text-light border-secondary py-3"
                      >
                        <div className="d-flex align-items-center gap-3">
                          <span className="badge rounded-pill bg-info text-dark py-2 px-3">
                            Day {itinerary?.day}
                          </span>
                          {itinerary?.plan}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Budget */}
                <div className="py-2">
                  <h6 className="fw-bold mb-3">💰 Estimated Budget (INR)</h6>

                  <div className="row g-3 text-center">
                    <div className="col-md-4">
                      <div className="p-3 border border-secondary rounded bg-dark bg-opacity-50">
                        <small className="text-secondary text-uppercase">
                          low
                        </small>
                        <div className="fw-bold fs-5">
                          ₹ {travelPlan?.estimated_budget_inr?.low}
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="p-3 border border-secondary rounded bg-dark bg-opacity-50">
                        <small className="text-secondary text-uppercase">
                          mid
                        </small>
                        <div className="fw-bold fs-5">
                          ₹ {travelPlan?.estimated_budget_inr?.mid}
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="p-3 border border-secondary rounded bg-dark bg-opacity-50">
                        <small className="text-secondary text-uppercase">
                          high
                        </small>
                        <div className="fw-bold fs-5">
                          ₹ {travelPlan?.estimated_budget_inr?.high}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Local Tips */}
                <div className="py-4">
                  <h6 className="fw-bold mb-3">💡 Local Tips</h6>

                  <ul className="list-unstyled mb-0">
                    {travelPlan?.local_tips?.map((tips, index) => (
                      <li
                        key={index}
                        className="d-flex gap-2 mb-2 text-secondary"
                      >
                        <span className="text-info">✔</span>
                        {tips}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center alert alert-info my-5">
                No Records Found.
              </div>
            )}
            {error && (
              <div className="alert alert-danger text-center my-5">{error}</div>
            )}
          </div>
        </main>
      ) : (
        <div className="alert alert-primary text-center my-4">
          {limitExceedAlert}
        </div>
      )}
      <footer className="bg-black mt-auto">
        <div className="container py-4 text-center">
          <h5 className="fw-bold">AI Trip Planner</h5>
          <p className="text-secondary mb-0">© 2026 All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}
