import { createContext } from 'react';

// Lets any option card pre-select itself in the enquiry form and scroll there
export const ChooseOptionContext = createContext<(optionId: string) => void>(() => {});
