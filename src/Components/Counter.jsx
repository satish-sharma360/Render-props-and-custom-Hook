import React, { useState } from "react";

const Counter = ({ render }) => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const deccrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return render({
    count,
    increment,
    deccrement,
    reset,
  });
};

export default Counter;
