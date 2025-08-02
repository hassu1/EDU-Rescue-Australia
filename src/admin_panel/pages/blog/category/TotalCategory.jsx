import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import { Container, Stack } from "@mui/system";
import { Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import axios from "axios";
import useCategories from '../../../hooks/useHeader'
import useDeleteCategory from '../../../hooks/useHeader'

const TotalCategory = () => {
  const [rows, setRows] = useState([]);
  // const [loading, setLoading] = useState(true);

  const { categories, error,loading } = useCategories();
  // console.log("API Endpoint before hook call:", 'https://client.hireclassestakers.com/backend/DeleteCategory.php');
  const { deleteCategory } = useDeleteCategory('https://client.hireclassestakers.com/backend/DeleteCategory.php');
    // console.log(`https://client.hireclassestakers.com/backend/DeleteCategory.php`)

  const handleDelete = async (id, event) => {
    event.stopPropagation(); // Stop event propagation to prevent row selection
    if (window.confirm("Are you sure?")) {
      try {
        await deleteCategory(id);
        // Optionally, you can do something after successful deletion
        console.log(`Category with ID ${id} deleted successfully`);
      } catch (error) {
        console.error("Error deleting category:", error);
        // Optionally, you can handle errors here
      }
    }
  };

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "tname", headerName: "Name", width: 150 },

    {
      field: "Action",
      headerName: "Action",
      width: 150,
      renderCell: (params) => (
        <div>
          <Link to={`../edit-category/${params.row.id}`}>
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
              Total Categories
            </Typography>
          </Box>
        </Container>
      </Stack>
      <Box
        sx={{  width: "80%", margin: "auto", marginBottom: "50px" }}
      >
        <DataGrid
          autoHeight
          rows={categories.map(category => ({ ...category, id: category.id }))}
          columns={columns}
          loading={loading}
          pageSize={7}
          checkboxSelection
          disableSelectionOnClick
          sx={{

            width:'100%',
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

export default TotalCategory;
