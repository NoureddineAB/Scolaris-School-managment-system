import React from "react";
import { Link } from "react-router-dom";
import { Container, Grid, Box, Button, Stack, Typography } from "@mui/material";
import styled from "styled-components";
import Students from "../assets/studentsSVG.png";
import { LightPurpleButton } from "../components/buttonStyles";
import SchoolIcon from "@mui/icons-material/School";
import EmailIcon from "@mui/icons-material/Email";

const Homepage = () => {
  return (
    <StyledContainer>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <img src={Students} alt="students" style={{ width: "80%" }} />
          <Typography
            variant="body1"
            sx={{
              color: "#666",
              lineHeight: 1.6,
              mt: 3,
              textAlign: "center",
              fontSize: "1.1rem",
            }}
          >
            Simplifiez la gestion scolaire : organisez les classes, ajoutez
            élèves et personnel, suivez les présences, évaluez les performances
            et communiquez facilement. Accédez aux dossiers et consultez les
            notes en toute simplicité.
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <StyledPaper>
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={2}
                sx={{ mb: 4, justifyContent: "center" }}
              >
                <SchoolIcon
                  sx={{
                    color: "#2c2143",
                    fontSize: "4.5rem",
                  }}
                />
                <Typography
                  variant="h1"
                  component="div"
                  sx={{
                    color: "#2c2143",
                    fontWeight: 700,
                    letterSpacing: 1.5,
                    fontSize: { xs: "3.5rem", md: "4.5rem" },
                  }}
                >
                  Scolaris
                </Typography>
              </Stack>

              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: "2rem", md: "2.8rem" },
                  fontWeight: 600,
                  color: "#1a1a1a",
                  lineHeight: 1.2,
                  mb: 3,
                }}
              >
                Bienvenue sur le
                <br />
                <span
                  style={{
                    background: "linear-gradient(45deg, #2c2143, #7f56da)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Système de Gestion
                  <br />
                  Scolaire
                </span>
              </Typography>
            </Box>

            <StyledBox>
              <StyledLink to="/choose">
                <LightPurpleButton variant="contained" fullWidth>
                  Se connecter
                </LightPurpleButton>
              </StyledLink>

              <StyledText>
                Vous n'avez pas de compte ?{" "}
                <Link to="/Adminregister" style={{ color: "#550080" }}>
                  S'inscrire
                </Link>
              </StyledText>
            </StyledBox>
            <Box
              sx={{
                mt: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 1,
                color: "#666",
              }}
            >
              <Typography
                variant="h6"
                sx={{ color: "#2c2143", fontWeight: 500 }}
              >
                Besoin d'aide ?
              </Typography>
              <Typography variant="body1">
                Contactez l'administration de votre établissement
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  color: "#7f56da",
                }}
              >
                <EmailIcon fontSize="small" />
                <Link
                  href="mailto:support@scolaris.edu"
                  sx={{
                    color: "inherit",
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  support@scolaris.edu
                </Link>
              </Box>
              <Typography variant="body2" sx={{ color: "#999", mt: 1 }}>
                © 2025 Scolaris - Système de gestion scolaire
              </Typography>
            </Box>
          </StyledPaper>
        </Grid>
      </Grid>
    </StyledContainer>
  );
};

export default Homepage;

const StyledContainer = styled(Container)`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 1rem 0;
`;

const StyledPaper = styled.div`
  padding: 20px;
  height: 100%;
`;

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
`;

const StyledTitle = styled.h1`
  font-size: 3rem;
  color: #252525;
  font-weight: bold;
  padding-top: 0;
  letter-spacing: normal;
  line-height: normal;
`;

const StyledText = styled.p`
  margin: 0;
  letter-spacing: normal;
  line-height: normal;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
`;
