import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Container, Stack, TextField, Button } from "@mui/material";
import { Typography } from "@mui/material";
import axios from "axios";
import { Link } from "react-router-dom";


const AllPost = () => {
  useEffect(() => {
    window.scrollTo(0, 0); // Or document.getElementById('root').scrollTo(0, 0);
  }, []);


  const FetchLeads = import.meta.env.VITE_LEADS_URL;

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, [startDate, endDate, searchText]); // Refetch data when start/end date or search text changes

  const fetchData = async () => {
    try {
      const response = await axios.get('https://client.hireclassestakers.com/backend/getPost.php');
      let filteredRows = response.data;
  
      // Apply date filters
      if (startDate && endDate) {
        filteredRows = filteredRows.filter((row) => {
          const rowDate = new Date(row.created_at).getTime();
          const filterStartDate = new Date(startDate).getTime();
          const filterEndDate = new Date(endDate).getTime();
          return rowDate >= filterStartDate && rowDate <= filterEndDate;
        });
      }
  
      // Apply search filter
      if (searchText !== "") {
        filteredRows = filteredRows.filter((row) =>
          Object.values(row).some((value) =>
            value.toString().toLowerCase().includes(searchText.toLowerCase())
          )
        );
      }
  
      // Sort the filtered rows by the 'created_at' field in descending order
      filteredRows.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  
      setRows(filteredRows);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const handleStartDateChange = (event) => {
    setStartDate(event.target.value);
  };

  const handleEndDateChange = (event) => {
    setEndDate(event.target.value);
  };

  const handleSearchTextChange = (event) => {
    setSearchText(event.target.value);
  };

  const handleDelete = async (id, event) => {
    event.stopPropagation(); // Stop event propagation to prevent row selection
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(
          `https://client.hireclassestakers.com/backend/deletePost.php?id=${id}`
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
    { field: "title", headerName: "Name", width: 150 },
    { field: "ppic", headerName: "FeaturedImage", width: 150,
    renderCell: (params) => (
      <img src={`https://client.hireclassestakers.com${params.value}`} alt="Featured Image" style={{ width: 100, height: 100 }} />
    )
  },
    { field: "meta_title", headerName: "Meta Title", width: 150 },
    { field: "meta_description", headerName: "Meta Description", width: 150 },
    { field: "created_at", headerName: "Published", width: 150 },
    {
      field: "Action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => (
        <div>
          <Link to={`../edit-post/${params.row.id}`}>
            <Button variant="outlined">Edit</Button>
          </Link>
          <Button
            variant="outlined"
            onClick={(event) => handleDelete(params.id, event)}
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
          marginBottom: "50px",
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
              Total Posts
            </Typography>
          </Box>
        </Container>
      </Stack>
      <Box display="flex" justifyContent="center" mb={4}>
        <TextField
          label="Start Date"
          type="date"
          value={startDate}
          onChange={handleStartDateChange}
          InputLabelProps={{
            shrink: true,
          }}
          variant="outlined"
          size="small"
          sx={{ mr: 2 }}
        />
        <TextField
          label="End Date"
          type="date"
          value={endDate}
          onChange={handleEndDateChange}
          InputLabelProps={{
            shrink: true,
          }}
          variant="outlined"
          size="small"
          sx={{ mr: 2 }}
        />
        <TextField
          label="Search"
          value={searchText}
          onChange={handleSearchTextChange}
          variant="outlined"
          size="small"
          sx={{ mr: 2 }}
        />
        <Button variant="contained" color="primary" onClick={fetchData}>
          Filter
        </Button>
      </Box>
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

export default AllPost;
