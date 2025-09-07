import { Stack, Typography } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";

const LogoWithText = () => {
  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1}
      sx={{
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
      }}
    >
      <SchoolIcon
        sx={{
          color: "white",
          fontSize: "2rem",
        }}
      />
      <Typography
        variant="h5"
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
  );
};

export default LogoWithText;
