import { useState } from "react";

export interface Digimon {
    name: string;
    img: string;
    level: string;
}

//this will be our Interface for our rapper provider
export interface DigimonContextType {
    digimon: Digimon | null;
    setDigimon: (digimon: Digimon | null) => void;
}
