import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Container, Stack, TextField, Button } from "@mui/material";
import { Typography } from "@mui/material";
import axios from "axios";


const Leads = () => {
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
      const response = await axios.get('');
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

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "Name", headerName: "Name", width: 150 },
    { field: "Email", headerName: "Email", width: 200 },
    { field: "Number", headerName: "Number", width: 150 },
    { field: "created_at", headerName: "TimeSpamed", width: 150 },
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
              Total Leads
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

export default Leads;
