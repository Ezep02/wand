import { useState, useRef, useEffect } from "react";

interface Props {
  title: string;
}

const TitleBar = ({ title: initialTitle }: Props) => {
  const [currentTitle, setCurrentTitle] = useState(initialTitle);
  const [isEditing, setIsEditing] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Sincronizar cuando cambia el título recibido del hook
  useEffect(() => {
    if (!isEditing) {
      setCurrentTitle(initialTitle);
    }
  }, [initialTitle, isEditing]);

  const handleEdit = () => {
    setIsEditing(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleSave = () => {
    setCurrentTitle((prev) => prev.trim() || "Sin título");
    setIsEditing(false);
  };

  return (
    <div className="py-5">
      <header>
        {isEditing ? (
          <input
            ref={inputRef}
            value={currentTitle}
            onChange={(e) => setCurrentTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();

              if (e.key === "Escape") {
                setCurrentTitle(initialTitle);
                setIsEditing(false);
              }
            }}
            className="text-zinc-900 font-medium bg-transparent outline-none border-b border-zinc-300 focus:border-zinc-900"
          />
        ) : (
          <h1
            onClick={handleEdit}
            className="text-zinc-900 font-medium cursor-text text-2xl"
            title="Clic para editar"
          >
            {currentTitle || "Sin título"}
          </h1>
        )}
      </header>
    </div>
  );
};

export default TitleBar;
