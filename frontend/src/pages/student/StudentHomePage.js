import React, { useEffect, useState } from "react";
import {
  Container,
  ListItemIcon,
  ListItem,
  ListItemText,
  Grid,
  List,
  Chip,
  Paper,
  Typography,
  Box,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { calculateOverallAttendancePercentage } from "../../components/attendanceCalculator";
import CustomPieChart from "../../components/CustomPieChart";
import { getUserDetails } from "../../redux/userRelated/userHandle";
import styled from "styled-components";
import SeeNotice from "../../components/SeeNotice";
import CountUp from "react-countup";
import Subject from "../../assets/subjects.svg";
import Assignment from "../../assets/assignment.svg";
import { getSubjectList } from "../../redux/sclassRelated/sclassHandle";

const StudentHomePage = () => {
  const dispatch = useDispatch();

  const { userDetails, currentUser, loading, response } = useSelector(
    (state) => state.user
  );
  const { subjectsList } = useSelector((state) => state.sclass);

  const [subjectAttendance, setSubjectAttendance] = useState([]);

  const classID = currentUser.sclassName._id;

  useEffect(() => {
    dispatch(getUserDetails(currentUser._id, "Student"));
    dispatch(getSubjectList(classID, "ClassSubjects"));
  }, [dispatch, currentUser._id, classID]);

  const numberOfSubjects = subjectsList && subjectsList.length;

  useEffect(() => {
    if (userDetails) {
      setSubjectAttendance(userDetails.attendance || []);
    }
  }, [userDetails]);

  const overallAttendancePercentage =
    calculateOverallAttendancePercentage(subjectAttendance);
  const overallAbsentPercentage = 100 - overallAttendancePercentage;

  const chartData = [
    { name: "Present", value: overallAttendancePercentage },
    { name: "Absent", value: overallAbsentPercentage },
  ];
  return (
    <>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3} justifyContent="center" alignItems="center">
          {/* Statistiques */}
          <Grid item xs={12} md={10} lg={8}>
            <Grid container spacing={3} justifyContent="center">
              <Grid item xs={12} md={4}>
                <StyledPaper>
                  <img src={Subject} alt="Subjects" />
                  <ContentWrapper>
                    <Title>Total Subjects</Title>
                    <Data start={0} end={numberOfSubjects} duration={2.5} />
                  </ContentWrapper>
                </StyledPaper>
              </Grid>
              <Grid item xs={12} md={4}>
                <StyledPaper>
                  <img src={Assignment} alt="Assignments" />
                  <ContentWrapper>
                    <Title>Total Assignments</Title>
                    <Data start={0} end={15} duration={4} />
                  </ContentWrapper>
                </StyledPaper>
              </Grid>
              <Grid item xs={12} md={4}>
                <StyledPaper>
                  <ContentWrapper>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Title>Taux de présence</Title>
                        <Data
                          start={0}
                          end={overallAttendancePercentage}
                          duration={2}
                          suffix="%"
                        />
                      </Box>
                    </Box>
                  </ContentWrapper>
                </StyledPaper>
              </Grid>
            </Grid>
          </Grid>

          {/* Notices */}
          <Grid item xs={12} md={10} lg={8}>
            <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
              <SeeNotice />
            </Paper>
          </Grid>
          <Grid item xs={12} md={10} lg={8}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Devoirs à Rendre
              </Typography>
              <List>
                {/* Mapper sur les devoirs */}
                <ListItem>
                  <ListItemIcon>
                    <AssignmentIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Devoir de Mathématiques"
                    secondary="À rendre pour le 15 juin"
                  />
                  <Chip label="2 jours restants" color="warning" />
                </ListItem>
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

const StyledPaper = styled(Paper)`
  padding: 24px;
  display: flex;
  flex-direction: row;
  height: 120px;
  align-items: center;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  border: 1px solid rgba(127, 86, 218, 0.1);
  transition: all 0.3s ease;
  border-radius: 16px;

  img {
    background: rgba(127, 86, 218, 0.1);
    border-radius: 12px;
    padding: 12px;
    margin-right: 20px;
    width: 45px;
    height: 45px;
    transition: all 0.3s ease;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(127, 86, 218, 0.15);
    border: 1px solid rgba(127, 86, 218, 0.2);

    img {
      background: rgba(127, 86, 218, 0.15);
      transform: scale(1.05);
    }
  }
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
`;

const Title = styled.p`
  font-size: 0.875rem;
  color: #666;
  margin: 0;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const Data = styled(CountUp)`
  font-size: 1.75rem;
  color: #7f56da;
  font-weight: 700;
  line-height: 1;
  margin-top: 8px;
`;

export default StudentHomePage;
