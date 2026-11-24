import { Box, IconButton, Paper, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function PaperDetails() {
  return (
     <Paper sx={{ width: "350px", position:'relative' , mt:'25px'}}>
        
        <IconButton sx={{position:'absolute', right:'1px' , top:'1px'}}>
          <CloseIcon />
        </IconButton>

        <Box 
          sx={{ display: "flex", justifyContent: "space-between" , 
          padding:'40px 12px 8px' }}>
          <Typography component="p" variant="h6"
          sx={{pl:'16px'}}
          >
            GYM
          </Typography>
          <Typography component="p" variant="h6"
           sx={{pr:'16px'}}>
            $100
          </Typography>
        </Box>
      </Paper>
  )
}
