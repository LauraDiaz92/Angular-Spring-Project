import { Loan } from "./loan";
import { Game } from "../../game/model/game";
import { Client } from "../../client/model/client";
import { CLIENT_DATA } from "../../client/model/mock-clients";
import { GAME_DATA } from "../../game/model/mock-games";


export const LOAN_DATA: Loan[] = [
    { id: 1, game: GAME_DATA[2], client: CLIENT_DATA[3], 
      loanDate: new Date("2025-01-05"), returnDate: new Date("2025-06-08") },
      { id: 2, game: GAME_DATA[0], client: CLIENT_DATA[2], 
      loanDate: new Date("2025-10-11"), returnDate: new Date("2025-10-23") },
      { id: 3, game: GAME_DATA[4], client: CLIENT_DATA[1], 
      loanDate: new Date("2025-05-09"), returnDate: new Date("2025-04-28") },
      { id: 4, game: GAME_DATA[3], client: CLIENT_DATA[0], 
      loanDate: new Date("2025-06-21"), returnDate: new Date("2025-06-14") }
     
]