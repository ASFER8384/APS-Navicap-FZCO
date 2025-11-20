"use client";

import { Grid } from "@mui/material";
import Home from "./components/Home";
import Header from "./components/Header";
import Service from "./components/Service.js";
import About from "./components/About";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <Grid>
      <Header />
      <Home />
      <About />
      <Service />
      <Footer />
    </Grid>
  );
}
