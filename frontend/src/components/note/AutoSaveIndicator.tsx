
import type { AutoSaveStatus } from "@/types";
import { CircleAlertIcon, CircleCheck, Loader2Icon } from "lucide-react";

type props = {
    autoSaveStatus: AutoSaveStatus;
};

function AutoSaveIndicator({ autoSaveStatus }: props) {
    switch (autoSaveStatus) {
        case "saving":
            return(
                <div className="flex items-center gap-2">
                    <Loader2Icon className="size-4 text-zinc-500 animate-spin"/>
                    <span className="text-muted-foreground">Saving...</span>
                </div>
            )
        case "saved":
            return ( 
                <div className="flex items-center gap-2">
                    <CircleCheck className="size-4 text-green-500"/>
                    <span className="text-green-500">Saved successfully</span>
                </div>
        );
        case "unsaved":
            return (
                <div className="flex items-center gap-2">
                    <CircleAlertIcon className="size-5 text-red-500" />
                    <span className="text-red-500">Unsaved changes</span>
                </div>
            );
            case "initial":
            default:
                return null
    }
}

export default AutoSaveIndicator;