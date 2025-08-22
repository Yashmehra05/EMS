import React from "react";
import { motion } from "framer-motion";

export default function SplashScreen(){
  return (
    <div className="splash-wrap">
      <div className="splash-center">
        <motion.div
          initial={{ opacity:0, scale:0.95 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ duration:0.7 }}
          className="splash-orbit"
        >
          <span className="orbit-ring ring-1"></span>
          <span className="orbit-ring ring-2"></span>
          <span className="orbit-ring ring-3"></span>
          <div className="center-badge">EMS</div>
        </motion.div>

        <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:0.2, duration:0.6}} style={{textAlign:"center"}}>
          <div style={{fontSize:22, fontWeight:800}}>Employee Management System</div>
          <div style={{color:"rgba(230,238,252,0.9)", marginTop:6}}>A modern, intelligent HR dashboard</div>
        </motion.div>
      </div>
    </div>
  );
}
