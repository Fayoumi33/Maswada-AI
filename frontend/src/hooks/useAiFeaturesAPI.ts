import { useAuth } from "@clerk/react";
import { API_BASE_URL } from "@/lib/utils";
import type { CreateTranslateDTO, CreateTranslateResponseDTO , CreateSummarizeDTO , CreateSummarizeResponseDTO , CreateReWriteDTO , CreateRewriteResponseDTO} from "@/types";

function useAiFeaturesAPI(){
    const { getToken } = useAuth();
    // translate function

        const translate = async (note: CreateTranslateDTO) => {
                const token = await getToken();
                if (!token) {
                    throw new Error("You must be signed in to create a note");
                }
                const res = await fetch(API_BASE_URL + "/api/ai/translate", {
                    method: "POST",
                    headers: {
                        "authorization": `Bearer ${token}`,
                        "content-type": "application/json",
                    },
                    body: JSON.stringify(note),
                });
                const data: CreateTranslateResponseDTO  = await res.json();
                return data.result;
            }

            //summarize function

        const summarize = async(note: CreateSummarizeDTO) => {
            const token = await getToken();
                if (!token) {
                    throw new Error("You must be signed in to create a note");
                }
                const res = await fetch(API_BASE_URL + "/api/ai/summarize", {
                    method: "POST",
                    headers: {
                        "authorization": `Bearer ${token}`,
                        "content-type": "application/json",
                    },
                    body: JSON.stringify(note),
                });
                const data: CreateSummarizeResponseDTO  = await res.json();
                return data.result;

            }
            
            //rewrite function 
            const rewrite  = async (note : CreateReWriteDTO) => {
                const token = await getToken()
                if(!token){
                    console.error("No token found")
                return null
            }
                const res = await fetch(API_BASE_URL + "/api/ai/rewrite", {
                    method: "POST",
                    headers: {
                        "authorization": `Bearer ${token}`,
                        "content-type": "application/json",
                    },
                    body: JSON.stringify(note),
                });
                const data : CreateRewriteResponseDTO = await res.json()
                return data.result
            }

            return {
                translate , summarize , rewrite
            }

        }


export default useAiFeaturesAPI