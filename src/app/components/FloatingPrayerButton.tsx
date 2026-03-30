import { Flame } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";

export function FloatingPrayerButton() {
  return (
    <Link to="/panalangin">
      <motion.div
        className="fixed bottom-8 right-8 z-40 flex items-center justify-center w-16 h-16 rounded-2xl shadow-xl cursor-pointer group"
        style={{ backgroundColor: "#C9A84C" }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 20, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.4,
          delay: 0.5,
          type: "spring",
          stiffness: 200,
        }}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[#C9A84C] blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />

        {/* Pulse animation ring */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2"
          style={{ borderColor: "#C9A84C" }}
          animate={{
            scale: [1, 1.3, 1.3],
            opacity: [0.5, 0, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />

        <Flame className="w-7 h-7 text-white relative z-10 group-hover:scale-110 transition-transform" />
      </motion.div>
    </Link>
  );
}
