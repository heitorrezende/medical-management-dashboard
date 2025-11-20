import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Tabs,
  Tab,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  Chip,
  Alert,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import { useForm } from "react-hook-form";
import {
  getPatients,
  getTasks,
  createPatient,
  createTask,
  updateTaskStatus,
  deleteTask,
} from "./api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [patients, setPatients] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [patientsPagination, setPatientsPagination] = useState({
    page: 1,
    limit: 5,
    total: 0,
    totalPages: 0,
  });

  const [patientDialogOpen, setPatientDialogOpen] = useState(false);
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);

  const {
    register: registerPatient,
    handleSubmit: handleSubmitPatient,
    reset: resetPatient,
    formState: { errors: patientErrors },
  } = useForm();
  const {
    register: registerTask,
    handleSubmit: handleSubmitTask,
    reset: resetTask,
    formState: { errors: taskErrors },
  } = useForm();

  const fetchPatients = useCallback(async (page = 1, limit = 5) => {
    const token = localStorage.getItem("token");
    try {
      const response = await getPatients(token, { page, limit });
      setPatients(response.data.data); // Access the data array from paginated response
      setPatientsPagination(response.data.meta); // Update pagination metadata
    } catch {
      console.log("failed to fetch patients");
    }
  }, []);

  const fetchTasks = useCallback(async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await getTasks(token);
      setTasks(response.data);
    } catch {
      console.log("failed to fetch tasks");
    }
  }, []);

  const fetchData = useCallback(async () => {
    try {
      await Promise.all([fetchPatients(), fetchTasks()]);
    } catch {
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [fetchPatients, fetchTasks]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchData();
  }, [navigate, fetchData]);

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleCreatePatient = async (data) => {
    const token = localStorage.getItem("token");
    try {
      await createPatient(token, data);
      setSuccess("Patient created successfully");
      setPatientDialogOpen(false);
      resetPatient();
      fetchPatients();
    } catch {
      setError("Failed to create patient");
    }
  };

  const handleCreateTask = async (data) => {
    const token = localStorage.getItem("token");
    try {
      await createTask(token, data);
      setSuccess("Task created successfully");
      setTaskDialogOpen(false);
      resetTask();
      fetchTasks();
    } catch {
      setError("Failed to create task");
    }
  };

  const handleUpdateTaskStatus = async (taskId, newStatus) => {
    const token = localStorage.getItem("token");
    try {
      await updateTaskStatus(token, taskId, newStatus);
      setSuccess("Task updated successfully");
      fetchTasks();
    } catch {
      setError("Failed to update task");
    }
  };

  const handleDeleteTask = async (taskId) => {
    const token = localStorage.getItem("token");
    try {
      await deleteTask(token, taskId);
      setSuccess("Task deleted successfully");
      fetchTasks();
    } catch {
      setError("Failed to delete task");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "warning";
      case "in_progress":
        return "info";
      case "done":
        return "success";
      default:
        return "default";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Medical Management Dashboard
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
          >
            <Tab label="Patients" />
            <Tab label="Tasks" />
          </Tabs>
        </Box>

        {activeTab === 0 && (
          <Box sx={{ mt: 3 }}>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="h5" sx={{ color: "black" }}>
                Patients
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setPatientDialogOpen(true)}
              >
                Add Patient
              </Button>
            </Box>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Full Name</TableCell>
                    <TableCell>Created At</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {patients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell>{patient.id}</TableCell>
                      <TableCell
                        onClick={() => navigate(`/patient/${patient.id}`)}
                        style={{ cursor: 'pointer', color: 'blue' }}
                      >
                        {patient.fullName}
                      </TableCell>
                      <TableCell>{formatDate(patient.createdAt)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Pagination Controls */}
            {patientsPagination.totalPages > 1 && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                <Button
                  variant="outlined"
                  disabled={patientsPagination.page <= 1}
                  onClick={() =>
                    fetchPatients(
                      patientsPagination.page - 1,
                      patientsPagination.limit
                    )
                  }
                  sx={{ mr: 1 }}
                >
                  Previous
                </Button>
                <Typography sx={{ alignSelf: "center", mx: 2, color: "black" }}>
                  Page {patientsPagination.page} of{" "}
                  {patientsPagination.totalPages}
                </Typography>
                <Typography sx={{ alignSelf: "center", mx: 2, color: "black" }}>
                  ({patientsPagination.total} total patients)
                </Typography>
                <Button
                  variant="outlined"
                  disabled={
                    patientsPagination.page >= patientsPagination.totalPages
                  }
                  onClick={() =>
                    fetchPatients(
                      patientsPagination.page + 1,
                      patientsPagination.limit
                    )
                  }
                  sx={{ ml: 1 }}
                >
                  Next
                </Button>
              </Box>
            )}
          </Box>
        )}

        {activeTab === 1 && (
          <Box sx={{ mt: 3 }}>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="h5" sx={{ color: "black" }}>
                Tasks
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setTaskDialogOpen(true)}
              >
                Add Task
              </Button>
            </Box>

            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Patient ID</TableCell>
                    <TableCell>Title</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Due Date</TableCell>
                    <TableCell>Change Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>{task.id}</TableCell>
                      <TableCell
                        onClick={() => navigate(`/patient/${task.patientId}`)}
                        style={{ cursor: 'pointer', color: 'blue' }}
                      >
                        {task.patientId}
                      </TableCell>
                      <TableCell>{task.title}</TableCell>
                      <TableCell>{task.description}</TableCell>
                      <TableCell>
                        <Chip
                          label={task.status.replace("_", " ")}
                          color={getStatusColor(task.status)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{formatDate(task.dueDate)}</TableCell>
                      <TableCell>
                        <TextField
                          select
                          size="small"
                          value={task.status}
                          onChange={(e) =>
                            handleUpdateTaskStatus(task.id, e.target.value)
                          }
                          sx={{ minWidth: 120 }}
                        >
                          <MenuItem value="pending">Pending</MenuItem>
                          <MenuItem value="in_progress">In Progress</MenuItem>
                          <MenuItem value="done">Done</MenuItem>
                        </TextField>
                        <IconButton
                          color="error"
                          onClick={() => handleDeleteTask(task.id)}
                          sx={{ ml: 1 }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Container>

      <Dialog
        open={patientDialogOpen}
        onClose={() => setPatientDialogOpen(false)}
      >
        <form onSubmit={handleSubmitPatient(handleCreatePatient)}>
          <DialogTitle>Add New Patient</DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Full Name"
              fullWidth
              variant="outlined"
              {...registerPatient("fullName", {
                required: "Full name is required",
              })}
              error={!!patientErrors.fullName}
              helperText={patientErrors.fullName?.message}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setPatientDialogOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">
              Create
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog open={taskDialogOpen} onClose={() => setTaskDialogOpen(false)}>
        <form onSubmit={handleSubmitTask(handleCreateTask)}>
          <DialogTitle>Add New Task</DialogTitle>
          <DialogContent>
            <TextField
              select
              margin="dense"
              label="Patient"
              fullWidth
              variant="outlined"
              {...registerTask("patientId", {
                required: "Patient is required",
              })}
              error={!!taskErrors.patientId}
              helperText={taskErrors.patientId?.message}
            >
              {patients.map((patient) => (
                <MenuItem key={patient.id} value={patient.id}>
                  {patient.fullName}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              margin="dense"
              label="Title"
              fullWidth
              variant="outlined"
              {...registerTask("title", { required: "Title is required" })}
              error={!!taskErrors.title}
              helperText={taskErrors.title?.message}
            />
            <TextField
              margin="dense"
              label="Description"
              fullWidth
              variant="outlined"
              multiline
              rows={3}
              {...registerTask("description")}
            />
            <TextField
              select
              margin="dense"
              label="Status"
              fullWidth
              variant="outlined"
              defaultValue="pending"
              {...registerTask("status", { required: "Status is required" })}
              error={!!taskErrors.status}
              helperText={taskErrors.status?.message}
            >
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="in_progress">In Progress</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </TextField>
            <TextField
              margin="dense"
              label="Due Date"
              type="date"
              fullWidth
              variant="outlined"
              slotProps={{
                inputLabel: { shrink: true },
              }}
              {...registerTask("dueDate", { required: "Due date is required" })}
              error={!!taskErrors.dueDate}
              helperText={taskErrors.dueDate?.message}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setTaskDialogOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained">
              Create
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Dashboard;
