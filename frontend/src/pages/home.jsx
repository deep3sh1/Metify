import React, { useContext, useState } from 'react';
import withAuth from '../utils/withAuth';
import { useNavigate } from 'react-router-dom';
import "../App.css";
import { Button, IconButton, TextField } from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {
  let navigate = useNavigate();
  const [meetingCode, setMeetingCode] = useState("");
  const { addToUserHistory } = useContext(AuthContext);

  let handleJoinVideoCall = async () => {
    await addToUserHistory(meetingCode);
    navigate(`/${meetingCode}`);
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column"
      style={{
        background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
      }}
    >
      {/* NAVBAR */}
      <div
        className="d-flex justify-content-between align-items-center px-4 py-3 shadow-sm"
        style={{
          background: 'rgba(0,0,0,0.35)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <h4 className="text-white fw-bold mb-0">Apna Video Call</h4>

        <div className="d-flex align-items-center gap-2">
          <IconButton
            onClick={() => navigate("/history")}
            style={{ color: 'white' }}
          >
            <RestoreIcon />
          </IconButton>

          <span className="text-light me-3">History</span>

          <Button
            variant="outlined"
            className="fw-semibold"
            style={{ color: 'white', borderColor: 'white' }}
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/auth");
            }}
          >
            Logout
          </Button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="container flex-grow-1 d-flex align-items-center">
        <div className="row w-100 align-items-center">
          {/* LEFT PANEL */}
          <div className="col-md-6 mb-4 mb-md-0">
            <div
              className="p-4 rounded-4 shadow-lg text-white"
              style={{
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <h2 className="fw-bold mb-3">
                Providing Quality Video Calls  
                Just Like Quality Education
              </h2>

              <p className="text-light opacity-75 mb-4">
                Enter your meeting code below to join instantly.
              </p>

              <div className="d-flex gap-2 flex-wrap">
                <TextField
                  onChange={(e) => setMeetingCode(e.target.value)}
                  label="Meeting Code"
                  variant="outlined"
                />

                <Button
                  onClick={handleJoinVideoCall}
                  variant="contained"
                  className="px-4 fw-semibold"
                >
                  Join
                </Button>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="col-md-6 text-center">
            <img
              src="/logo3.png"
              alt="Video Call Illustration"
              className="img-fluid"
              style={{
                maxHeight: '380px',
                filter: 'drop-shadow(0 10px 25px rgba(0,0,0,.4))',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default withAuth(HomeComponent);
