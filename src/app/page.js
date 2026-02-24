"use client";

import { Card, CardContent, Typography, Container, Grid } from "@mui/material";
import { useRouter } from "next/navigation";
import vehicles from "./data/vehicles";

export default function Home() {
  const router = useRouter();

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        Vehicle List
      </Typography>

      <Grid container spacing={3}>
        {vehicles.map((vehicle) => (
          <Grid item xs={12} sm={6} md={4} key={vehicle.id}>
            <Card
              sx={{ cursor: "pointer" }}
              onClick={() => router.push(`/vehicle/${vehicle.id}`)}
            >
              <CardContent>
                <Typography variant="h6">{vehicle.name}</Typography>
                <Typography>Vehicle Number: {vehicle.number}</Typography>
                <Typography>Price: {vehicle.price}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}