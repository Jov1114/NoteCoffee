"use client";

import { motion } from "framer-motion";
import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/solid";

export default function WhatsAppButton() {
  const phoneNumber = "6287838003185"; // Updated number
  const message = "Halo NoteCoffee, saya ingin bertanya...";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
    >
      <ChatBubbleLeftRightIcon className="w-8 h-8" />
    </motion.a>
  );
}
