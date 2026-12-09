import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight, Languages, FileTextSparkles , Pencil } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Textarea } from "@/components/ui/textarea";
import useNotesApi from "@/hooks/useNotesApi";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Note, RewriteMode } from "@/types";
import { toast } from "sonner";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import AutoSaveIndicator from "@/components/note/AutoSaveIndicator";
import useAutoSave from "@/hooks/useAutoSave";
import useAiFeaturesAPI from "@/hooks/useAiFeaturesAPI";
import { detectTextDirection } from "@/lib/utils";
import {
DropdownMenu,
DropdownMenuContent,
DropdownMenuGroup,
DropdownMenuItem,
DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FormattedMessage, useIntl } from "react-intl";
import { useLanguage } from "@/hooks/useLanguage";

export default function NoteDetailPage() {
    const intl = useIntl();
    const { isRTL, locale } = useLanguage();
    const navigate = useNavigate();
    const { getNoteByID , updateNote , deleteNote } = useNotesApi();
    const {translate , summarize , rewrite} = useAiFeaturesAPI();
    const {id} = useParams()
    const [note, setNote] = useState<Note | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [userEdited , setuserEdited] = useState(false);

    const textDirection = useMemo( () => detectTextDirection(note?.content || note?.title ||  "") , [note?.content , note?.title])


    const handleSave = useCallback(async () => {
        if (!note) {
            return
        }   
        const updatedNote = await updateNote(note.id, { title: note.title, content: note.content });
        if (updatedNote) {
            setNote(updatedNote);
        }
        setuserEdited(false);
    } , [note, updateNote])


    const { autoSaveStatus, setAutoSaveStatus } = useAutoSave({ note, userEdited, handleSave });

    function handleBack(){
        navigate(-1);
    }
    useEffect(() => {
        const fetchNote = async () => {
            if(!id) return;
            const noteId = await getNoteByID(id)
            if (noteId) {
                setNote(noteId)
            }
            setIsLoading(false)
        };
        fetchNote();
    }, [getNoteByID, id]); 

    

    useEffect(() => {
        if (!note || !userEdited) return
        const timeOutId = setTimeout(() => {
            handleSave();
        }, 500);
        return () => clearTimeout(timeOutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [note?.title, note?.content , handleSave, userEdited]);

    function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
            setNote(prev => prev ? { ...prev, title: e.target.value } : null);
            setuserEdited(true);
        setAutoSaveStatus("unsaved");
        }

    function handleContentChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
            setNote(prev => prev ? { ...prev, content: e.target.value } : null);
        setuserEdited(true);
        setAutoSaveStatus("unsaved");
    }

    async function handleDelete() {
        if (!note) {
            return
        }
        const success = await deleteNote(note.id);
        if (success) {
            navigate(`/${locale}`);
        }
        toast.success(intl.formatMessage({ id: "noteDetail.deleteSuccess", defaultMessage: "Note deleted successfully!" }));
    }

    const handleTranslate = async () => {
        if (!note) {
            return;
        }
        const result = await translate({ noteId: note.id});
        if (result) {
            setNote(prev => prev ? { ...prev, content: result } : null);
            setuserEdited(true);
            setAutoSaveStatus("unsaved");
            toast.success(intl.formatMessage({ id: "noteDetail.translateSuccess", defaultMessage: "Note translated successfully!" }));
            return
        }
        toast.error(intl.formatMessage({ id: "noteDetail.translateError", defaultMessage: "Failed to translate note. Please try again." }));
    }

    const handleSummarize= async () => {
        if (!note) return
        const result = await summarize({noteId : note.id})
        if(result) {
            setNote(prev => prev ? {...prev , content: result} : null)
            setuserEdited(true)
            setAutoSaveStatus("unsaved")
            toast.success(intl.formatMessage({ id: "noteDetail.summarizeSuccess", defaultMessage: "Note summarized successfully" }));
            return
        }
        toast.error(intl.formatMessage({ id: "noteDetail.summarizeError", defaultMessage: "Failed to summarize note. Please try again." }));
    }

    const handleRewrite = async (mode: RewriteMode) => {
        if(!note) return
        const result = await rewrite({noteId : note.id , mode})
        if (result){
            setNote(prev => prev ? {...prev , content: result} : null)
            setuserEdited(true)
            setAutoSaveStatus("unsaved")
            toast.success(intl.formatMessage({ id: "noteDetail.rewriteSuccess", defaultMessage: "Note rewritten successfully" }));
            return
        }
    }

    if (isLoading && !note) {
        return <div><FormattedMessage id="noteDetail.loading" defaultMessage="Loading...." /></div>;
    }


    return (
        <GlassCard className="p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                <Button className="cursor-pointer " onClick={handleBack}>
                    {isRTL ? <ArrowRight /> : <ArrowLeft />} <FormattedMessage id="noteDetail.back" defaultMessage="Back" />
                </Button>
                <AutoSaveIndicator autoSaveStatus={autoSaveStatus} />
                </div>
                <DeleteDialog handleDelete={handleDelete}
                title={intl.formatMessage({ id: "noteDetail.deleteTitle", defaultMessage: "Delete Note" })}
                description={intl.formatMessage({ id: "noteDetail.deleteDescription", defaultMessage: "This will permanently delete the note." })} />
            </div>
            <div className=" flex items-center gap-4 ">
                <Button onClick={handleTranslate}> <Languages /> <FormattedMessage id="noteDetail.translate" defaultMessage="Translate" /> </Button>
                <Button onClick={handleSummarize}> <FileTextSparkles /> <FormattedMessage id="noteDetail.summarize" defaultMessage="Summarize" /></Button>
                <DropdownMenu>
            <DropdownMenuTrigger asChild>
        <Button> <Pencil/> <FormattedMessage id="noteDetail.changeTone" defaultMessage="Change Tone" /> </Button>
            </DropdownMenuTrigger>
            <DropdownMenuGroup>
                <DropdownMenuContent>
            <DropdownMenuItem onClick={()=> handleRewrite('comedy')}><FormattedMessage id="noteDetail.tone.comedy" defaultMessage="Comedy" /></DropdownMenuItem>
            <DropdownMenuItem onClick={()=> handleRewrite('formal')}><FormattedMessage id="noteDetail.tone.formal" defaultMessage="Formal" /></DropdownMenuItem>
            <DropdownMenuItem onClick={()=> handleRewrite('casual')}><FormattedMessage id="noteDetail.tone.casual" defaultMessage="Casual" /></DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenuGroup>
            </DropdownMenu>
        </div>

            <div className="flex flex-col gap-4">
                <Input value={note?.title || ""} className="bg-transparent dark:bg-transparent border-none focus-visible:ring-0 text-2xl font-semibold" placeholder={intl.formatMessage({ id: "noteDetail.titlePlaceholder", defaultMessage: "Note title..." })}
                onChange={handleTitleChange}/>
                <Textarea dir= {textDirection} value={note?.content || ""} rows={20} className="bg-transparent dark:bg-transparent border-none focus-visible:ring-0 min-h-[400px]" placeholder={intl.formatMessage({ id: "noteDetail.contentPlaceholder", defaultMessage: "Enter note details..." })}
                onChange={handleContentChange}/>
            </div>
        </GlassCard>
    );
}