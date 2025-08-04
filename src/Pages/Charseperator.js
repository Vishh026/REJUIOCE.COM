exportconst splitTextToSpans = (text, className = "") => {
    return text.split("").map((char, index) => (
      <span key={index} className="inline-block overflow-hidden">
        <span
          className={`inline-block translate-y-[-100%] opacity-0 ${className}`}
        >
          {char}
        </span>
      </span>
    ));
  };