import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUserDetails } from "../../redux/userRelated/userHandle";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Button,
  Collapse,
  Table,
  TableBody,
  TableHead,
  Typography,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import {
  calculateOverallAttendancePercentage,
  calculateSubjectAttendancePercentage,
  groupAttendanceBySubject,
} from "../../components/attendanceCalculator";
import CustomPieChart from "../../components/CustomPieChart";
import { PurpleButton } from "../../components/buttonStyles";
import { StyledTableCell, StyledTableRow } from "../../components/styles";

const TeacherViewStudent = () => {
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const { currentUser, userDetails, response, loading, error } = useSelector(
    (state) => state.user
  );

  const address = "Student";
  const studentID = params.id;
  const teachSubject = currentUser.teachSubject?.subName;
  const teachSubjectID = currentUser.teachSubject?._id;

  useEffect(() => {
    dispatch(getUserDetails(studentID, address));
  }, [dispatch, studentID]);

  if (response) {
    console.log(response);
  } else if (error) {
    console.log(error);
  }

  const [sclassName, setSclassName] = useState("");
  const [studentSchool, setStudentSchool] = useState("");
  const [subjectMarks, setSubjectMarks] = useState("");
  const [subjectAttendance, setSubjectAttendance] = useState([]);

  const [openStates, setOpenStates] = useState({});

  const handleOpen = (subId) => {
    setOpenStates((prevState) => ({
      ...prevState,
      [subId]: !prevState[subId],
    }));
  };

  useEffect(() => {
    if (userDetails) {
      setSclassName(userDetails.sclassName || "");
      setStudentSchool(userDetails.school || "");
      setSubjectMarks(userDetails.examResult || "");
      setSubjectAttendance(userDetails.attendance || []);
    }
  }, [userDetails]);

  const overallAttendancePercentage =
    calculateOverallAttendancePercentage(subjectAttendance);
  const overallAbsentPercentage = 100 - overallAttendancePercentage;

  const chartData = [
    { name: "Présent", value: overallAttendancePercentage },
    { name: "Absent", value: overallAbsentPercentage },
  ];

  return (
    <>
      {loading ? (
        <>
          <div>Chargement...</div>
        </>
      ) : (
        <>
          <Box>
            <Typography variant="h4" align="center" gutterBottom>
              Détails de l'élève
            </Typography>
            <Box sx={{ margin: "0 auto", maxWidth: 800 }}>
              <Typography variant="h6" gutterBottom>
                Nom : {userDetails.name}
              </Typography>
              <Typography variant="h6" gutterBottom>
                Numéro d'inscription : {userDetails.rollNum}
              </Typography>
              <Typography variant="h6" gutterBottom>
                Classe : {sclassName.sclassName}
              </Typography>
              <Typography variant="h6" gutterBottom>
                École : {studentSchool.schoolName}
              </Typography>
            </Box>

            <Box sx={{ margin: "0 auto", maxWidth: 800 }}>
              <Typography
                variant="h5"
                align="center"
                gutterBottom
                sx={{ mt: 3 }}
              >
                Présence dans la matière {teachSubject}
              </Typography>

              {subjectAttendance && subjectAttendance.length > 0 ? (
                <>
                  <Box
                    sx={{ display: "flex", justifyContent: "center", mt: 2 }}
                  >
                    <Box sx={{ width: "300px", height: "300px" }}>
                      <CustomPieChart data={chartData} />
                    </Box>
                  </Box>

                  <Table>
                    <TableHead>
                      <StyledTableRow>
                        <StyledTableCell>Date</StyledTableCell>
                        <StyledTableCell>Statut</StyledTableCell>
                      </StyledTableRow>
                    </TableHead>
                    <TableBody>
                      {subjectAttendance
                        .filter(
                          (attendance) =>
                            attendance.subName._id === teachSubjectID
                        )
                        .map((attendance, index) => {
                          const date = new Date(attendance.date);
                          const formattedDate =
                            date.toLocaleDateString("fr-FR");
                          return (
                            <StyledTableRow key={index}>
                              <StyledTableCell>{formattedDate}</StyledTableCell>
                              <StyledTableCell>
                                {attendance.status}
                              </StyledTableCell>
                            </StyledTableRow>
                          );
                        })}
                    </TableBody>
                  </Table>

                  <Box
                    sx={{ display: "flex", justifyContent: "center", mt: 2 }}
                  >
                    <PurpleButton
                      variant="contained"
                      onClick={() =>
                        navigate(
                          `/Teacher/class/student/attendance/${studentID}/${teachSubjectID}`
                        )
                      }
                    >
                      Ajouter une présence
                    </PurpleButton>
                  </Box>
                </>
              ) : (
                <Box sx={{ textAlign: "center", mt: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Aucune présence enregistrée
                  </Typography>
                  <PurpleButton
                    variant="contained"
                    onClick={() =>
                      navigate(
                        `/Teacher/class/student/attendance/${studentID}/${teachSubjectID}`
                      )
                    }
                  >
                    Ajouter une présence
                  </PurpleButton>
                </Box>
              )}
            </Box>

            <Box sx={{ margin: "0 auto", maxWidth: 800, mt: 4 }}>
              <Typography variant="h5" align="center" gutterBottom>
                Notes dans la matière {teachSubject}
              </Typography>

              {subjectMarks && subjectMarks.length > 0 ? (
                <>
                  <Table>
                    <TableHead>
                      <StyledTableRow>
                        <StyledTableCell>Matière</StyledTableCell>
                        <StyledTableCell>Note</StyledTableCell>
                      </StyledTableRow>
                    </TableHead>
                    <TableBody>
                      {subjectMarks
                        .filter(
                          (result) => result.subName._id === teachSubjectID
                        )
                        .map((result, index) => (
                          <StyledTableRow key={index}>
                            <StyledTableCell>
                              {result.subName.subName}
                            </StyledTableCell>
                            <StyledTableCell>
                              {result.marksObtained}
                            </StyledTableCell>
                          </StyledTableRow>
                        ))}
                    </TableBody>
                  </Table>

                  <Box
                    sx={{ display: "flex", justifyContent: "center", mt: 2 }}
                  >
                    <PurpleButton
                      variant="contained"
                      onClick={() =>
                        navigate(
                          `/Teacher/class/student/marks/${studentID}/${teachSubjectID}`
                        )
                      }
                    >
                      Ajouter une note
                    </PurpleButton>
                  </Box>
                </>
              ) : (
                <Box sx={{ textAlign: "center", mt: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Aucune note enregistrée
                  </Typography>
                  <PurpleButton
                    variant="contained"
                    onClick={() =>
                      navigate(
                        `/Teacher/class/student/marks/${studentID}/${teachSubjectID}`
                      )
                    }
                  >
                    Ajouter une note
                  </PurpleButton>
                </Box>
              )}
            </Box>
          </Box>
        </>
      )}
    </>
  );
};

export default TeacherViewStudent;
