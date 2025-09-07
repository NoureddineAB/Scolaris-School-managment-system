import { Container, Grid, Paper } from "@mui/material";
import SeeNotice from "../../components/SeeNotice";
import Students from "../../assets/img1.png";
import Classes from "../../assets/img2.png";
import Teachers from "../../assets/img3.png";
import Fees from "../../assets/img4.png";
import styled from "styled-components";
import CountUp from "react-countup";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getAllSclasses } from "../../redux/sclassRelated/sclassHandle";
import { getAllStudents } from "../../redux/studentRelated/studentHandle";
import { getAllTeachers } from "../../redux/teacherRelated/teacherHandle";
import { useNavigate } from "react-router-dom";
import { Button, Typography } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ClassIcon from "@mui/icons-material/Class";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { Divider, List, ListItem } from "@mui/material";

const AdminHomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { studentsList } = useSelector((state) => state.student);
  const { sclassesList } = useSelector((state) => state.sclass);
  const { teachersList } = useSelector((state) => state.teacher);
  const [averageAttendance, setAverageAttendance] = useState(0);

  const { currentUser } = useSelector((state) => state.user);

  const adminID = currentUser._id;

  useEffect(() => {
    dispatch(getAllStudents(adminID));
    dispatch(getAllSclasses(adminID, "Sclass"));
    dispatch(getAllTeachers(adminID));
  }, [adminID, dispatch]);

  useEffect(() => {
    if (studentsList && studentsList.length > 0) {
      let totalAttendance = 0;
      let totalStudentsWithAttendance = 0;

      studentsList.forEach((student) => {
        if (student.attendance && student.attendance.length > 0) {
          const studentAttendance = student.attendance.reduce((acc, curr) => {
            return acc + (curr.status === "Présent" ? 1 : 0);
          }, 0);
          totalAttendance +=
            (studentAttendance / student.attendance.length) * 100;
          totalStudentsWithAttendance++;
        }
      });

      const average =
        totalStudentsWithAttendance > 0
          ? Math.round(totalAttendance / totalStudentsWithAttendance)
          : 0;

      setAverageAttendance(average);
    }
  }, [studentsList]);

  const numberOfStudents = studentsList && studentsList.length;
  const numberOfClasses = sclassesList && sclassesList.length;
  const numberOfTeachers = teachersList && teachersList.length;

  const quickActions = [
    {
      title: "Ajouter un élève",
      icon: <PersonAddIcon />,
      onClick: () => navigate("/Admin/addstudents"),
    },
    {
      title: "Ajouter une classe",
      icon: <ClassIcon />,
      onClick: () => navigate("/Admin/addclass"),
    },
    {
      title: "Ajouter une notification",
      icon: <NotificationsIcon />,
      onClick: () => navigate("/Admin/addnotice"),
    },
    {
      title: "Ajouter une matière",
      icon: <AssignmentIcon />,
      onClick: () => navigate("/Admin/subjects/chooseclass"),
    },
  ];

  return (
    <>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={3} lg={3}>
            <StyledPaperBlue>
              <StyledImage src={Students} alt="Students" />
              <Title>Total des élèves</Title>
              <Data start={0} end={numberOfStudents} duration={2.5} />
            </StyledPaperBlue>
          </Grid>
          <Grid item xs={12} md={3} lg={3}>
            <StyledPaperGreen>
              <StyledImage src={Classes} alt="Classes" />
              <Title>Total des classes</Title>
              <Data start={0} end={numberOfClasses} duration={5} />
            </StyledPaperGreen>
          </Grid>
          <Grid item xs={12} md={3} lg={3}>
            <StyledPaperOrange>
              <StyledImage src={Teachers} alt="Teachers" />
              <Title>Total des enseignants</Title>
              <Data start={0} end={numberOfTeachers} duration={2.5} />
            </StyledPaperOrange>
          </Grid>
          <Grid item xs={12} md={3} lg={3}>
            <StyledPaperRed>
              <StyledImage src={Fees} alt="Attendance" />
              <Title>Taux de présence</Title>
              <Data
                start={0}
                end={averageAttendance}
                duration={2.5}
                suffix="%"
              />
            </StyledPaperRed>
          </Grid>
          <Grid item xs={12} md={6} lg={6}>
            <StyledSection>
              <SectionTitle variant="h6" gutterBottom>
                Notifications
              </SectionTitle>
              <Divider sx={{ mb: 2 }} />
              <SeeNotice />
            </StyledSection>
          </Grid>
          <Grid item xs={12} md={6} lg={6}>
            <StyledSection>
              <SectionTitle variant="h6" gutterBottom>
                Actions rapides
              </SectionTitle>
              <Divider sx={{ mb: 2 }} />
              <List sx={{ width: "100%" }}>
                {quickActions.map((action, index) => (
                  <ListItem key={index} sx={{ width: "100%", mb: 1 }}>
                    <ActionButton
                      onClick={action.onClick}
                      startIcon={action.icon}
                      fullWidth
                      variant="outlined"
                    >
                      {action.title}
                    </ActionButton>
                  </ListItem>
                ))}
              </List>
            </StyledSection>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

// Styles existants modifiés et nouveaux styles
const StyledPaperBase = styled(Paper)`
  padding: 16px;
  display: flex;
  flex-direction: column;
  height: 200px;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
  }
`;

const StyledPaperBlue = styled(StyledPaperBase)`
  &::before {
    background-color: #2196f3;
  }
`;

const StyledPaperGreen = styled(StyledPaperBase)`
  &::before {
    background-color: #4caf50;
  }
`;

const StyledPaperOrange = styled(StyledPaperBase)`
  &::before {
    background-color: #ff9800;
  }
`;

const StyledPaperRed = styled(StyledPaperBase)`
  &::before {
    background-color: #f44336;
  }
`;

const StyledImage = styled.img`
  width: 60px;
  height: 60px;
  object-fit: contain;
`;

const Title = styled.p`
  font-size: 1.25rem;
  margin: 10px 0;
`;

const Data = styled(CountUp)`
  font-size: calc(1.3rem + 0.6vw);
  color: green;
`;

const QuickActionButton = styled(Button)`
  width: 100%;
  padding: 10px;
  margin: 5px 0;
  text-transform: none;
  color: white;

  &:hover {
    opacity: 0.9;
  }
`;

const StyledSection = styled(Paper)`
  padding: 20px;
  height: 100%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  background-color: #ffffff;

  @media (max-width: 600px) {
    padding: 15px;
  }
`;

const SectionTitle = styled(Typography)`
  font-size: 1.2rem;
  font-weight: 500;
  color: #2c3e50;
  margin-bottom: 8px;
`;

const ActionButton = styled(Button)`
  padding: 10px 15px;
  text-transform: none;
  font-size: 0.95rem;
  border-color: #e0e0e0;
  color: #333;
  justify-content: flex-start;

  &:hover {
    background-color: rgba(0, 0, 0, 0.04);
    border-color: #bdbdbd;
  }

  .MuiButton-startIcon {
    margin-right: 15px;
    color: #666;
  }
`;

export default AdminHomePage;
