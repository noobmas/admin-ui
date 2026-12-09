import { createContext, useState } from "react";
import PropTypes from "prop-types";

export const CounterContext = createContext(null);

export function CounterContextProvider({ children }) {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      {children}
    </CounterContext.Provider>
  );
}

CounterContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
