import { createContext } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
    const calculateAge = dob => {
        if (!dob) return 0;
        const d = new Date(dob), t = new Date();
        let a = t.getFullYear() - d.getFullYear();
        return t < new Date(t.getFullYear(), d.getMonth(), d.getDate()) ? a - 1 : a;
    };

    const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split("_");
        return `${dateArray[0]} ${months[Number(dateArray[1])]} ${dateArray[2]}`;
    };

    const value = {
        calculateAge,
        slotDateFormat
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};

export default AppContextProvider;
