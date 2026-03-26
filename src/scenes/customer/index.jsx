import Axios from "axios";
import { useEffect, useState } from "react";
import { Box, IconButton } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

const Customers = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [editCustomer, setEditCustomer] = useState(null);

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  // Fetch customers
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await Axios.get("https://store.petplanet.rw/api/customers");
      setData(res.data || []);
    } catch (error) {
      console.error("Error fetching customers", error);
    } finally {
      setLoading(false);
    }
  };

  // Add Customer
  const handleAddCustomer = async () => {
    try {
      await Axios.post("https://store.petplanet.rw/api/customers", newCustomer);

      alert("Customer added successfully!");

      setIsAddModalOpen(false);

      setNewCustomer({
        name: "",
        email: "",
        phone: "",
        address: "",
      });

      fetchCustomers();
    } catch (error) {
      console.error("Error adding customer", error);
    }
  };

  // Update Customer
  const handleSave = async () => {
    try {
      await Axios.put(
        `https://store.petplanet.rw/api/customers/${editCustomer.id}`,
        editCustomer
      );

      alert("Customer updated successfully!");

      setIsEditModalOpen(false);

      fetchCustomers();
    } catch (error) {
      console.error("Error updating customer", error);
    }
  };

  // Delete Customer
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    try {

      await Axios.delete(`https://store.petplanet.rw/api/customers/${id}`);

      setData((prev) => prev.filter((item) => item.id !== id));

      alert("Customer deleted successfully!");

    } catch (error) {
      console.error("Error deleting customer", error);
    }
  };

  const columns = [
    {
      field: "name",
      headerName: "Customer Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
    },
    {
      field: "phone",
      headerName: "Phone",
      flex: 1,
    },
    {
      field: "address",
      headerName: "Address",
      flex: 1,
    },
    {
      field: "actions",
      headerName: "Actions",
      renderCell: (params) => (
        <Box display="flex">

          <IconButton
            color="secondary"
            onClick={() => {
              setEditCustomer(params.row);
              setIsEditModalOpen(true);
            }}
          >
            <EditOutlinedIcon />
          </IconButton>

          <IconButton
            style={{ color: "#FF0000" }}
            onClick={() => handleDelete(params.row.id)}
          >
            <DeleteOutlinedIcon />
          </IconButton>

        </Box>
      ),
    },
  ];

  return (
    <>
      <Box m="20px" mt="80px">

        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Header
            title="Customers"
            subtitle="Manage Customers"
          />

          <IconButton
            onClick={() => setIsAddModalOpen(true)}
             sx={{
                        fontSize: "13px",
                        backgroundColor: tokens.redAccent[400],
                        border: "none",
                        color: tokens.grey[100],
                        padding: "14px",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "5px",
                        marginTop: "-13px",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          outline: `2px solid ${tokens.redAccent[400]}`,
                          outlineOffset: "1px",
                          backgroundColor: tokens.redAccent[200],
                        },
                        "&:active": {
                          outline: `2px solid ${tokens.redAccent[500]}`,
                          transform: "scale(0.97)",
                        },
                      }}
          >
            Add Customer <AddOutlinedIcon />
          </IconButton>
        </Box>

        <Box height="75vh" mt="20px"
         sx={{
          "& .MuiDataGrid-root": {
            border: "none",
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "none",
          },
          "& .name-column--cell": {
            color: tokens.grey[800],
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: tokens.grey[100],
          },
          "& .MuiCheckbox-root": {
            border: "none",
            color: `${tokens.redAccent[400]} !important`,
          },
          "& .MuiDataGrid-columnHeader.action-column--header": {
            background: "none",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            color: `${tokens.grey[900]} !important`,
            fontSize: "12px",
          },
          "& .MuiDataGrid-columnSeparator--resizable": {
            color: `${tokens.blueAccent[100]} !important`,
          }
        }}>

          <DataGrid
            rows={data}
            columns={columns}
            loading={loading}
            checkboxSelection
            slots={{ toolbar: GridToolbar }}
            sx={{
                  "& .MuiDataGrid-toolbarContainer": {
                    display: "flex",
                    justifyContent: "space-between",
                  },
                  // Styling for all buttons within the DataGrid
                  "& .MuiButton-root": {
                    padding: "8px 15px", // Adjust padding for all button
                    textTransform: "none", // Keep text in normal case
                  },
                  "& .MuiButton-text": {
                    color: tokens.blueAccent[400], // Text color for text buttons
                  },
            }}
          />

        </Box>
      </Box>

      {/* EDIT CUSTOMER */}

      <Dialog open={isEditModalOpen} onClose={() => setIsEditModalOpen(false)}>

        <DialogTitle>Edit Customer</DialogTitle>

        <DialogContent>

          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={editCustomer?.name || ""}
            onChange={(e) =>
              setEditCustomer({ ...editCustomer, name: e.target.value })
            }
          />

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={editCustomer?.email || ""}
            onChange={(e) =>
              setEditCustomer({ ...editCustomer, email: e.target.value })
            }
          />

          <TextField
            label="Phone"
            fullWidth
            margin="normal"
            value={editCustomer?.phone || ""}
            onChange={(e) =>
              setEditCustomer({ ...editCustomer, phone: e.target.value })
            }
          />

          <TextField
            label="Address"
            fullWidth
            margin="normal"
            value={editCustomer?.address || ""}
            onChange={(e) =>
              setEditCustomer({ ...editCustomer, address: e.target.value })
            }
          />

        </DialogContent>

        <DialogActions>
          <Button onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>

      </Dialog>

      {/* ADD CUSTOMER */}

      <Dialog open={isAddModalOpen} onClose={() => setIsAddModalOpen(false)}>

        <DialogTitle>Add Customer</DialogTitle>

        <DialogContent>

          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={newCustomer.name}
            onChange={(e) =>
              setNewCustomer({ ...newCustomer, name: e.target.value })
            }
          />

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={newCustomer.email}
            onChange={(e) =>
              setNewCustomer({ ...newCustomer, email: e.target.value })
            }
          />

          <TextField
            label="Phone"
            fullWidth
            margin="normal"
            value={newCustomer.phone}
            onChange={(e) =>
              setNewCustomer({ ...newCustomer, phone: e.target.value })
            }
          />

          <TextField
            label="Address"
            fullWidth
            margin="normal"
            value={newCustomer.address}
            onChange={(e) =>
              setNewCustomer({ ...newCustomer, address: e.target.value })
            }
          />

        </DialogContent>

        <DialogActions>
          <Button onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
          <Button onClick={handleAddCustomer}>Save</Button>
        </DialogActions>

      </Dialog>

    </>
  );
};

export default Customers;