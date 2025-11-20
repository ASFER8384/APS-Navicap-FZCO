"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Image from "next/image";
import Link from "next/link";

const pages = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "What We Do", link: "#whatWeDo" },
];

export default function Header() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        color="transparent"
        style={{ boxShadow: "none" }}
      >
        <Toolbar>
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
            <Image
              src="/assets/logo-primary.svg"
              alt="Logo"
              width={120}
              height={80}
              style={{ objectFit: "contain" }}
            />
          </Box>

          {!isMobile && (
            <Box>
              {pages.map((page) => (
                <Link key={page.name} href={page.link} scroll={true}>
                  <Button
                    color="inherit"
                    sx={{
                      ml: 2,
                      textTransform: "none",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    {page.name}
                  </Button>
                </Link>
              ))}
            </Box>
          )}

          {isMobile && (
            <>
              <IconButton
                size="large"
                edge="end"
                color="inherit"
                aria-label="menu"
                onClick={handleOpenNavMenu}
              >
                <MenuIcon />
              </IconButton>

              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                keepMounted
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
              >
                {pages.map((page) => (
                  <MenuItem key={page.name} onClick={handleCloseNavMenu}>
                    <Link
                      href={page.link}
                      scroll={true}
                      style={{
                        textDecoration: "none",
                        color: "rgba(0, 59, 73, 1)",
                        width: "100%",
                      }}
                    >
                      <Typography
                        sx={{ color: "rgba(0, 59, 73, 1)" }}
                        textAlign="center"
                      >
                        {page.name}
                      </Typography>
                    </Link>
                  </MenuItem>
                ))}
              </Menu>
            </>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
