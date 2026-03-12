import { Digimon } from "@/interfaces/interfaces";

//async fetch data from api
export const fetchDigimon = async (digimon: string) => {
    const res = await fetch("https://digimon-api.vercel.app/api/digimon/name/" + digimon);
    const data: Digimon[] = await res.json();

    return data[0];
}