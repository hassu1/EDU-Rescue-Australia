
import {Box,Button} from '@mui/material'
import { NavLink } from 'react-router-dom';

const CustonButton = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          gap: "10px",
          margin: '30px auto'
        }}
      >
        <NavLink to="tel:+61489988404">
        <Button
          sx={{
            backgroundColor: "#FF6B00",
            color: "#FFF",
            fontWeight: "500",
            lineHeight: "54px",
            transition: ".4s",
            borderRadius: "5px",
            height: "45px",
            "&:hover": {
              backgroundColor: "#0057A3", // Change background color on hover
              borderColor: "#FFF", // Change border color on hover
              color: "#FFF",
            },
            padding: {
              lg: "0 25px",
              md: "0 20px",
              sm: "1px 1px",
              xs: "0 17px",
            },
          }}
        >
          (+61)-489-988-404
        </Button>
        </NavLink>
      
         <NavLink to={'javascript:void(Tawk_API.toggle())'}>
               <Button
          sx={{
            backgroundColor: "#0057A3",
            color: "#FFF",
            fontWeight: "500",
            lineHeight: "54px",
            transition: ".4s",
            borderRadius: "5px",
            height: "45px",
            "&:hover": {
              backgroundColor: "#0057A3", // Change background color on hover
              borderColor: "#FFF", // Change border color on hover
              color: "#FFF",
            },
            padding: {
              lg: "0 25px",
              md: "0 20px",
              sm: "1px 1px",
              xs: "0 17px",
            },
          }}
        >
          Live Chat 
        </Button>
         </NavLink>
       
      </Box>
    </>
  );
};

export default CustonButton;
``