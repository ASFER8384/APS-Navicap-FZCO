"use client";

import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Divider,
  IconButton,
} from "@mui/material";
import Image from "next/image";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Link from "next/link";

export default function Footer() {
  const footerItem = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "What We Do", link: "#whatWeDo" },
  ];

  return (
    <Box sx={{ bgcolor: "#f8f8f8", mt: 0, py: 4 }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 3,
          }}
        >
          <Stack direction="column" alignItems="start" spacing={0}>
            <Image
              src="/assets/logo-primary.svg"
              alt="APS Logo"
              width={120}
              height={50}
              style={{ objectFit: "contain" }}
            />
            <Typography variant="h6" fontWeight={600} sx={{ fontSize: "16px" }}>
              APS Navicap FZCO
            </Typography>
          </Stack>
          <Stack
            spacing={2}
            textAlign={{ xs: "left", sm: "right" }}
            direction="row"
          >
            {footerItem.map((item, index) => (
              <Link
                key={index}
                href={item.link}
                style={{ textDecoration: "none" }}
                scroll={true} // smooth scroll
              >
                <Typography
                  variant="body1"
                  sx={{
                    cursor: "pointer",
                    "&:hover": { color: "primary.main" },
                    color: "text.primary",
                  }}
                >
                  {item.name}
                </Typography>
              </Link>
            ))}
          </Stack>
        </Box>
        <Divider sx={{ my: 3, backgroundColor: "rgba(0, 59, 73, 1)" }} />
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} APS Navicap FZCO. All rights reserved.
          </Typography>

          <Stack direction="row" spacing={0}>
            <IconButton
              component="a"
              href="https://wa.me/971547937047"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon sx={{ color: "rgba(0, 59, 73, 1)" }} />
            </IconButton>

            <IconButton
              component="a"
              href="https://www.linkedin.com/company/aps.ae/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon sx={{ color: "rgba(0, 59, 73, 1)" }} />
            </IconButton>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
