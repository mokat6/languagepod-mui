import CountUp from "@/componnents/UI/CountUp";
import { RESULTS_CARDS, RESULTS_STATS } from "@/data/homepage";
import { Avatar, Box, Card, CardContent, CardHeader, List, ListItem, Paper, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";

function Cards({ monthIndex }: { monthIndex: number }) {
  return (
    <Box sx={{ display: "flex", gap: 3 }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
        {RESULTS_CARDS.map((card, idx) => (
          <Card
            variant="elevation"
            elevation={8}
            key={idx}
            sx={{ flex: 1, minWidth: { xs: "100%", md: "45%" }, borderRadius: { xs: 2, md: 7 } }}
          >
            <CardHeader
              avatar={<Avatar alt={`${card.title} logo`} src={card.logo} />}
              title={card.title}
              slotProps={{
                root: { sx: { pb: 0 } }, // remove bottom padding
                title: { variant: "h5", fontWeight: 700 },
              }}
            />
            <CardContent>
              <List sx={{ listStyleType: "disc", pl: 4 }}>
                {card.bulletPoints[monthIndex].map((bullet, idx) => (
                  <ListItem key={idx} sx={{ display: "list-item", pl: 0 }}>
                    {bullet}
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Paper
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-around",
          py: 3,
          borderRadius: 7,
        }}
      >
        {RESULTS_STATS.map((stat, idx) => (
          <Box key={stat.id} sx={{ display: "flex", gap: 2, alignItems: "center", px: 4 }}>
            <Image
              alt={`${stat.label} logo`}
              src={stat.image}
              style={{ width: 60, height: "auto" }}
              width={120}
              height={120}
            />
            <Box>
              <Typography sx={{ typography: "h4", fontWeight: 700, minWidth: "5ch" }}>
                <CountUp duration={2000} target={stat.values[monthIndex]} />
              </Typography>
              <Typography sx={{ typography: "body2" }}>{stat.label}</Typography>
            </Box>
          </Box>
        ))}
      </Paper>
    </Box>
  );
}

export default Cards;
