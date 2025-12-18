import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import HomeIcon from '@mui/icons-material/Home';
import { IconButton } from '@mui/material';

export default function History() {
  const { getHistoryOfUser } = useContext(AuthContext);
  const [meetings, setMeetings] = useState([]);
  const routeTo = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await getHistoryOfUser();
        setMeetings(history);
      } catch {
        // Snackbar can be added later
      }
    };
    fetchHistory();
  }, []);

  let formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column align-items-center"
      style={{
        background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
        padding: '30px',
      }}
    >
      {/* HEADER */}
      <div className="w-100 d-flex align-items-center mb-4">
        <IconButton
          onClick={() => routeTo('/home')}
          className="me-2"
          style={{ color: 'pink' }}
        >
          <HomeIcon />
        </IconButton>

        <Typography variant="h5" className="text-white fw-bold">
          Meeting History
        </Typography>
      </div>

      {/* CONTENT */}
      <Box
        className="w-100"
        style={{
          maxWidth: '800px',
        }}
      >
        {meetings.length !== 0 ? (
          meetings.map((e, i) => (
            <Card
              key={i}
              variant="outlined"
              className="mb-3 shadow-sm rounded-4"
              style={{
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'white',
              }}
            >
              <CardContent className="d-flex justify-content-between align-items-center flex-wrap">
                <div>
                  <Typography
                    className="fw-semibold"
                    style={{ color: '#adb5bd' }}
                  >
                    Meeting Code
                  </Typography>

                  <Typography className="fw-bold">
                    {e.meetingCode}
                  </Typography>
                </div>

                <div className="text-end">
                  <Typography
                    className="fw-semibold"
                    style={{ color: '#adb5bd' }}
                  >
                    Date
                  </Typography>

                  <Typography className="fw-bold">
                    {formatDate(e.date)}
                  </Typography>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center text-light opacity-75 mt-5">
            <Typography variant="h6">No meeting history found</Typography>
            <p className="small">Your past meetings will appear here</p>
          </div>
        )}
      </Box>
    </div>
  );
}
