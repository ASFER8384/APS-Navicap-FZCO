"use client";

import { Typography, Container } from "@mui/material";

export default function AboutCompany() {
  return (
    <Container
      id="about"
      maxWidth="lg"
      sx={{
        py: { xs: 4, sm: 6, md: 8 },
        px: { xs: 2, sm: 0 },
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start", // Align everything to the left
        textAlign: "left",
        height: "500px",
      }}
    >
      <Typography
        variant="h4"
        fontWeight="700"
        sx={{
          mb: { xs: 2, sm: 3 },
          fontSize: { xs: ".8rem", sm: "1.2rem", md: "1.5rem" },
          letterSpacing: 1,
        }}
      >
        ABOUT COMPANY
      </Typography>

      <Typography
        fontWeight="700"
        sx={{
          mb: { xs: 2, sm: 2 },
          fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
          maxWidth: { xs: "100%", sm: "90%", md: "100%" },
          lineHeight: { xs: 1.5, md: 1.7 },
          color: "rgba(0, 59, 73, 1)",
        }}
      >
        APS is a global shipping investment and asset management firm with
        offices in Dubai (DMCC) and Geneva, Switzerland.Our core expertise spans
        ship finance, vessel acquisition, and the commercial and technical
        management, as well as the sale and purchase of oil and chemical
        tankers. With strategically positioned operational hubs, our team
        leverages deep industry knowledge and strong financial expertise to
        provide a comprehensive, end-to-end approach to shipping investments and
        vessel operations.
      </Typography>

      <Typography
        sx={{
          color: "text.secondary",
          fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.20rem" },
          maxWidth: { xs: "100%", sm: "90%", md: "100%" },
          lineHeight: { xs: 1.6, md: 1.8 },
        }}
      >
        Since 2019, we have been at the forefront of ship investment, financing,
        and commercial management, with a specialized focus on oil, chemical,
        and gas tankers.We partner with shipowners, investors, and charterers
        around the world.
      </Typography>
    </Container>
  );
}
