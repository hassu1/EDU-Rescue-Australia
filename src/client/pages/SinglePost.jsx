import React, { useState, useEffect } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  CircularProgress,
  Stack,
  Grid,
  Button,
  IconButton,
} from "@mui/material";
import axios from "axios";
import useCustom from "../hooks/useCustom";
import { Facebook, LinkedIn, Twitter, WhatsApp } from "@mui/icons-material";
import { Helmet } from "react-helmet-async";
import DOMPurify from 'dompurify';
const SinglePost = () => {



  const { slug } = useParams(); // Use slug instead of id
  const [post, setPost] = useState(null);
  const [wait, setWait] = useState(true);

  const {
    data: posts,
    page,
    loading,
    rowsPerPage,
    handleChangePage,
    setRowsPerPage,
  } = useCustom("#");

  const fetchPost = async () => {
    try {
      const response = await axios.get(
        `#`
      );
      console.log("API Response:", response.data); // Log the API response
      setPost(response.data);
      setWait(false);
    } catch (error) {
      console.error("Error fetching post data:", error);
      setWait(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, [slug]);

  useEffect(() => {
    window.scrollTo(0, 0); // Or document.getElementById('root').scrollTo(0, 0);
  }, [slug]);

  if (wait) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center">
        <CircularProgress />
      </Box>
    );
  }

  const formatDate = (dateString) => {
    const dateObject = new Date(dateString);
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const monthName = monthNames[dateObject.getMonth()];
    const day = dateObject.getDate();
    const year = dateObject.getFullYear();

    return `${monthName} ${day}, ${year}`;
  };
  const formattedDate = formatDate(post.created_at);


  const postUrl = window.location.href;

  if (!post || post.message === "No data found") {
    return (
      <Typography variant="body1" align="center">
        Post not found
      </Typography>
    );
  }


  const shuffleArray = (array) => {
    let shuffledArray = array.slice();
    for (let i = shuffledArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
    }
    return shuffledArray;
  };

  const currentIndex = posts.findIndex((p) => p.slug === slug);
  const shuffledPosts = shuffleArray(posts);
  const prevPost = currentIndex > 0 ? shuffledPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < posts.length - 1 ? shuffledPosts[currentIndex + 1] : null;

  const imagePath = post.ppic
    ? `https://client.hireclassestakers.com${post.ppic}`
    : null;


 

  return (
    <>
    
        <Helmet>
        <title>{post.title}</title>
        <link rel="canonical" href={postUrl} />
        <meta name="description" content={post.excerpt || post.content.substring(0, 160)} />
        </Helmet>

      <Stack sx={{ backgroundColor: "#FFF", padding: "30px 0px" }}>
        <Container>
          <Grid container spacing={2}>
            <Grid item xl={9} lg={9} md={9} sn={9} xs={12}>
            <Box sx={{ boxShadow: '0px 0px 35px 0px rgba(0, 0, 0, 0.07)' , padding: '30px'}}>
              {imagePath && (
                <img
                  src={imagePath}
                  alt={post.title}
                  style={{ width: "100%", height: "auto" }}
                />
              )}
              <Box mt={2} mb={2}>
                <Typography
                  variant="h1"
                  fontSize={"30px"}
                  fontFamily={"Poppins"}
                >
                  {post.title}
                </Typography>
              </Box>
              <hr />
              <Grid container spacing={2}>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
                  <Box mt={2} mb={2} display={"flex"} gap={"20px"}>
                    <Typography
                      variant="body1"
                      fontSize={"20px"}
                      fontFamily={"Poppins"}
                      fontWeight={"700"}
                    >
                      By Admin:
                    </Typography>
                    |
                    <Typography
                      variant="body1"
                      fontSize={"20px"}
                      fontFamily={"Poppins"}
                      fontWeight={"700"}
                    >
                      {formattedDate}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
                  <Box
                    display="flex"
                    alignItems={"center"}
                    justifyContent={"center"}
                    gap={2}
                    mt={1}
                  >
                    <IconButton
                      component="a"
                      href={`https://www.facebook.com/sharer.php?u=${postUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="share on facebook"
                    >
                      <Facebook sx={{ color: "#0057A3" }} />
                    </IconButton>
                    <IconButton
                      component="a"
                      href={`https://twitter.com/intent/tweet?url=${postUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="share on twitter"
                    >
                      <Twitter sx={{ color: "#0057A3" }} />
                    </IconButton>
                    <IconButton
                      component="a"
                      href={`https://www.linkedin.com/shareArticle?url=${postUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="share on linkedin"
                    >
                      <LinkedIn sx={{ color: "#0057A3" }} />
                    </IconButton>
                    <IconButton
                      component="a"
                      href={`https://api.whatsapp.com/send?text=${postUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="share on whatsapp"
                    >
                      <WhatsApp sx={{ color: "#0057A3" }} />
                    </IconButton>
                  </Box>
                </Grid>
              </Grid>
              <hr />
             
              <Box mt={2} mb={2}>
                <Typography
                  variant="body1"
                  fontFamily={"Poppins"}
                  textAlign={"justify"}
                  fontSize={"17px"}
                  fontWeight={"500"}
                 sx={{
                  margin: '10px auto'
                 }}
                >
                 <div
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
                    style={{ margin: '10px auto'}}
                  />
                </Typography>
              </Box>
         

              <Box mt={4} mb={4} display="flex" justifyContent="space-between">
                <Grid container spacing={2}>
                  <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
                    {prevPost && (
                      <Box sx={{ backgroundColor: "#f7f7f7", padding: "20px" }}>
                        <Link
                          to={`/blogs/${prevPost.slug}`}
                          style={{ textDecoration: "none" }}
                        >
                          <Typography
                            variant="body1"
                            fontSize={"20px"}
                            fontFamily={"Poppins"}
                            fontWeight={"500"}
                            textAlign={"left"}
                            color={"#000"}
                          >
                            ← Previous Post:
                          </Typography>
                          <Typography
                            variant="body1"
                            fontFamily={"Poppins"}
                            fontSize={"18px"}
                            color="#000"
                            fontWeight={"700"}
                          >
                            {prevPost.title}
                          </Typography>
                        </Link>
                      </Box>
                    )}
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={6} xs={12}>
                    {nextPost && (
                      <Box sx={{ backgroundColor: "#f7f7f7", padding: "20px" }}>
                        <Link
                          to={`/blogs/${nextPost.slug}`}
                          style={{ textDecoration: "none" }}
                        >
                          <Typography
                            variant="body1"
                            fontSize={"20px"}
                            fontFamily={"Poppins"}
                            fontWeight={"500"}
                            textAlign={"left"}
                            color={"#000"}
                          >
                            Next Post →
                          </Typography>
                          <Typography
                            variant="body1"
                            fontFamily={"Poppins"}
                            fontSize={"18px"}
                            color="#000"
                            fontWeight={"700"}
                          >
                            {nextPost.title}
                          </Typography>
                        </Link>
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </Box>
              </Box>
             
            </Grid>
            <Grid item xl={3} lg={3} md={3} sm={3} xs={12}>
            <Box sx={{ margin: '10px auto'}}>
                <Typography
                  variant="h2"
                  color={"#000"}
                  fontFamily={"Poppins"}
                  fontWeight={"700"}
                  fontSize={"30px"}
                >
                 SHARE POST:
                </Typography>
                <hr style={{ marginTop: "10px" }} />
                <Box
                    display="flex"
                    alignItems={"center"}
                    justifyContent={"start"}
                    gap={2}
                    mt={1}
                  >
                    <IconButton
                      component="a"
                      href={`https://www.facebook.com/sharer.php?u=${postUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="share on facebook"
                    >
                      <Facebook sx={{ color: "#0057A3" }} />
                    </IconButton>
                    <IconButton
                      component="a"
                      href={`https://twitter.com/intent/tweet?url=${postUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="share on twitter"
                    >
                      <Twitter sx={{ color: "#0057A3" }} />
                    </IconButton>
                    <IconButton
                      component="a"
                      href={`https://www.linkedin.com/shareArticle?url=${postUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="share on linkedin"
                    >
                      <LinkedIn sx={{ color: "#0057A3" }} />
                    </IconButton>
                    <IconButton
                      component="a"
                      href={`https://api.whatsapp.com/send?text=${postUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="share on whatsapp"
                    >
                      <WhatsApp sx={{ color: "#0057A3" }} />
                    </IconButton>
                  </Box>
              </Box>
              <Box sx={{ margin: '10px auto'}}>
                <Typography
                  variant="h2"
                  color={"#000"}
                  fontFamily={"Poppins"}
                  fontWeight={"700"}
                  fontSize={"30px"}
                >
                  Popular
                </Typography>
                <hr style={{ marginTop: "10px" }} />
              </Box>

              {shuffleArray(posts).slice(0, 5).map((post, key) => (
                <NavLink
                  to={`/blogs/${post.slug}`}
                  style={{ textDecoration: "none" }}
                  key={key}
                  className={"singlepostli"}
                >
                  <Box
                    sx={{ display: "flex", flexWrap: "nowrap" }}
                    gap={2}
                    m={"20px auto"}
                  >
                    <img
                      src={
                        post.ppic
                          ? `https://client.hireclassestakers.com${post.ppic}`
                          : "default-image-path.jpg"
                      }
                      alt={post.title}
                      style={{
                        width: "40%",
                        height: "auto",
                        objectFit: "contain",
                      }}
                    />

                    <Typography
                      variant="h5"
                      fontSize={"13px"}
                      fontWeight={"700"}
                      fontFamily={"Poppins"}
                      textAlign={"left"}
                    >
                      {post.title}
                    </Typography>
                  </Box>
                </NavLink>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Stack>
    </>
  );
};

export default SinglePost;
