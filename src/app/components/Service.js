"use client";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";
import Image from "next/image";

export default function Service() {
  return (
    <Box sx={{ backgroundColor: "#f4f6f8" }} id="whatWeDo">
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <Typography
          sx={{
            marginTop: "30px",
            fontSize: { xs: ".8rem", sm: "1.2rem", md: "1.5rem" },
            marginBottom: "10px",
          }}
        >
          What We Do
        </Typography>
        <Typography sx={{ fontSize: "30px", color: "rgba(0, 59, 73, 1)" }}>
          We guarantee fast and safe Service
        </Typography>
      </Box>

      <Box
        sx={{
          // minHeight: "80vh",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: 4,
          px: { xs: 2, md: 8 },
          py: 6,
        }}
      >
        <Card
          sx={{
            width: { xs: "100%", md: "48%" },
            borderRadius: "16px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
            backgroundColor: "white",
            height: "300px",
            padding: "20px",
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              gap: 2,
              // padding: "20px",
            }}
          >
            <Box>
              <Image
                src="/assets/Ship.png"
                alt="Ship Supply"
                width={60}
                height={60}
                style={{ objectFit: "contain" }}
              />
            </Box>

            <Box>
              <Typography
                variant="h5"
                fontWeight={600}
                gutterBottom
                color="rgba(0, 59, 73, 1)"
              >
                Ship Investment & Management
              </Typography>

              <Typography variant="body1" color="text.secondary">
                We help clients develop high-performing tanker portfolios
                aligned with market trends and long-term strategic goals
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              sx={{
                width: { xs: "100%", sm: "40%", md: "30%" },
                mt: 2,
                background: "rgba(0, 59, 73, 1)",
              }}
            >
              Learn More
            </Button>
          </CardContent>
        </Card>

        <Card
          sx={{
            width: { xs: "100%", md: "48%" },
            borderRadius: "16px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
            backgroundColor: "white",
            height: "300px",
            padding: "20px",
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              gap: 2,
              // padding: "20px",
            }}
          >
            <Box>
              <Image
                src="/assets/Finance1.png"
                alt="Ship Supply"
                width={60}
                height={60}
                style={{ objectFit: "contain" }}
              />
            </Box>

            <Box>
              <Typography
                variant="h5"
                fontWeight={600}
                gutterBottom
                color="rgba(0, 59, 73, 1)"
              >
                Ship Finance
              </Typography>

              <Typography variant="body1" color="text.secondary">
                We deliver flexible, structured financing tailored to the
                capital needs of shipping ventures:.
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              sx={{
                width: { xs: "100%", sm: "40%", md: "30%" },
                mt: 2,
                background: "rgba(0, 59, 73, 1)",
              }}
            >
              Learn More
            </Button>
          </CardContent>
        </Card>
      </Box>
      <Box
        sx={{
          // minHeight: "80vh",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: 4,
          px: { xs: 2, md: 8 },
          // py: 6,
          paddingBottom: "40px",
        }}
      >
        <Card
          sx={{
            width: { xs: "100%", md: "48%" },
            borderRadius: "16px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
            backgroundColor: "white",
            height: "300px",
            padding: "20px",
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              gap: 2,
              // padding: "20px",
            }}
          >
            <Box>
              <Image
                src="/assets/Venture.png"
                alt="Ship Supply"
                width={60}
                height={60}
                style={{ objectFit: "contain" }}
              />
            </Box>

            <Box>
              <Typography
                variant="h5"
                fontWeight={600}
                gutterBottom
                color="rgba(0, 59, 73, 1)"
              >
                Shipping Joint Ventures
              </Typography>

              <Typography variant="body1" color="text.secondary">
                We create and manage collaborative investment platforms to scale
                impact and reduce risk
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              sx={{
                width: { xs: "100%", sm: "40%", md: "30%" },
                mt: 2,
                background: "rgba(0, 59, 73, 1)",
              }}
            >
              Learn More
            </Button>
          </CardContent>
        </Card>

        <Card
          sx={{
            width: { xs: "100%", md: "48%" },
            borderRadius: "16px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
            backgroundColor: "white",
            height: "300px",
            padding: "20px",
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              gap: 2,
              // padding: "20px",
            }}
          >
            <Box>
              <Image
                src="/assets/Management.png"
                alt="Ship Supply"
                width={60}
                height={60}
                style={{ objectFit: "contain" }}
              />
            </Box>

            <Box>
              <Typography
                variant="h5"
                fontWeight={600}
                gutterBottom
                color="rgba(0, 59, 73, 1)"
              >
                Commercial & Ship Management
              </Typography>

              <Typography variant="body1" color="text.secondary">
                Our core strength lies in securing long-term charters and
                delivering operational excellenc
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              sx={{
                width: { xs: "100%", sm: "40%", md: "30%" },
                mt: 2,
                background: "rgba(0, 59, 73, 1)",
              }}
            >
              Learn More
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
