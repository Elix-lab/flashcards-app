import { useContext } from "react";
import { TopicContext } from "@/context/topic.context";

export const useTopic = () => {
    const context = useContext(TopicContext)

    if(!context) {
        throw new Error(`Debes usar este hook dentro del TopicProvider`)
    }

    return context;
} 