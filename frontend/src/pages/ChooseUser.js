import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Grid,
  Paper,
  Box,
  Container,
  CircularProgress,
  Backdrop,
  Stack,
  Typography,
} from "@mui/material";
import { AccountCircle, School, Group } from "@mui/icons-material";
import SchoolIcon from "@mui/icons-material/School";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/userRelated/userHandle";
import Popup from "../components/Popup";

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const password = "zxc";

  const { status, currentUser, currentRole } = useSelector(
    (state) => state.user
  );

  const [loader, setLoader] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (user === "Admin") {
      if (visitor === "guest") {
        const email = "yogendra@12";
        const fields = { email, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else {
        navigate("/Adminlogin");
      }
    } else if (user === "Student") {
      if (visitor === "guest") {
        const rollNum = "1";
        const studentName = "Dipesh Awasthi";
        const fields = { rollNum, studentName, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else {
        navigate("/Studentlogin");
      }
    } else if (user === "Teacher") {
      if (visitor === "guest") {
        const email = "tony@12";
        const fields = { email, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else {
        navigate("/Teacherlogin");
      }
    }
  };

  useEffect(() => {
    if (status === "success" || currentUser !== null) {
      if (currentRole === "Admin") {
        navigate("/Admin/dashboard");
      } else if (currentRole === "Student") {
        navigate("/Student/dashboard");
      } else if (currentRole === "Teacher") {
        navigate("/Teacher/dashboard");
      }
    } else if (status === "error") {
      setLoader(false);
      setMessage("Erreur réseau");
      setShowPopup(true);
    }
  }, [status, currentRole, navigate, currentUser]);

  return (
    <StyledContainer>
      <Container>
        <Stack
          direction="column"
          alignItems="center"
          spacing={2}
          sx={{ mb: 5 }}
        >
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
            <SchoolIcon
              sx={{
                color: "white",
                fontSize: "3.5rem",
              }}
            />
            <Typography
              variant="h3"
              component="div"
              sx={{
                color: "white",
                fontWeight: 600,
                letterSpacing: 1,
              }}
            >
              Scolaris
            </Typography>
          </Stack>
          <Typography
            variant="h4"
            align="center"
            sx={{
              color: "rgba(255, 255, 255, 0.9)",
              fontWeight: 500,
            }}
          >
            Bienvenue sur le Système de Gestion Scolaire
          </Typography>
        </Stack>
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} sm={6} md={4}>
            <StyledBox onClick={() => navigateHandler("Admin")}>
              <IconWrapper>
                <AccountCircle sx={{ fontSize: "3rem", color: "#7f56da" }} />
              </IconWrapper>
              <ContentWrapper>
                <BoxTitle>Administrateur</BoxTitle>
                <BoxDescription>
                  Connectez-vous en tant qu'administrateur pour accéder au
                  tableau de bord et gérer les données de l'application.
                </BoxDescription>
              </ContentWrapper>
            </StyledBox>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <StyledBox onClick={() => navigateHandler("Student")}>
              <IconWrapper>
                <School sx={{ fontSize: "3rem", color: "#7f56da" }} />
              </IconWrapper>
              <ContentWrapper>
                <BoxTitle>Élève</BoxTitle>
                <BoxDescription>
                  Connectez-vous en tant qu'élève pour accéder aux cours et aux
                  devoirs.
                </BoxDescription>
              </ContentWrapper>
            </StyledBox>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <StyledBox onClick={() => navigateHandler("Teacher")}>
              <IconWrapper>
                <Group sx={{ fontSize: "3rem", color: "#7f56da" }} />
              </IconWrapper>
              <ContentWrapper>
                <BoxTitle>Enseignant</BoxTitle>
                <BoxDescription>
                  Connectez-vous en tant qu'enseignant pour créer des cours, des
                  devoirs et suivre les progrès des élèves.
                </BoxDescription>
              </ContentWrapper>
            </StyledBox>
          </Grid>
        </Grid>
      </Container>
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loader}
      >
        <CircularProgress color="inherit" />
        Veuillez patienter
      </Backdrop>
      <Popup
        message={message}
        setShowPopup={setShowPopup}
        showPopup={showPopup}
      />
    </StyledContainer>
  );
};

export default ChooseUser;

const StyledContainer = styled.div`
  background: linear-gradient(to bottom, #411d70, #19118b);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 2rem;
`;

const StyledBox = styled(Paper)`
  padding: 2rem;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 300px;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    background-color: white;
  }
`;

const IconWrapper = styled.div`
  background: rgba(127, 86, 218, 0.1);
  border-radius: 50%;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;

  ${StyledBox}:hover & {
    transform: scale(1.1);
    background: rgba(127, 86, 218, 0.15);
  }
`;

const ContentWrapper = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
`;

const BoxTitle = styled.h2`
  color: #2c2143;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
`;

const BoxDescription = styled.p`
  color: #666;
  font-size: 1rem;
  line-height: 1.5;
  margin: 0;
`;
