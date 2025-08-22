import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* typing effect */
export function IntroBadge({ onComplete }) {
  const lines = [
    "Welcome to EMS — Manage your team with clarity.",
    "Fast. Clean. Secure. Built for modern teams."
  ];
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let cancel = false;
    (async () => {
      for (let t = 0; t < lines.length; t++) {
        const text = lines[t];
        for (let i = 0; i <= text.length; i++) {
          if (cancel) return;
          setDisplay(text.slice(0, i));
          await new Promise(r => setTimeout(r, 22));
        }
        await new Promise(r => setTimeout(r, 650));
      }
      await new Promise(r => setTimeout(r, 700));
      if (!cancel) onComplete && onComplete();
    })();
    return () => cancel = true;
  }, [onComplete]);

  // Styles for the main container. This is the most robust way to center content.
  const containerStyle = {
    width: "100vw", // Use viewport width to guarantee full screen coverage
    height: "100vh", // Use viewport height for the same reason
    display: "flex",
    flexDirection: "column", // Stacks children vertically
    alignItems: "center", // Centers horizontally in a flex container
    justifyContent: "center", // Centers vertically in a flex container
  };
  
  const contentWrapperStyle = {
    textAlign: "center" // Ensures text inside this div is centered
  };

  const logoStyle = {
    fontSize: 28, 
    fontWeight: 800, 
    color: "white", 
    marginBottom: 8
  };
  
  const typingStyle = {
    color: "rgba(230, 238, 252, 0.9)"
  };

  const cursorStyle = {
    color: "#cbd5e1"
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      style={containerStyle}
    >
      <div style={contentWrapperStyle}>
        <div style={logoStyle}>EMS</div>
        <div className="typing" style={typingStyle}>
          {display}
          <span style={cursorStyle}>|</span>
        </div>
      </div>
    </motion.div>
  );
}