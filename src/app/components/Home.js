import { Box, Typography, Button } from "@mui/material";
import Image from "next/image";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";



export default function Home() {
  return (
    <Box
      id="home"
      sx={{
        minHeight: "85vh",
        backgroundColor: "rgba(0, 59, 73, 1)",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        // alignItems: "center",
        // justifyContent: "space-between",
        px: { xs: 3, md: 2.5 },
        py: { xs: 4, md: 0 },
        gap: { xs: 4, md: 6 },
        // border: "1px solid white",
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", md: "70%" },
          color: "white",
          textAlign: { xs: "center", md: "left" },
          mt: 20,
          // border: "1px solid white",
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "32px", md: "60px" },
            // fontWeight: 500,
            letterSpacing: ".5px",
            lineHeight: 1.2,
          }}
        >
          WELCOME TO APS NAVICAP FZCO
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mb: 3,
            mt: 2,
            maxWidth: { xs: "100%", md: 500 },
            mx: { xs: "auto", md: 0 },
          }}
        >
          A global shipping investment & asset management firm & dedicated focus
          on oil, chemical and gas tankers
        </Typography>

        <Button
          variant="contained"
          color="rgba(0, 59, 73, 1)"
          endIcon={<KeyboardArrowDownIcon />}
          sx={{
            // animation: `${bounce} 1.5s infinite`,
            borderRadius: "5px",
            px: 3,
            py: 1.2,
            fontWeight: 500,
            boxShadow: "none",
            backgroundColor: "white",
            color: "rgba(0, 59, 73, 1)",
          }}
        >
          Learn More
        </Button>
      </Box>

      <Box
        sx={{
          width: { xs: "100%", md: "30%" },
          display: "flex",
          justifyContent: { xs: "center", md: "flex-end" },
          alignItems: "center",
          mt: 5,
          // border: "1px solid white",
        }}
      >
        <Image
          src="/assets/Banner.png"
          alt="Hero"
          width={500}
          height={500}
          style={{
            objectFit: "contain",
            borderRadius: "16px",
          }}
        />
      </Box>
    </Box>
  );
}
