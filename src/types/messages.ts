export type ChatReply = {
  text: string;
  role: "user" | "bot";
  results?: SearchResult[];
};

export interface SearchResult {
  note_id: string
  project_id?: string
  title: string
  score: number
}
