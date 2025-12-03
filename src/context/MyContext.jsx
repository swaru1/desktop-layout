import { createContext, useState } from "react";

export const MyContext = createContext();

const MyContextProvider = ({children}) => {

    const [bin, setBin] = useState(false)
    const [explorer, setExplorer] = useState(false)
    const [chrome, setChrome] = useState(false)

  return (
    <MyContext.Provider value={{bin, setBin, explorer, setExplorer, chrome, setChrome}}>
        {children}
    </MyContext.Provider>
  )
}

export default MyContextProvider;
