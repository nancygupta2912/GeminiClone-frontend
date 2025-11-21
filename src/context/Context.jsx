import { createContext, useEffect } from "react";
import { runChat } from "../congif/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

  useEffect(() => {
    async function fetchData() {
      const res = await runChat("what is react");
      console.log("Gemini Response:", res);
    }
    fetchData();
  }, []);

  return (
    <Context.Provider value={{}}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
