import { Avatar, Link, Typography , Toolbar ,AppBar } from "@mui/material";

type Props = {
  drawerWidth: number;
};

export default function Appbar({ drawerWidth }: Props) {
  return (
      <AppBar
          position="static"
          sx={{
            width: `calc(100% - ${drawerWidth}px)`,
            ml: `${drawerWidth}px`,
          }}
        >
          <Toolbar>
            <Link
              href="/"
              sx={{
                flexGrow: 1,
                textDecoration: "none",
                "&:hover": { fontSize: "16.5px", transition: " 0.2s all" },
              }}
              color="inherit"
            >
              My Expenses
            </Link>

            <Typography variant="h6" component="div">
              Lemo
            </Typography>

            <Avatar alt="Remy Sharp" sx={{ ml: "10px" }} src="/images/me.jpg" />
          </Toolbar>
        </AppBar>
  )
}
