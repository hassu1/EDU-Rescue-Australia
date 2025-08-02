import React, { useEffect, useState, useRef } from "react";
import { Stack, Box, Grid, Container, Typography, TextField, Button } from '@mui/material';

const Form = ({ id }) => {
  const EmailControllerURL = import.meta.env.VITE_EMAILSEND_URL;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [formattedCountryCode, setFormattedCountryCode] = useState("");
  const [message, setMessage] = useState("");

  const itiRefs = {
    banner: useRef(null)
  };

  useEffect(() => {
    const initializePhoneNumberInput = (id, ref) => {
      const input = document.getElementById(id);
      if (input) {
        ref.current = intlTelInput(input, {
          initialCountry: "auto",
          separateDialCode: true,
          showSelectedDialCode: true,
          geoIpLookup: function (callback) {
            fetch("https://ipinfo.io/json")
              .then((response) => {
                if (!response.ok) {
                  throw new Error("Failed to fetch IP information");
                }
                return response.json();
              })
              .then((data) => {
                const countryCode = data.country ? data.country : "";
                callback(countryCode);
              })
              .catch((error) => {
                console.error("Error fetching country code:", error);
              });
          },
        });

        return () => {
          if (ref.current) {
            ref.current.destroy();
          }
        };
      } else {
        console.error(`Input element with ID "${id}" not found`);
      }
    };

    initializePhoneNumberInput("bannerForm", itiRefs.banner);
  }, []);

  const handleSubmit = async (e, itiRef) => {
    e.preventDefault();

    if (itiRef.current) {
      const countryCode = itiRef.current.getSelectedCountryData().dialCode;
      const formattedCode = "(+" + countryCode + ")";
      const formattedCountryCode = formattedCode;

      const formData = new FormData();
      formData.append("Name", name);
      formData.append("Email", email);
      formData.append("Number", number);
      formData.append("CountryCode", formattedCountryCode);

      try {
        const response = await fetch(EmailControllerURL, {
          method: "POST",
          body: formData,
          timeout: 10000,
        });

        if (response.status === 200) {
          const responseData = await response.json();

          if (responseData.success) {
            setMessage(responseData.message);
            window.location.href = "/thankyou";
          } else {
            setMessage("Error: " + responseData.message);
          }
        } else {
          console.error("Error:", response.status);
          setMessage("Error submitting the form");
        }
      } catch (error) {
        console.error("Error:", error);
        setMessage("Error submitting the form: " + error.message);
      }
    }
  };

  const handleFormSubmit = (e) => {
    handleSubmit(e, itiRefs.banner);
  };

  return (
    <>
      <Box
        sx={{
          backgroundColor: "#FFF",
          marginTop: {
            lg: '110px',
            md: '110px',
            sm: '0px',
            xs: '0'
          },
          marginLeft: {
            lg: '0',
            md: '0',
            sm: '0',
            xs: '-18px',
          },
          padding: '30px 20px',
          boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
          height: 'auto',
          textAlign: 'start',
          width: {
            lg: '400px',
            md: '400px',
            sm: '100%',
            xs: '100%'
          }
        }}
      >
        <form onSubmit={handleFormSubmit}>
          <Typography variant='h2' color={'#000'} fontSize={'22px'} fontFamily={'Poppins'} mb={'15px'}>
            <b>Calculate</b> THE PRICE
          </Typography>
          <Typography variant='h3' color={'#000'} fontSize={'13px'} fontFamily={'Poppins'} mb={'15px'}>
            Make your first order with a 10% discount!
          </Typography>
          <TextField
            type="text"
            name="Name"
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            required
            autoComplete="false"
            sx={{
              marginTop: "20px",
              marginBottom: "15px",
            }}
          />
          <TextField
            type="email"
            name="Email"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            required
            autoComplete="false"
            sx={{
              marginTop: "20px",
              marginBottom: "15px",
            }}
          />
          <TextField
            name="Number"
            minLength="10"
            maxLength="15"
            fullWidth
            required
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="form-control bg-white"
            placeholder="Number"
            id={id}
            sx={{
              marginTop: "20px",
              marginBottom: "15px",
            }}
            InputProps={{
              classes: {
                input: "placeholder-padding",
              },
            }}
          />
          <input
            type="hidden"
            name="CountryCode"
            value={formattedCountryCode}
          />
          <Button
            type="submit"
            style={{
              background: "#0057A3",
              boxShadow: "0 16px 32px 0 rgba(0, 40, 120, .35)",
              transition: "all 0.5s ease",
              borderColor: "#ffffff00",
              padding: "10px",
              width: "100%",
              color: "#FFF",
              marginTop: "15px",
            }}
          >
            <Typography
              fontSize={{ lg: "16px", xs: "14px" }}
              fontWeight="600"
              color="'#FFF"
              fontFamily={"Poppins, sans-serif"}
            >
              Book Your Slot Now!
            </Typography>
          </Button>
        </form>
      </Box>
    </>
  );
};

export default Form;
