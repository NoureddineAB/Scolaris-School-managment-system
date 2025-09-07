import { Box, Typography, Link } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import styled from "styled-components";

const Footer = () => {
  return (
    <FooterContainer>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
          textAlign: "center",
          py: 3,
        }}
      >
        <Typography variant="h6" sx={{ color: "#2c2143", fontWeight: 600 }}>
          Besoin d'aide ?
        </Typography>
        <Typography variant="body1" sx={{ color: "#666" }}>
          Contactez l'administration de votre établissement
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            color: "#7f56da",
            "&:hover": {
              color: "#2c2143",
            },
          }}
        >
          <EmailIcon fontSize="small" />
          <Link
            href="mailto:support@scolaris.edu"
            sx={{
              color: "inherit",
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            }}
          >
            support@scolaris.edu
          </Link>
        </Box>
        <Typography
          variant="body2"
          sx={{
            color: "#999",
            mt: 2,
            fontSize: "0.875rem",
          }}
        >
          © 2025 Scolaris - Système de gestion scolaire
        </Typography>
      </Box>
    </FooterContainer>
  );
};

export default Footer;

const FooterContainer = styled.footer`
  width: 100%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  position: absolute;
  bottom: 0;
`;
