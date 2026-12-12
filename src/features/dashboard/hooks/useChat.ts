import { SearchResult } from "@/types/messages"
import { invoke } from "@tauri-apps/api/core"


const useChat = () => {

  const onSendMsg = async (msg: string) => {
    try {
      const res = await invoke<SearchResult[]>("search_notes", { query: msg });

      console.info(res)
      if (res.length === 0) {
        return "No encontré notas relacionadas con eso.";
      }

      const lista = res.map((r) => `• ${r.title}`).join("\n");
      return `Encontré estas notas:\n${lista}`;
    } catch (error) {
      console.error(error);
      return "Hubo un error al buscar. Probá de nuevo.";
    }
  };

  return {
    onSendMsg
  }
}

export default useChat
