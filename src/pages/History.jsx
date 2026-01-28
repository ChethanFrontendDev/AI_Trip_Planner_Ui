import axios from "axios";
import { useEffect, useState } from "react";
import { BASEURL } from "../utils";

export default function History() {
  const [historyList, setHistoryList] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [successOnDeleted, setSuccessOnDeleted] = useState("");
  const [errorOnDeleted, setErrorOnDeleted] = useState("");

  const fetchTripHistory = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${BASEURL}/saveTrips`);
      setHistoryList(response.data);
    } catch (error) {
      console.error(error);
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handledelete = async (id) => {
    try {
      const response = await axios.delete(`${BASEURL}/saveTrips/${id}`);

      if (response.status === 200) {
        setSuccessOnDeleted("Trip deleted successfully");
        fetchTripHistory();

        setTimeout(() => {
          setSuccessOnDeleted(null);
        }, 1000);
      }
    } catch (error) {
      console.error(error);
      setErrorOnDeleted(
        error?.response?.data?.error || error?.response?.data?.message,
      );

      setTimeout(() => {
        setErrorOnDeleted(null);
      }, 1000);
    }
  };

  useEffect(() => {
    fetchTripHistory();
  }, []);
  return (
    <div className="bg-dark text-light min-vh-100 pt-4 d-flex flex-column">
      <header className="mb-4 text-center">
        <h2 className="fw-bold">🌍 Planned Trips</h2>
        <p className="text-secondary">
          Your AI-generated travel history, all in one place
        </p>
      </header>

      {error && (
        <div className="alert alert-danger text-center my-3">{error}</div>
      )}
      {isLoading && (
        <div className="alert alert-info text-center my-3">Loading...</div>
      )}
      {successOnDeleted && (
        <div className="alert alert-danger text-center my-3">
          {successOnDeleted}
        </div>
      )}
      {errorOnDeleted && (
        <div className="alert alert-danger text-center my-3">
          {errorOnDeleted}
        </div>
      )}

      {historyList?.length > 0 ? (
        <main className="flex-grow-1">
          <div className="container">
            <div className="row g-4">
              {historyList?.map((trip) => (
                <div className="col-12" key={trip._id}>
                  <div className="card h-100 shadow-lg bg-secondary bg-opacity-25 text-light border-0">
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center">
                        <h5 className="card-title fw-bold mb-1">
                          📍 {trip.destination}
                        </h5>
                        <button
                          className="btn btn-danger"
                          onClick={() => handledelete(trip?._id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>

                      <small className="text-light mb-3">
                        🕒 {new Date(trip.createdAt).toLocaleString()}
                      </small>

                      <p className="mb-2">
                        <strong>🗓 Days:</strong> {trip.duration_days}
                      </p>

                      <p className="mb-3">
                        <strong>🗺 Places:</strong>
                        <div className="d-flex gap-2 flex-wrap">
                          {trip?.top_attractions?.map((attr, index) => (
                            <span
                              key={index}
                              className="badge rounded-pill bg-primary bg-opacity-25 text-info px-3 py-2"
                            >
                              <i className="bi bi-geo-alt me-1"></i>
                              {attr}
                            </span>
                          ))}
                        </div>
                      </p>

                      <div className="mt-auto">
                        <span className="badge bg-dark text-light">
                          AI Planned Trip
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      ) : (
        <div className="text-center text-secondary mt-5">
          <h5>No trips planned yet.</h5>
          <p>Generate a travel plan to see it here.</p>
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
