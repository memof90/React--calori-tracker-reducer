import { useContext } from "react"
import { ActivityContext } from "../context/ActivityContext"

export const UseActivity = () => {
    const context = useContext(ActivityContext);
    if(!context) {
        throw new Error("The hook useActivity must be use at ActivityProvider");
    }
    return context
}