import { Trash2Icon } from "lucide-react";
import { FormattedMessage, useIntl } from "react-intl";

import {
AlertDialog,
AlertDialogAction,
AlertDialogCancel,
AlertDialogContent,
AlertDialogDescription,
AlertDialogFooter,
AlertDialogHeader,
AlertDialogMedia,
AlertDialogTitle,
AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "../ui/button";
// import { Button } from "@/components/ui/button";

    type DeleteDialogProps = {
        handleDelete: () => void;
        title: string;
        description: string;
        ButtonText?: string;
    };

export function DeleteDialog({ handleDelete, title, description, ButtonText }: DeleteDialogProps) {
const intl = useIntl();
const resolvedButtonText = ButtonText ?? intl.formatMessage({ id: "deleteDialog.deleteButton", defaultMessage: "Delete" });
return (
    <AlertDialog>
    <AlertDialogTrigger asChild>
        <Button variant="destructive" className="cursor-pointer" >
            <Trash2Icon className="size-4" /> {resolvedButtonText}
        </Button>
    </AlertDialogTrigger>
    <AlertDialogContent size="sm">
        <AlertDialogHeader>
        <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
        </AlertDialogMedia>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>
            {description}
        </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
        <AlertDialogCancel variant="outline">
            <FormattedMessage id="deleteDialog.cancel" defaultMessage="Cancel" />
        </AlertDialogCancel>
        <AlertDialogAction variant="destructive" onClick={handleDelete}>
            <FormattedMessage id="deleteDialog.confirm" defaultMessage="Confirm" />
        </AlertDialogAction>
        </AlertDialogFooter>
    </AlertDialogContent>
    </AlertDialog>
);
}
