import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Note } from "@/types";
import { Plus, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import useNotesApi from "@/hooks/useNotesApi";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { FormattedMessage, useIntl } from "react-intl";
import { useLanguage } from "@/hooks/useLanguage";

export function HomePage() {
  const intl = useIntl();
  const { locale } = useLanguage();
  const { getAllNotes , createNote } = useNotesApi();
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedNotes = await getAllNotes();
        setNotes(fetchedNotes);
      } catch (error) {
        console.error(error);
        toast.error(error instanceof Error ? error.message : intl.formatMessage({ id: "home.loadError", defaultMessage: "Failed to load notes" }));
      }
    };
    fetchData();
  }, [getAllNotes, intl]);

  async function handleCreateNote() {
    try {
      const note = await createNote({
        title: intl.formatMessage({ id: "home.newNoteTitle", defaultMessage: "New Note" }),
        content: "",
      });
      navigate(`/${locale}/notes/${note.id}`);
    } catch (error) {
      console.error(error);
      toast.error(error instanceof Error ? error.message : intl.formatMessage({ id: "home.createError", defaultMessage: "Failed to create note" }));
    }
  }

async function handleNoteClick(noteId: string) {
    navigate(`/${locale}/notes/${noteId}`);
  }

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return notes;
    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(query)
        );
  }, [notes, searchQuery]);

  return (
    <div className="space-y-12">
      {/* Hero card */}
      <GlassCard className=" flex flex-col px-4 py-6 gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold"> <FormattedMessage id="home.title" defaultMessage="My Notes" /></h1>
          {/* Create note button */}
          <Button onClick={() => handleCreateNote()}> <Plus /> <FormattedMessage id="home.createNote" defaultMessage="Create Note" /> </Button>
        </div>
        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-2 top-2.5 muted-foreground h-4 w-4" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={intl.formatMessage({ id: "home.searchPlaceholder", defaultMessage: "Search notes" })}
            className="pl-8"
          />
        </div>
        {/* notes box */}
        <div className="grid grid-cols-1 gap-4">
          {filteredNotes.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              <FormattedMessage id="home.noResults" defaultMessage="No notes found" />
            </p>
          ) : (
            filteredNotes.map((note) => (
              <GlassCard onClick={() => handleNoteClick(note.id)} key={note.id} className="p-4 cursor-pointer hover:scale-105 transition-transform">
                <h2 className="text-lg font-semibold">{note.title}</h2>
              </GlassCard>
            ))
          )}
        </div>
      </GlassCard>
    </div>
  );
}
