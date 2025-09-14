import { Button, ButtonProps } from "@mui/material";
import React from "react";

type CommonButtonProps = {
  children: React.ReactNode;
  color?: "primary" | "secondary";
  disabled?: boolean;
  variant?: ButtonProps["variant"] | "nav";
  size?: ButtonProps["size"];
};

const CommonButton = ({ children, color, disabled, variant, size }: CommonButtonProps) => {
  let muiVariant: ButtonProps["variant"];
  if (variant != "nav") muiVariant = variant;
  let sx;

  if (variant === "text") {
    muiVariant = "text";
    sx = {
      color: "text.primary",
      "&:hover": {
        color: "primary.main",
        backgroundColor: "transparent",
      },
    };
  }

  if (variant === "nav") {
    muiVariant = "text";
    sx = {
      color: { xs: "neutral.dark", md: "text.primary" },
      fontWeight: { xs: 300, md: 600 },
      "&:hover": {
        color: "neutral",
        // backgroundColor: "transparent",
      },
    };
    size = "large";
  }

  return (
    <Button disabled={disabled} color={color} size={size} variant={muiVariant} sx={sx}>
      {children}
    </Button>
  );
};

export default CommonButton;
