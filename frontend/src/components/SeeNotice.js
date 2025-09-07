import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllNotices } from "../redux/noticeRelated/noticeHandle";
import { Paper } from "@mui/material";
import TableViewTemplate from "./TableViewTemplate";
import {
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Typography,
  ListItemButton,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import styled from "styled-components";

const SeeNotice = () => {
  const dispatch = useDispatch();

  const { currentUser, currentRole } = useSelector((state) => state.user);
  const { noticesList, loading, error, response } = useSelector(
    (state) => state.notice
  );

  useEffect(() => {
    if (currentRole === "Admin") {
      dispatch(getAllNotices(currentUser._id, "Notice"));
    } else {
      dispatch(getAllNotices(currentUser.school._id, "Notice"));
    }
  }, [dispatch]);

  if (error) {
    console.log(error);
  }

  const noticeColumns = [
    { id: "title", label: "Titre", minWidth: 170 },
    { id: "details", label: "Détails", minWidth: 100 },
    { id: "date", label: "Date", minWidth: 170 },
  ];

  const noticeRows = noticesList.map((notice) => {
    const date = new Date(notice.date);
    const dateString =
      date.toString() !== "Invalid Date"
        ? date.toLocaleDateString("fr-FR")
        : "Date invalide";
    return {
      title: notice.title,
      details: notice.details,
      date: dateString,
      id: notice._id,
    };
  });
  return (
    <List>
      {noticesList?.length > 0 ? (
        noticesList.map((notice, index) => (
          <ListItem key={index} disablePadding>
            <StyledListItemButton>
              <ListItemIcon>
                <NotificationsIcon />
              </ListItemIcon>
              <ListItemText
                primary={notice.title}
                secondary={
                  <>
                    <Typography component="span" variant="body2">
                      {notice.details}
                    </Typography>
                    <Typography
                      component="span"
                      variant="caption"
                      sx={{ display: "block", color: "#666" }}
                    >
                      {new Date(notice.date).toLocaleDateString()}
                    </Typography>
                  </>
                }
                primaryTypographyProps={{
                  style: { fontSize: "0.95rem", fontWeight: 500 },
                }}
              />
            </StyledListItemButton>
          </ListItem>
        ))
      ) : (
        <ListItem>
          <ListItemText
            primary="Aucune notification"
            primaryTypographyProps={{
              style: { textAlign: "center", color: "#666" },
            }}
          />
        </ListItem>
      )}
    </List>
  );
};

const StyledListItemButton = styled(ListItemButton)`
  padding: 8px 4px;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.04);
  }

  .MuiListItemIcon-root {
    min-width: 40px;
    color: #666;
  }

  .MuiListItemText-primary {
    color: #333;
  }

  .MuiListItemText-secondary {
    margin-top: 4px;
  }
`;

export default SeeNotice;
