import { Box, Typography } from "@mui/material";
import React from "react";
import { NavLink } from "react-router-dom";

const NotFound = () => {
  return (
    <Box className="flex-container" sx={{ display:'flex', justifyContent:'center', alignItems:'center', flexWrap:'wrap', flexDirection:'column', gap:'10px'}}>
   
        <Typography variant="h2" color={'#FFF'} fontFamily={'Poppins'} fontSize={'50px'} className="fade-in" textAlign={'center'}> 
            4&nbsp;0&nbsp;4
        </Typography>
        <Typography variant="body1" color={'#FFF'} fontFamily={'Poppins'} fontSize={'35px'} className="fade-in" textAlign={'center'}> 
        Oops! Looks like you took a wrong turn. Let's get you back on track.
        </Typography>
        <NavLink to={'/'} name="button" className="notfoundbutton" style={{ marginTop:'10px'}}>
          Return To Home
        </NavLink>
     
    </Box>
  );
};

export default NotFound;
