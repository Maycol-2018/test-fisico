"use client";
import React from "react";
import { createTheme, ThemeProvider } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1B4B38",
    },
  },
  components: {
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: "30px",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: "1rem" },
      },
    },
    MuiTextField: {
      variants: [
        {
          props: { variant: "outlined" },
          style: {
            "& .MuiOutlinedInput-root": {
              borderRadius: "1rem",
            },
          },
        },
        {
          props: { size: "small" },
          style: {
            "& .MuiFormLabel-root": {
              lineHeight: "1.7rem",
            },
            "& .MuiOutlinedInput-root": {
              "& .MuiInputBase-input": {
                padding: "0.7rem 0.9rem",
              },
            },
          },
        },
      ],
    }, // Add this line
    MuiFormControl: {
      variants: [
        {
          props: { variant: "outlined" },
          style: {
            "& .MuiOutlinedInput-root": {
              borderRadius: "1rem",
              fontSize: "1rem",
            },
          },
        },
        {
          props: { size: "small" },
          style: {
            "& .MuiFormLabel-root": {
              lineHeight: "1.7rem",
            },
            "& .MuiOutlinedInput-root": {
              "& .MuiInputBase-input": {
                padding: "0.7rem 0.9rem",
              },
            },
          },
        },
      ],
    },
  },
});

const MuiProvider = ({ children }: { children: React.ReactNode }) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default MuiProvider;
