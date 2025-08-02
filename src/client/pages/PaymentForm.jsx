import {
    Stack,
    Box,
    Container,
    Grid,
    Typography,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button,
  } from "@mui/material";
  import { useStripe } from "@stripe/react-stripe-js";
  import { useState } from "react";
  
  const PaymentForm = () => {
    const StripeURL = import.meta.env.VITE_STRIPE_URL;
    const stripe = useStripe();
  
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      amount: "",
      number: "",
      currency: "USD", // Default currency
      error: null,
      success: null,
    });
  
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
  
    const handleSubmit = async (event) => {
      event.preventDefault();
      setFormData({ ...formData, error: null, success: null });
  
      if (!stripe) {
        // Stripe.js has not loaded yet.
        return;
      }
  
      try {
        const response = await fetch(StripeURL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            name: formData.name,
            amount: formData.amount,
            number: formData.number,
            currency: formData.currency, // Include selected currency in the request
          }),
        });
  
        const session = await response.json();
  
        // Redirect to the Checkout page
        const result = await stripe.redirectToCheckout({
          sessionId: session.sessionId,
        });
  
        if (result.error) {
          setFormData({ ...formData, error: result.error.message });
        }
      } catch (error) {
        setFormData({
          ...formData,
          error: "An error occurred while processing the payment",
        });
        console.error("Error:", error);
      }
    };
  
    return (
      <>
        <Stack
          sx={{
            bgcolor: "#FFF",
            position: "relative",
            zIndex: 1,
            padding: "40px 35px 35px 35px",
            boxShadow: "0px 30px 40px 0px rgba(1,11,69,0.06)",
            borderRadius: "15px",
            marginBottom: 0,
          }}
        >
          <Box>
            <Typography
              variant="h2"
              color={"#000"}
              fontFamily={"Poppins"}
              fontSize={"25px"}
              textAlign={"center"}
              pl={"10px"}
            >
              Payment Process
            </Typography>
          </Box>
          <form onSubmit={handleSubmit}>
            <TextField
              type="text"
              name="name"
              label="Name"
              value={formData.name}
              onChange={handleChange}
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
              name="email"
              label="Email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
              autoComplete="false"
              sx={{
                marginTop: "20px",
                marginBottom: "15px",
              }}
            />
  
            <Grid container spacing={2} alignItems={"center"}>
              <Grid item lg={2} md={2} sm={2} xs={2}>
                <FormControl>
                  {/* <InputLabel id="currency-label">Currency</InputLabel> */}
                  <Select
                    labelId="currency-label"
                    id="currency"
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                  >
                    <MenuItem value="USD">USD</MenuItem>
                    <MenuItem value="EUR">EUR</MenuItem>
                    <MenuItem value="GBP">GBP</MenuItem>
                    {/* Add more currency options as needed */}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item lg={10} md={10} sm={10} xs={10}>
                <TextField
                  type="number"
                  name="amount"
                  label="Amount"
                  value={formData.amount}
                  onChange={handleChange}
                  fullWidth
                  required
                  autoComplete="false"
                  sx={{
                    marginTop: "20px",
                    marginBottom: "15px",
                  }}
                />
              </Grid>
            </Grid>
  
            <TextField
              type="number"
              name="number"
              label="Number"
              value={formData.number}
              onChange={handleChange}
              fullWidth
              required
              autoComplete="false"
              sx={{
                marginTop: "20px",
                marginBottom: "15px",
              }}
            />
  
            <Button
              type="submit"
              style={{
                background: "#2E3165",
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
                Pay with Stripe
              </Typography>
            </Button>
            <div style={{ background: "#FFF", color: "#000" }}>
              <Typography fontWeight={"700"}>
                {formData.error && <div>{formData.error}</div>}
              </Typography>
              <Typography fontWeight={"700"}>
                {formData.success && <div>{formData.success}</div>}{" "}
              </Typography>
            </div>
          </form>
        </Stack>
      </>
    );
  };
  
  export default PaymentForm;
  