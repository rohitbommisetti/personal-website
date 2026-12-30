import { createContext, useContext } from 'react';

// go(href), switchTo(mode), pull(event, concept) and the like. Provided by TacitApp.
export const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);
