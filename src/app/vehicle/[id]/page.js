"use client";

import { useParams, useRouter } from "next/navigation";
import { Container, Typography, Button } from "@mui/material";
import vehicles from "../../data/vehicles";

export default function VehicleDetails() {
  const { id } = useParams();
  const router = useRouter();

  const vehicle = vehicles.find((v) => v.id === parseInt(id));

  if (!vehicle) {
    return <Typography>Vehicle Not Found</Typography>;
  }

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">{vehicle.name}</Typography>
      <Typography>Vehicle Number: {vehicle.number}</Typography>
      <Typography>Price: {vehicle.price}</Typography>

      <Button
        variant="contained"
        sx={{ mt: 3 }}
        onClick={() => router.push("/")}
      >
        Back
      </Button>
    </Container>
  );
}