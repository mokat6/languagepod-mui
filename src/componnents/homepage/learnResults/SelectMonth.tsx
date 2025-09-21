import { MONTHS } from "@/data/homepage";
import { MenuItem, Select } from "@mui/material";
import React from "react";

type SelectMonth = {
  setMonths: React.Dispatch<React.SetStateAction<number>>;
  months: number;
};

function SelectMonth({ setMonths, months }: SelectMonth) {
  return (
    <Select
      value={months}
      onChange={(e) => setMonths(e.target.value as number)}
      variant="outlined" // keeps it inline and minimal
      sx={{
        mx: 1,
        minWidth: 60,
        paddingTop: 0,
      }}
      inputProps={{
        sx: {
          paddingTop: "12px",
          paddingBottom: "12px",
        },
      }}
    >
      {MONTHS.map((n) => (
        // eslint-disable-next-line react/jsx-no-undef
        <MenuItem key={n} value={n}>
          {n}
        </MenuItem>
      ))}
    </Select>
  );
}

export default SelectMonth;
