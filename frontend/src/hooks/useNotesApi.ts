import type { CreateNoteDTO, Note } from "@/types";
import { useAuth } from "@clerk/react";
import { useCallback } from "react";
import type { UpdateNoteDTO } from "@/types";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

async function getErrorMessage(res: Response, fallback: string): Promise<string> {
    try {
        const body = await res.json();
        return body?.message || body?.error || `${fallback} (${res.status})`;
    } catch {
        return `${fallback} (${res.status})`;
    }
}

export default function useNotesApi() {
    const { getToken } = useAuth();

    const getAllNotes = useCallback(async () => {
        const token = await getToken();
        if (!token) {
            console.error("No token provided");
            return [];
        }
        const res = await fetch(API_BASE_URL + "/api/notes", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (!res.ok) {
            throw new Error(await getErrorMessage(res, "Failed to load notes"));
        }
        const data: { notes: Note[] } = await res.json();
        return data.notes;
    }, [getToken]);
    const createNote = useCallback(async (note: CreateNoteDTO) => {
        const token = await getToken();
        if (!token) {
            throw new Error("You must be signed in to create a note");
        }
        const res = await fetch(API_BASE_URL + "/api/notes", {
            method: "POST",
            headers: {
                "authorization": `Bearer ${token}`,
                "content-type": "application/json",
            },
            body: JSON.stringify(note),
        });
        if (!res.ok) {
            throw new Error(await getErrorMessage(res, "Failed to create note"));
        }
        const data: { note: Note } = await res.json();
        return data.note;
    }, [getToken]);

        const getNoteByID = useCallback(async (id: string) => {
            const token = await getToken();
            if (!token) {
                console.error("No token provided");
                return null;
            }
            const res = await fetch(API_BASE_URL + `/api/notes/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data: { note: Note } = await res.json();
            return data.note;
        }, [getToken]);

        const updateNote = async (id: string, note: UpdateNoteDTO) => {
            const token = await getToken();
            if (!token) {
                console.error("No token provided");
                return null;
            }
            const res = await fetch(API_BASE_URL + `/api/notes/${id}`, {
                method: "PATCH",
                headers: {
                    "authorization": `Bearer ${token}`,
                    "content-type": "application/json",
                },
                body: JSON.stringify(note),
            });
            const data: { note: Note } = await res.json();
            return data.note;
        }

        const deleteNote = async (id: string) => {
            const token = await getToken();
            if (!token) {
                console.error("No token provided");
                return null;
            }
            const res = await fetch(API_BASE_URL + `/api/notes/${id}`, {
                method: "DELETE",
                headers: {
                    "authorization": `Bearer ${token}`,
                },
            });
            return res.ok;
        };
    return { getAllNotes, createNote, getNoteByID, updateNote, deleteNote };
}
