import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { fetchAllFilteredProducts } from "../../store/shop-slice";

const SearchBar = ({ onOpen, onClose, active }) => {
  const [term, setTerm] = useState("");
  const inputRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (active && inputRef.current) {
      inputRef.current.focus();
    }
  }, [active]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!term.trim()) return;

    navigate(`/shop?keyword=${term.trim()}`);
    if (onClose) onClose();
  };


  // 🔍 ICON MODE
  if (!active && onOpen) {
    return (
      <button
        onClick={onOpen}
        className="group p-2 hover:bg-secondary/20 rounded-full transition-all duration-300"
      >
        <Search className="w-5 h-5 text-foreground/80 group-hover:text-primary transition-colors" />
      </button>
    );
  }

  // 🔥 FULL NAVBAR SEARCH MODE
  return (
    <form
      onSubmit={handleSubmit}
      className="
        relative
        flex items-center
        w-full max-w-3xl mx-auto
        border-b-2 border-primary/20
        pb-2
        transition-all duration-300
        focus-within:border-primary
      "
    >
      <Search className="w-6 h-6 text-muted-foreground mr-4" />

      <input
        ref={inputRef}
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="What are you looking for?"
        className="
          flex-1 
          bg-transparent 
          outline-none 
          text-lg md:text-xl font-serif text-foreground 
          placeholder:text-muted-foreground/60
          placeholder:font-sans placeholder:text-base
        "
      />

      <button
        type="button"
        onClick={onClose}
        className="
            ml-4
            flex items-center gap-1
            text-xs font-medium uppercase tracking-widest text-muted-foreground
            hover:text-foreground
            transition-colors
        "
      >
        <span>Close</span>
        <X className="w-4 h-4" />
      </button>
    </form>
  );
};

export default SearchBar;
