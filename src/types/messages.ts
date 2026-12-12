export type Message = {
  role: "user" | "bot";
  text: string;
};

export interface SearchResult {
  note_id: string
  project_id?: string
  title: string
  score: number
}
