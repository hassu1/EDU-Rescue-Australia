import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Paper,
  Stack,
} from '@mui/material';

import { NavLink } from 'react-router-dom';

import FileCopyIcon from '@mui/icons-material/FileCopy';

const services = [
  {
    icon: <FileCopyIcon fontSize="large" style={{ color: '#0057A3'}} />,
    title: 'Online Class Help',
    to: 'online-class-help',
    description:
      'Struggling to keep up with your online classes? EDU Rescue Australia offers professional academic support for Australian students. We attend classes, manage coursework, and help you stay ahead.',
  },
  {
    icon: <FileCopyIcon fontSize="large" style={{ color: '#0057A3'}} />,
    title: 'Online Exam Help',
     to: 'online-exam-help',
    description:
      'Ace your online exams with expert guidance from EDU Rescue Australia. Our exam specialists assist with quizzes, midterms, and finals across major Australian universities.',
  },
  {
    icon: <FileCopyIcon fontSize="large" style={{ color: '#0057A3'}} />,
    title: 'Online Assignment Help',
     to: 'online-assignment-help',
    description:
      'Get custom assignment help tailored to Australian academic standards. EDU Rescue Australia delivers plagiarism-free and well-researched assignments for all subjects.',
  },
  {
    icon: <FileCopyIcon fontSize="large" style={{ color: '#0057A3'}} />,
    title: 'Online Essay Help',
     to: 'online-essay-help',
    description:
      'Need help writing academic essays? Our expert essay writers craft compelling, original essays that follow Australian university guidelines and referencing styles.',
  },
  {
    icon: <FileCopyIcon fontSize="large" style={{ color: '#0057A3'}} />,
    title: 'Research Proposal',
     to: 'research-proposal',
    description:
      'Receive end-to-end support on research reports. EDU Rescue Australia helps with literature reviews, data analysis, and structured academic writing for high-impact research.',
  },
  {
    icon: <FileCopyIcon fontSize="large" style={{ color: '#0057A3'}} />,
    title: 'Thesis Help',
     to: 'thesis-help',
    description:
      'Complete your postgraduate thesis with confidence. Our academic consultants provide full support—from proposal to final submission—aligned with Australian university criteria.',
  },
];

const ServicesTwo = () => {
  return (
    <Box component="section" py={10} sx={{ backgroundColor: '#f9f9f9' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={6}>
          <Typography variant="h4" component="h2" gutterBottom  sx={{
                      color: "#333931",
                      fontFamily: "Poppins",
                    }}>
            Exclusive Academic Services for Australian Students
            </Typography>
            <Typography variant="body1"  sx={{
                      color: "#333931",
                      fontWeight: "500",
                      fontFamily: "Poppins",
                    }}>
            At EDU Rescue Australia, we specialise in delivering high-quality academic assistance tailored to the unique requirements of students in Australian universities. From managing your online classes to completing complex research and thesis projects, our expert team is here to help you succeed.
            </Typography>
        </Box>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: 'center',
                  position: 'relative',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                  },
                }}
              >
                <Box mb={2}>{service.icon}</Box>
                <Typography variant="h6" gutterBottom  sx={{
                      fontWeight: "500",
                      fontFamily: "Poppins",
                    }}>
                  {service.title}
                </Typography>
                <Typography variant="body2" color="" paragraph  sx={{
                      color: "#333931",
                      fontWeight: "500",
                      fontFamily: "Poppins",
                    }}>
                  {service.description}
                </Typography>
                <NavLink to={service.to} underline="hover" style={{color: '#0057A3'}}>
                  Learn More
                </NavLink>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ServicesTwo;
