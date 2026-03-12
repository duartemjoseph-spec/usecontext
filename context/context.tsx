'use client'
import { Digimon, DigimonContextType } from "@/interfaces/interfaces";
// DigimonContextType is the structure of the Context Values

import { useState, useContext, createContext, ReactNode } from "react";
//CreateContext = creates a global data store
//useContext = allows components to access that store
//ReactNode = represents child components being passed into the provider


const DigimonContext = createContext<DigimonContextType | undefined>(undefined);

//this component wraps part of the app that needs access to oue digimon context
export function DigimonProvider({ children }: {children: ReactNode}){

    const [digimon, setDigimon] = useState<Digimon | null>(null);

    return (
        //the provider makes the digimon state and setDigimon function available to any child component that calls useContext(DigimonContext)   
        <DigimonContext.Provider value={{digimon, setDigimon}}>
            {children}
        </DigimonContext.Provider>
    )
}

//custom hook makes it easier to call our context
//components can simply call useDigimon to access the useStates
export function useDigimon() {
    const context = useContext(DigimonContext);

    if (context === undefined) {
        throw new Error("OOPS!");
    }return context;
    }
    
