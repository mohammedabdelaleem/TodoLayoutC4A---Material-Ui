import {
  Box,
  Button,
  InputAdornment,
  styled,
  TextField,
  type ButtonProps,
} from "@mui/material";
import "../style.css";
import { AttachMoney, NavigateNext } from "@mui/icons-material";
import { purple } from "@mui/material/colors";

const ColorButton = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(purple[500]), // color background to be suitable with the button background
  backgroundColor: purple[500],
  "&:hover": {
    backgroundColor: purple[700],
  },
}));

export default function Create() {
  return (
    <Box component="form" sx={{ width: "330px", mt: "50px" }}>
      
      <TextField
        label="Transaction Title"
        fullWidth={true}
        sx={{ mt: "20px" }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">👉</InputAdornment>
            ),
          },
        }}
        variant="filled"
      />

      <TextField
        label="Amount"
        fullWidth={true}
        sx={{ mt: "20px" }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <AttachMoney />
              </InputAdornment>
            ),
          },
        }}
        variant="filled"
      />

      <ColorButton sx={{ mt: "20px" }} variant="contained">
        Submit
        <NavigateNext />
      </ColorButton>

      {/* <Button sx={{mt:'20px'}} variant="contained" endIcon={<NavigateNext />}>
  Submit
</Button> */}
    </Box>
  );
}
