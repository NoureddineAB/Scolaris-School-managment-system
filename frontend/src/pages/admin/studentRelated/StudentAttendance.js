import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getUserDetails } from "../../../redux/userRelated/userHandle";
import { getSubjectList } from "../../../redux/sclassRelated/sclassHandle";
import { updateStudentFields } from "../../../redux/studentRelated/studentHandle";

import {
  Box,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Stack,
  TextField,
  CircularProgress,
  FormControl,
} from "@mui/material";
import { PurpleButton } from "../../../components/buttonStyles";
import Popup from "../../../components/Popup";

const StudentAttendance = ({ situation }) => {
  const dispatch = useDispatch();
  const { currentUser, userDetails, loading } = useSelector(
    (state) => state.user
  );
  const { subjectsList } = useSelector((state) => state.sclass);
  const { response, error, statestatus } = useSelector(
    (state) => state.student
  );
  const params = useParams();

  const [studentID, setStudentID] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [chosenSubName, setChosenSubName] = useState("");
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    if (situation === "Student") {
      setStudentID(params.id);
      const stdID = params.id;
      dispatch(getUserDetails(stdID, "Student"));
    } else if (situation === "Subject") {
      const { studentID, subjectID } = params;
      setStudentID(studentID);
      dispatch(getUserDetails(studentID, "Student"));
      setChosenSubName(subjectID);
    }
  }, [situation]);

  useEffect(() => {
    if (
      userDetails &&
      userDetails.sclassName &&
      userDetails.sclassName._id !== undefined
    ) {
      dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
    }
  }, [dispatch, userDetails]);

  const [subjectID, setSubjectID] = useState("");

  useEffect(() => {
    if (chosenSubName) {
      setSubjectID(chosenSubName);
    }
  }, [chosenSubName]);

  const submitHandler = (event) => {
    event.preventDefault();
    setLoader(true);
    const fields = {
      subName: subjectID,
      status: status,
      date: date,
    };
    dispatch(updateStudentFields(studentID, fields, "StudentAttendance"));
  };

  useEffect(() => {
    if (statestatus === "added") {
      setMessage("Présence enregistrée avec succès");
      setShowPopup(true);
      setLoader(false);
      setStatus("");
      setDate("");
    } else if (statestatus === "error") {
      setMessage("Une erreur s'est produite");
      setShowPopup(true);
      setLoader(false);
    }
  }, [statestatus, response]);

  return (
    <>
      <Box
        sx={{
          flex: "1 1 auto",
          alignItems: "center",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            maxWidth: 550,
            px: 3,
            py: "100px",
            width: "100%",
          }}
        >
          <div>
            <Stack spacing={1} sx={{ mb: 3 }}>
              <Typography variant="h4">Gestion des présences</Typography>
            </Stack>
            <form onSubmit={submitHandler}>
              <Stack spacing={3}>
                {situation === "Student" && (
                  <FormControl fullWidth>
                    <InputLabel id="subject-label">Matière</InputLabel>
                    <Select
                      labelId="subject-label"
                      id="subject-select"
                      value={subjectID}
                      label="Matière"
                      onChange={(event) => setSubjectID(event.target.value)}
                      required
                    >
                      {subjectsList?.map((subject) => (
                        <MenuItem key={subject._id} value={subject._id}>
                          {subject.subName}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
                <FormControl fullWidth>
                  <InputLabel id="status-label">Statut</InputLabel>
                  <Select
                    labelId="status-label"
                    id="status-select"
                    value={status}
                    label="Statut"
                    onChange={(event) => setStatus(event.target.value)}
                    required
                  >
                    <MenuItem value="Present">Présent</MenuItem>
                    <MenuItem value="Absent">Absent</MenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth>
                  <TextField
                    label="Date"
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    required
                  />
                </FormControl>

                <PurpleButton
                  fullWidth
                  size="large"
                  sx={{ mt: 3 }}
                  variant="contained"
                  type="submit"
                  disabled={loader}
                >
                  {loader ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Enregistrer"
                  )}
                </PurpleButton>
              </Stack>
            </form>
          </div>
        </Box>
      </Box>
      <Popup
        message={message}
        setShowPopup={setShowPopup}
        showPopup={showPopup}
      />
    </>
  );
};

export default StudentAttendance;
