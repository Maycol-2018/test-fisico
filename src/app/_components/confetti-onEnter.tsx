"use client";
import { useConfettiStore } from "@/app/hooks/use-confetti-store";
import React from "react";

const ConfettiOnEnter = () => {
  const confetti = useConfettiStore();
  React.useEffect(() => {
    confetti.onOpen();
    return () => {
      confetti.onClose();
    };
  }, []);
  return <></>;
};

export default ConfettiOnEnter;
