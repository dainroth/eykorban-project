"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderEdit, X, XIcon, PlusIcon } from "lucide-react";
import type { Entry } from "./types";

interface EntryListProps {
  entries: Entry[];
  placeholder: string;
  maxEntries?: number;
  /** Locks the list, e.g. while spinning so the result can't go stale */
  disabled?: boolean;
  onAdd: (name: string) => boolean;
  onRemove: (index: number) => void;
  onAddSubItem: (index: number, value: string) => boolean;
  onRemoveSubItem: (index: number, subIndex: number) => void;
}

export default function EntryList({
  entries,
  placeholder,
  maxEntries,
  disabled = false,
  onAdd,
  onRemove,
  onAddSubItem,
  onRemoveSubItem,
}: EntryListProps) {
  const [inputValue, setInputValue] = useState("");
  const [subInputValue, setSubInputValue] = useState("");
  // Tracked by name (names are unique) so it stays correct when entries above it are removed
  const [editingName, setEditingName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isFull = maxEntries !== undefined && entries.length >= maxEntries;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const val = inputValue.trim();
    if (!val) return;
    if (onAdd(val)) {
      setInputValue("");
      setError(null);
    } else if (entries.some((entry) => entry.name === val)) {
      setError(`"${val}" is already on the list`);
    } else if (isFull) {
      setError(`Max ${maxEntries} entries`);
    }
  };

  return (
    <>
      <div className="flex justify-between items-end mb-4">
        <h2 className="font-slackey text-2xl text-ink">
          Entries ({entries.length}
          {maxEntries !== undefined && `/${maxEntries}`})
        </h2>
      </div>

      <form onSubmit={handleAdd} className="flex gap-2 mb-1">
        <input
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setError(null);
          }}
          placeholder={isFull ? `Max ${maxEntries} entries` : placeholder}
          disabled={disabled || isFull}
          className="flex-1 px-4 py-2 bg-white border-4 border-ink rounded-xl font-bold outline-none shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] text-sm disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={disabled || isFull}
          className="bg-mint border-4 border-ink px-4 rounded-xl font-slackey shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] active:translate-y-0.5 active:shadow-none transition-all text-sm disabled:grayscale disabled:cursor-not-allowed"
        >
          ADD
        </button>
      </form>
      <p className="text-xs font-bold text-red-500 h-5 mb-2 px-1">{error}</p>

      {/* Scrollable Container with Fixed Height */}
      <div
        data-lenis-prevent
        className={`bg-white border-4 border-ink rounded-2xl p-2 max-h-96 overflow-y-auto shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] transition-opacity ${
          disabled ? "opacity-60 pointer-events-none" : ""
        }`}
      >
        {entries.length === 0 ? (
          <p className="text-gray-400 p-8 text-center font-bold">
            No entries yet!
          </p>
        ) : (
          entries.map((entry, i) => (
            <div
              key={entry.name}
              className="border-b-2 border-gray-100 last:border-0 p-3"
            >
              <div className="flex justify-between items-center">
                <span className="font-bold text-lg text-ink truncate max-w-45">
                  {entry.name}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      setEditingName(editingName === entry.name ? null : entry.name)
                    }
                    aria-label={`Edit choices for ${entry.name}`}
                    className="text-mint hover:scale-110 transition-transform"
                  >
                    <FolderEdit size={18} />
                  </button>
                  <button
                    onClick={() => onRemove(i)}
                    aria-label={`Remove ${entry.name}`}
                    className="text-red-500 hover:scale-110 transition-transform"
                  >
                    <XIcon size={18} />
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {editingName === entry.name && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mt-3 bg-gray-50 rounded-xl p-3 border-2 border-ink"
                  >
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (onAddSubItem(i, subInputValue)) setSubInputValue("");
                      }}
                      className="flex gap-1 mb-3"
                    >
                      <input
                        value={subInputValue}
                        onChange={(e) => setSubInputValue(e.target.value)}
                        placeholder="Specific choice..."
                        className="flex-1 text-xs p-2 font-bold border-2 border-ink rounded-lg outline-none"
                      />
                      <button
                        type="submit"
                        className="bg-sun border-2 border-ink px-2 rounded-lg"
                      >
                        <PlusIcon size={14} />
                      </button>
                    </form>
                    <div className="flex flex-wrap gap-1.5">
                      {entry.subItems.map((sub, si) => (
                        <div
                          key={si}
                          className="bg-white border-2 border-ink px-2 py-1 rounded-md text-xs font-black flex items-center gap-1.5"
                        >
                          {sub}
                          <X
                            size={12}
                            className="text-red-400 cursor-pointer"
                            onClick={() => onRemoveSubItem(i, si)}
                          />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </div>
    </>
  );
}
