"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

type ErrorAlertContextType = {
  setError: (msg: string | null) => void;
};

const ErrorAlertContext = createContext<ErrorAlertContextType | undefined>(
  undefined
);

export function useErrorAlert() {
  const ctx = useContext(ErrorAlertContext);
  if (!ctx)
    throw new Error("useErrorAlert must be used within an ErrorAlertProvider");
  return ctx;
}

export function ErrorAlertProvider({ children }: { children: ReactNode }) {
  const [error, setError] = useState<string | null>(null);

  return (
    <ErrorAlertContext.Provider value={{ setError }}>
      {children}
      {error && (
        <Alert
          severity="error"
          sx={{
            position: "fixed",
            top: 72,
            left: 8,
            right: 8,
            zIndex: 2000,
            maxWidth: 600,
            marginLeft: "auto",
            marginRight: "auto",
          }}
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => setError(null)}
              data-testid="close-error"
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
        >
          {error}
        </Alert>
      )}
    </ErrorAlertContext.Provider>
  );
}
