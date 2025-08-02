import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import { Container, Stack } from "@mui/system";
import { Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import axios from "axios";

const TotalUser = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        ""
      );
      setRows(response.data.reverse());
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchData();
  }, []);

 const handleDelete = async (id, event) => {
  event.stopPropagation(); // Stop event propagation to prevent row selection
  if (window.confirm("Are you sure?")) {
    try {
      await axios.delete(
        `https://client.hireclassestakers.com/backend/DeleteUser.php?id=${id}`
      );
      console.log(`Deleting user with ID: ${id}`);
      // Assuming fetchData is a function that fetches data again after deletion
      fetchData();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  }
};

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "Name", headerName: "Name", width: 150 },
    { field: "Email", headerName: "Email", width: 200 },
    { field: "Status", headerName: "Status", width: 150 },
    {
      field: "Action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => (
        <div>
          <Link to={`../edit-user/${params.row.id}`}>
            <Button variant="outlined">Edit</Button>
          </Link>
          <Button
            variant="outlined"
            onClick={(event) => handleDelete(params.row.id, event)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <Stack
        style={{
          backgroundColor: "#153257",
          padding: "40px 0px 30px",
          textAlign: "center",
        }}
      >
        <Container>
          <Box
            display={"flex"}
            justifyContent={"center"}
            sx={{ margin: "auto" }}
            textAlign={"center"}
          >
            <Typography
              variant="h1"
              sx={{
                color: "#FFB02C",
                fontSize: {
                  lg: "30px",
                  md: "30px",
                  xs: "25px",
                },
              }}
            >
              Total User
            </Typography>
          </Box>
        </Container>
      </Stack>
      <Box
        sx={{ height: 500, width: "80%", margin: "auto", marginBottom: "50px" }}
      >
        <DataGrid
          className="dsadsa"
          rows={rows}
          columns={columns}
          loading={loading}
          pageSize={7}
          checkboxSelection
          disableSelectionOnClick
          sx={{
            margin: "auto",
            boxShadow: 2,
            width: "100%",
            border: 2,
            borderColor: "primary.light",
            "& .MuiDataGrid-cell:hover": {
              color: "primary.main",
            },
          }}
        />
      </Box>
    </>
  );
};

export default TotalUser;
