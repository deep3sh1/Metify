import React from 'react';
import "../App.css";
import { Link, useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const router = useNavigate();

  return (
    <div
      className="min-vh-100 d-flex flex-column"
      style={{
        background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
      }}
    >
      {/* NAVBAR */}
      <nav
        className="d-flex justify-content-between align-items-center px-4 py-3"
        style={{
          background: 'rgba(0,0,0,0.35)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <h4 className="text-white fw-bold mb-0">
          Meetify
        </h4>

        <div className="d-flex gap-4 align-items-center text-light">
          <span
            role="button"
            className="fw-semibold"
            onClick={() => router("/aljk23")}
          >
            Join as Guest
          </span>

          <span
            role="button"
            className="fw-semibold"
            onClick={() => router("/auth")}
          >
            Register
          </span>

          <span
            role="button"
            className="fw-semibold"
            onClick={() => router("/auth")}
          >
            Login
          </span>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="container flex-grow-1 d-flex align-items-center">
        <div className="row align-items-center w-100">
          {/* LEFT CONTENT */}
          <div className="col-md-6 text-white mb-5 mb-md-0">
            <h1 className="fw-bold mb-3">
              <span style={{ color: '#FF9839' }}>Connect</span> with your loved ones
            </h1>

            <p className="text-light opacity-75 fs-5 mb-4">
              Cover any distance instantly with Apna Video Call.
            </p>

            <Link
              to="/auth"
              className="btn btn-warning btn-lg fw-semibold px-4"
            >
              Get Started
            </Link>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-md-6 text-center">
            <img
              src="/mobile.png"
              alt="Video Call App"
              className="img-fluid"
              style={{
                maxHeight: '700px',
                width:'100pc',
                filter: 'drop-shadow(0 15px 30px rgba(0,0,0,.5))',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
