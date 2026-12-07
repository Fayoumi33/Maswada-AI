import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Note } from "@/types";
import { Plus, Search } from "lucide-react";
import { useEffect, useState } from "react";
import useNotesApi from "@/hooks/useNotesApi";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function HomePage() {
  const { getAllNotes , createNote } = useNotesApi();
  const [notes, setNotes] = useState<Note[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedNotes = await getAllNotes();
        setNotes(fetchedNotes);
      } catch (error) {
        console.error(error);
        toast.error(error instanceof Error ? error.message : "Failed to load notes");
      }
    };
    fetchData();
  }, [getAllNotes]);

  async function handleCreateNote() {
    try {
      const note = await createNote({
        title: "New Note",
        content: "",
      });
      navigate(`/notes/${note.id}`);
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : "Failed to create note");
    }
  }

async function handleNoteClick(noteId: string) {
    navigate(`/notes/${noteId}`);
  }

  return (
    <div className="space-y-12">
      {/* Hero card */}
      <GlassCard className=" flex flex-col px-4 py-6 gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold"> My Notes</h1>
          {/* Create note button */}
          <Button onClick={() => handleCreateNote()}> <Plus /> Create Note </Button>
        </div>
        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-2 top-2.5 muted-foreground h-4 w-4" />
          <Input placeholder="Search notes" className="pl-8"></Input>
        </div>
        {/* notes box */}
        <div className="grid grid-cols-1 gap-4">
          {notes.map((note) => (
            <GlassCard onClick={() => handleNoteClick(note.id)} key={note.id} className="p-4 cursor-pointer hover:scale-105 transition-transform">
              <h2 className="text-lg font-semibold">{note.title}</h2>
            </GlassCard>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
