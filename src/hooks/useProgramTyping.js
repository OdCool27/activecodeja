import { useEffect, useState } from "react";

const useProgramTyping = (lines, typingSpeed = 25, linePause = 600, endPause = 2000) => {
    const [displayedLines, setDisplayedLines] = useState(
        Array(lines.length).fill("")
    );

    const [lineIndex, setLineIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isResetting, setIsResetting] = useState(false);

    useEffect(() => {
        let timeout;

        const currentLine = lines[lineIndex];

        // RESET state (clear everything and restart)
        if (isResetting) {
            timeout = setTimeout(() => {
                setDisplayedLines(Array(lines.length).fill(""));
                setLineIndex(0);
                setCharIndex(0);
                setIsResetting(false);
            }, endPause);

            return () => clearTimeout(timeout);
        }

        // Pause between lines
        if (isPaused) {
            timeout = setTimeout(() => {
                setIsPaused(false);
                setLineIndex((prev) => prev + 1);
                setCharIndex(0);
            }, linePause);

            return () => clearTimeout(timeout);
        }

        // Typing current line
        if (lineIndex < lines.length) {
            if (charIndex <= currentLine.length) {
                timeout = setTimeout(() => {
                    setDisplayedLines((prev) => {
                        const updated = [...prev];
                        updated[lineIndex] = currentLine.slice(0, charIndex);
                        return updated;
                    });

                    setCharIndex((prev) => prev + 1);
                }, typingSpeed);
            }

            // Line completed → pause before next line
            else {
                if (lineIndex === lines.length - 1) {
                    // last line finished → reset cycle
                    setIsResetting(true);
                } else {
                    setIsPaused(true);
                }
            }
        }

        return () => clearTimeout(timeout);
    }, [
        charIndex,
        lineIndex,
        isPaused,
        isResetting,
        lines,
        typingSpeed,
        linePause,
        endPause
    ]);

    return { displayedLines, lineIndex };
};

export default useProgramTyping;