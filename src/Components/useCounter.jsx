import React, { useState } from "react";

const useCounter = () => {
  const [countHook, setCountHook] = useState(0);
  return {
    countHook,
    incrementHook: () => setCountHook(countHook + 1),
    decrementHook: () => setCountHook(countHook - 1),
  };
};

export default useCounter;
