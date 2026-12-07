import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Languages, FileTextSparkles } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Textarea } from "@/components/ui/textarea";
import useNotesApi from "@/hooks/useNotesApi";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Note } from "@/types";
import { toast } from "sonner";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import AutoSaveIndicator from "@/components/note/AutoSaveIndicator";
import useAutoSave from "@/hooks/useAutoSave";
import useAiFeaturesAPI from "@/hooks/useAiFeaturesAPI";
import { detectTextDirection } from "@/lib/utils";


export default function NoteDetailPage() {
    const navigate = useNavigate();
    const { getNoteByID , updateNote , deleteNote } = useNotesApi();
    const {translate , summarize} = useAiFeaturesAPI();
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
            navigate("/");
        }
        toast.success("Note deleted successfully!");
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
            toast.success("Note translated successfully!");
            return
        }
        toast.error("Failed to translate note. Please try again.");
    }

    const handleSummarize= async () => {
        if (!note) return
        const result = await summarize({noteId : note.id})
        if(result) {
            setNote(prev => prev ? {...prev , content: result} : null)
            setuserEdited(true)
            setAutoSaveStatus("unsaved")
            toast.success("Note summarized successfully")
            return
        }
        toast.error("Failed to summarize note. Please try again.");
    }

    if (isLoading && !note) {
        return <div>Loading....</div>;
    }


    return (
        <GlassCard className="p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                <Button className="cursor-pointer " onClick={handleBack}>
                    <ArrowLeft /> Back
                </Button>
                <AutoSaveIndicator autoSaveStatus={autoSaveStatus} />
                </div>
                <DeleteDialog handleDelete={handleDelete} 
                title="Delete Note" 
                description="This will permanently delete the note." />
            </div>
            <div className=" flex items-center gap-4 ">
                <Button onClick={handleTranslate}> <Languages /> Translate </Button>
                <Button onClick={handleSummarize}> <FileTextSparkles /> Summarize</Button>
            </div>
            <div className="flex flex-col gap-4">
                <Input value={note?.title || ""} className="bg-transparent dark:bg-transparent border-none focus-visible:ring-0" placeholder="Note title..." 
                onChange={handleTitleChange}/>
                <Textarea dir= {textDirection} value={note?.content || ""} rows={20} className="bg-transparent dark:bg-transparent border-none focus-visible:ring-0 min-h-[400px]" placeholder="Enter note details..." 
                onChange={handleContentChange}/>
            </div>
        </GlassCard>
    );
}