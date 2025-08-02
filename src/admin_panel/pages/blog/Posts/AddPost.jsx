import React, { useEffect, useState } from "react";
import {
  Stack,
  Box,
  Container,
  TextField,
  Typography,
  Grid,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Input,
} from "@mui/material";

import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { display } from "@mui/system";
import ReactQuill from "react-quill";
import 'react-quill/dist/quill.snow.css';
import useCategories  from '../../../hooks/useHeader'


const AddPost = () => {
  const navigate = useNavigate();
  const { categories, loading, error } = useCategories();
  
  const [content, setContent] = useState('');
  
  // console.log(categories)
  const [formData, setFormData] = useState({
    title: '',
    meta_title: '',
    meta_description: '',
    post_category: '',
    ppic: null,
    slug:'',
  });

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6,] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image'],
      ['clean'],
      [{ 'paragraph': '<p>' }, { 'span': '<span>' }]
      [{ 'color': [] }, { 'background': [] }],  
    ],
  };
  
  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet', 'indent',
    'link', 'image',
    'color',
    'p', 'span' // Add paragraph and span formats
  ];

  

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    

    const data = new FormData();
    data.append('title', formData.title);
    data.append('meta_title', formData.meta_title);
    data.append('meta_description', formData.meta_description);
    data.append('post_category', formData.post_category);
    data.append('ppic', formData.ppic);
    data.append('content', content);
    data.append('slug', formData.title)
    try {
      const response = await axios.post(
        'https://client.hireclassestakers.com/backend/blogpost.php',
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          timeout: 10000,
        }
      );
      console.log("Response:", response.data);
      navigate("../post");
    } catch (error) {
      console.error("Error:", error);
    }
  };
  // fetch cateogry


  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      ppic: e.target.files[0],
    });
  };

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
              }}
               fontSize= {{
                  lg: "30px",
                  md: "30px",
                  xs: "25px",
                }}
            >
              Add Posts
            </Typography>
          </Box>
        </Container>
      </Stack>

      <Stack>
        <Container>
          <Grid container>
            <Grid item lg={12} md={12} sm={12} xs={12} m={"auto"}>
              <Box
                display={"flex"}
                gap={"20px"}
                m={"auto"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Typography> Add Post </Typography>
                <Button
                  sx={{
                    background:
                      "linear-gradient(90deg, #ff5860 0%, #ff55a5 100%)",
                  }}
                >
                  <Link to="../post" style={{ color: "#FFF" }}>
                    Total Posts
                  </Link>
                </Button>
              </Box>
            </Grid>
            <Box
              sx={{
                border: "1px solid #333333",
                width: "100%",
                marginTop: " 10px",
              }}
            />
            <form
              onSubmit={handleSubmit}
              style={{ width: "70%", margin: "15px auto" }}
              encType="multipart/form-data"
            >
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
                <TextField
                  type="text"
                  name="title"
                  label="Title"
                  value={formData.title}
                  multiline
                  rows={2}
                  fullWidth
                  required
                  autoComplete="false"
                  onChange={handleChange}
                  sx={{ backgroundColor:'#FFF'}}
                />
              </Grid>
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
                <TextField
                  type="text"
                  name="meta_title"
                  label="Meta Title"
                  multiline
                  rows={2}
                  value={formData.meta_title}
                  onChange={handleChange}
                  fullWidth
                  required
                  autoComplete="false"
                  sx={{ backgroundColor:'#FFF'}}
                />
              </Grid>
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
                <TextField
                  type="text"
                  name="meta_description"
                  label="Meta Description"
                  multiline
                  rows={2}
                  value={formData.meta_description}
                  onChange={handleChange}
                  fullWidth
                  required
                  autoComplete="false"
                  sx={{ backgroundColor:'#FFF'}}
                />
              </Grid>
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
                <FormControl fullWidth>
                  {/* <InputLabel htmlFor="image-input">Banner Image</InputLabel> */}
                  <label htmlFor="">Banner Image </label>
                  <Input
                    id="image-input"
                    name="ppic"
                    type="file"
                    onChange={handleImageChange}
                    required
                    sx={{ backgroundColor:'#FFF'}}
                  />
                </FormControl>
              </Grid>
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
               
                <FormControl fullWidth>
                  <InputLabel id="post-category-label">Post Category</InputLabel>
                  <Select
                  labelId="post-category-label"
                  id="post-category-select"
                  name="post_category"
                  value={formData.post_category || ""} // Use an empty string as the fallback value
                  onChange={handleChange}
                  required
                  placeholder="Select Any Category"
                  sx={{ backgroundColor:'#FFF'}}
                >
                  <MenuItem value="">Select Post Category Type</MenuItem>
                  {categories && categories.map(category => (
                    <MenuItem key={category.id} value={category.tname}>{category.tname}</MenuItem>
                  ))}
                </Select>
                </FormControl>
              
              </Grid>
              <Grid
                item
                lg={12}
                md={12}
                sm={12}
                xs={12}
                m={"auto"}
                mt={"20px"}
                mb={"34px"}
              >
               
               <ReactQuill
                theme="snow"
                modules={modules}
                formats={formats}
                value={content}
                onChange={setContent}
                className="bcontent"
                style={{ backgroundColor:'#FFF' , minHeight: '50vh'}}
              />
              
              </Grid>
              <Grid item xs={12}>
                <Box textAlign="center">
                  <Button
                    type="submit"
                    style={{
                      background: "#FFB02C",
                      boxShadow: "0 16px 32px 0 rgba(0, 40, 120, .35)",
                      transition: "all 0.5s ease",
                      borderColor: "#ffffff00",
                      padding: "10px",
                    }}
                    name="form1"
                  >
                    <Typography
                      fontSize={{ lg: "16px", xs: "14px" }}
                      fontWeight="600"
                      color="black"
                    >
                      Book Your Slot Now!
                    </Typography>
                  </Button>
                </Box>
              </Grid>
              <input type="hidden" name="slug" value={formData.title} />
            </form>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default AddPost;
