
export type Note = {
    id : string
    title : string
    content : string
    summary : string
    createdAt : Date
    updatedAt : Date
}

export type CreateNoteDTO = {
    title : string
    content : string
}

export type UpdateNoteDTO = {
    title?: string ;
    content?: string;
}

export type CreateTranslateDTO = {
    noteId?: string;
    text?: string;
}

export type CreateTranslateResponseDTO = {
    result: string;
}

export type CreateSummarizeDTO = {
    noteId?: string;
    text?: string;
}

export type CreateSummarizeResponseDTO = {
    result : string;
}

export type RewriteMode = 'comedy' | 'formal' | 'casual'

export type CreateReWriteDTO = {
    noteId?: string;
    text?: string;
    mode: RewriteMode
}

export type CreateRewriteResponseDTO = {
    result : string;
}

export type AutoSaveStatus = "initial" | "saving" | "saved" | "unsaved";