import { createContext } from "react";

export const StoreContext = createContext();

export const StoreProvider = ({children})=>{
    const value = {
        text: "hello"
    }
    return (
        <StoreContext.Provider value={value}>
            {children}
        </StoreContext.Provider>
    )
}