import { Box, Container, Grid, Stack } from '@mui/material';
import { Chart } from 'chart.js/auto';
import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios';


//  LEads Charts
const ChartComponent = ({ data }) => {

  // return <canvas ref={chartContainer} />;
  const chartContainer = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartContainer && chartContainer.current) {
      // Calculate total leads count
      const totalLeads = data.reduce((total, lead) => total + 1, 0); // Assuming each data entry represents a lead

      chartInstance.current = new Chart(chartContainer.current, {
        type: 'bar',
        data: {
          labels: ['Total Leads'], // Use a single label for total leads
          datasets: [
            {
              label: 'Total Leads',
              data: [totalLeads], // Use total leads count as data
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0, // Ensure integer ticks only
              },
            },
          },
        },
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);

  return <canvas ref={chartContainer} />;
};

// User Chart
const UserChartComponent = ({ data }) => {

  const chartContainer = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartContainer && chartContainer.current) {
      // Calculate total users count
      const totalUsers = data.reduce((total, user) => total + 1, 0); // Assuming each data entry represents a user

      chartInstance.current = new Chart(chartContainer.current, {
        type: 'bar',
        data: {
          labels: ['Total Users'], // Use a single label for total users
          datasets: [
            {
              label: 'Total Users',
              data: [totalUsers], // Use total users count as data
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0, // Ensure integer ticks only
              },
            },
          },
        },
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);

  return <canvas ref={chartContainer} />;
};


const Dashboard = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("");
        setRows(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);


  const [user , setUsers] = useState([]);
  const [numberUser, setNumberUser] = useState(0);

  useEffect(() => {
    const fetchUser = async () =>{
      try {
        const response = await axios.get("https://client.hireclassestakers.com/backend/fetchUser.php");
        setUsers(response.data);
        setLoading(false);

        const count = response.data.length;
        setNumberUser(count);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    }
    fetchUser();
  },[])

  return (
    <>
      <Stack sx={{ padding:"30px 0px"}}>
        <Container>
          <Grid container spacing={5}>
            <Grid item xl={6} lg={6} md={6} sm={6} xs={12} mb={'10px'}>
                <Box>
                {loading ? (
                    <p>Loading...</p>
                  ) : (
                    <ChartComponent data={rows} />
                  )}
                </Box>
            </Grid>
            <Grid item xl={6} lg={6} md={6} sm={6} xs={12} mb={'10px'}>
                <Box>
                {loading ? (
                    <p>Loading...</p>
                  ) : (
                    <UserChartComponent data={user} />
                  )}
                </Box>
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};


export default Dashboard