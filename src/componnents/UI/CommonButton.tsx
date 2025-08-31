import { Button, ButtonProps } from "@mui/material";
import React from "react";

type CommonButtonProps = {
  children: React.ReactNode;
  color?: "primary" | "secondary";
  disabled?: boolean;
  variant?: ButtonProps["variant"];
};

const CommonButton = ({ children, color, disabled, variant }: CommonButtonProps) => {
  return (
    <Button disabled={disabled} color={color} variant={variant}>
      {children}
    </Button>
  );
};

export default CommonButton;
