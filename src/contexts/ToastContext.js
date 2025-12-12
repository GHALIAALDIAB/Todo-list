import { createContext, useState } from "react";
import Mysnackbar from "../components/Mysnackbar";
export const ToastContext = createContext({});

export const ToastProvider = ({ children }) => {
    const [open, setOpen] = useState(false);
    const [message, setmessage] = useState("true");

    function ShowHideToast(message) {
        setmessage(message)
        setOpen(true)
        setTimeout(() => {
            setOpen(false)
        }, 2000)
    }
    return (
        <ToastContext.Provider value={{ ShowHideToast }}>
            <Mysnackbar open={open} message={message} />
            {children}
        </ToastContext.Provider>
    )
};
