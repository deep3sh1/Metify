import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthContext } from '../contexts/AuthContext';
import { Snackbar } from '@mui/material';

const defaultTheme = createTheme();

export default function Authentication() {
  const [username, setUsername] = React.useState();
  const [password, setPassword] = React.useState();
  const [name, setName] = React.useState();
  const [error, setError] = React.useState();
  const [message, setMessage] = React.useState();
  const [formState, setFormState] = React.useState(0);
  const [open, setOpen] = React.useState(false);

  const { handleRegister, handleLogin } = React.useContext(AuthContext);

  let handleAuth = async () => {
    try {
      if (formState === 0) {
        await handleLogin(username, password);
      }

      if (formState === 1) {
        let result = await handleRegister(name, username, password);
        setUsername('');
        setPassword('');
        setName('');
        setMessage(result);
        setOpen(true);
        setError('');
        setFormState(0);
      }
    } catch (err) {
      let message = err.response?.data?.message;
      setError(message);
    }
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Grid container component="main" sx={{ height: '100vh' }}>
        <CssBaseline />

        {/* LEFT IMAGE SECTION */}
        <Grid
          item
          xs={false}
          sm={4}
          md={7}
          className="d-none d-sm-block"
          sx={{
            backgroundImage:
              'linear-gradient(to bottom right, rgba(0,0,0,.65), rgba(0,0,0,.65)),',
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* RIGHT AUTH SECTION */}
        <Grid
          item
          xs={12}
          sm={8}
          md={5}
          component={Paper}
          elevation={0}
          square
          className="d-flex align-items-center justify-content-center"
          style={{
            background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
          }}
        >
          <Box
            className="p-5 rounded-4 shadow-lg text-white"
            style={{
              width: '100%',
              maxWidth: '420px',
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
            }}
          >
            {/* HEADER */}
            <div className="text-center mb-4">
              <Avatar
                className="mx-auto mb-3"
                sx={{ bgcolor: '#0d6efd', width: 56, height: 56 }}
              >
                <LockOutlinedIcon />
              </Avatar>

              <Typography variant="h5" className="fw-bold">
                {formState === 0 ? 'Welcome Back' : 'Create Account'}
              </Typography>

              <p className="text-light opacity-75 small mb-0">
                {formState === 0
                  ? 'Sign in to continue'
                  : 'Register to get started'}
              </p>
            </div>

            {/* TOGGLE BUTTONS */}
            <div className="btn-group w-100 mb-3">
              <Button
                variant={formState === 0 ? 'contained' : 'outlined'}
                className="w-50"
                onClick={() => setFormState(0)}
              >
                Sign In
              </Button>
              <Button
                variant={formState === 1 ? 'contained' : 'outlined'}
                className="w-50"
                onClick={() => setFormState(1)}
              >
                Sign Up
              </Button>
            </div>

            {/* FORM */}
            <Box component="form" noValidate>
              {formState === 1 && (
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              )}

              <TextField
                margin="normal"
                required
                fullWidth
                label="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                type="password"
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {error && (
                <div className="text-danger text-center small mt-2">
                  {error}
                </div>
              )}

              <Button
                fullWidth
                variant="contained"
                className="mt-4 py-2 fw-semibold"
                onClick={handleAuth}
              >
                {formState === 0 ? 'Login' : 'Register'}
              </Button>
            </Box>
          </Box>
        </Grid>
      </Grid>

      <Snackbar open={open} autoHideDuration={4000} message={message} />
    </ThemeProvider>
  );
}
