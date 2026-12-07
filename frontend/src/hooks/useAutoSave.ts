
import type { AutoSaveStatus, Note } from "@/types";
import { useEffect, useState } from "react";

type props = {
    note: Note | null;
    userEdited: boolean;
    handleSave: () => void;
};

function useAutoSave({ note, userEdited, handleSave }: props) {
    const [autoSaveStatus, setAutoSaveStatus] = useState<AutoSaveStatus>("initial");
    useEffect(() => {
            if (!note || !userEdited) return
            const timeOutId = setTimeout(() => {
                setAutoSaveStatus("saving");
                handleSave();
                setAutoSaveStatus("saved");
            }, 500);
            return () => clearTimeout(timeOutId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [note?.title, note?.content , handleSave, userEdited]);

    return { autoSaveStatus, setAutoSaveStatus };
}

export default useAutoSave;