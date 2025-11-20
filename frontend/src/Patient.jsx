import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Paper,
  Alert,
  CircularProgress,
} from "@mui/material";
import { getPatient } from "./api";

const Patient = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPatient = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }
      try {
        const response = await getPatient(token, id);
        setPatient(response.data);
      } catch (err) {
        setError("Failed to load patient details");
      } finally {
        setLoading(false);
      }
    };
    fetchPatient();
  }, [id, navigate]);

  const handleBack = () => {
    navigate("/dashboard");
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Medical Management Dashboard
          </Typography>
          <Button color="inherit" onClick={() => navigate("/dashboard")}>
            Dashboard
          </Button>
          <Button color="inherit" onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {patient && (
          <Paper sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              Patient Details
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Typography variant="h6">ID: {patient.id}</Typography>
              <Typography variant="h6">Full Name: {patient.fullName}</Typography>
              <Typography variant="h6">
                Created At: {new Date(patient.createdAt).toLocaleDateString()}
              </Typography>
            </Box>
            <Box sx={{ mt: 3 }}>
              <Button variant="contained" onClick={handleBack}>
                Back to Dashboard
              </Button>
            </Box>
          </Paper>
        )}
      </Container>
    </Box>
  );
};

export default Patient;