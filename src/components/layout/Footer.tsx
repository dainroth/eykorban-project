/* eslint-disable @next/next/no-img-element */
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showQR, setShowQR] = useState(false);

  return (
    <footer className="w-full bg-[#fcf9f3] border-t-4 border-[#2D2D2D] pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        {/*  Brand Section */}
        <div className="flex flex-col items-center md:items-start">
          <Link
            href="/"
            className="font-slackey text-4xl text-[#091f5b] mb-4 hover:scale-105 transition-transform"
          >
            Ey kor ban
          </Link>
          <p className="font-medium text-[#2D2D2D]/60 text-center md:text-left max-w-62.5">
            The most fun way to make everyday life decisions. Spin it, win it!
          </p>
        </div>

        {/*  Navigation "Stickers" */}
        <div className="flex flex-wrap justify-center gap-4">
          <FooterLink href="/work" label="Works" color="#FF6B6B" />
          <FooterLink href="/about_us" label="About Us" color="#4ECDC4" />
          <FooterLink
            href="https://docs.google.com/forms/d/e/1FAIpQLSfzFPMrzV9VuiZeo82L8Dae0u07fS30eNJ7oiPX_DIHTR0DhQ/viewform?usp=publish-editor"
            label="Feedback"
            color="#FFE66D"
          />
          <FooterLink
            href="https://www.youtube.com/lyvisss"
            label="YouTube"
            color="#FF0000"
          />
        </div>

        {/*  Support/CTA Section */}
        <div className="flex flex-col items-center md:items-end">
          <p className="font-slackey text-sm text-[#2D2D2D] mb-4">
            Support the build!
          </p>
          <motion.button
            onClick={() => setShowQR(true)}
            whileHover={{ scale: 1.1, rotate: 2 }}
            whileTap={{ scale: 0.9 }}
            className="bg-white border-4 flex gap-2 text-black border-[#2D2D2D] px-6 py-2 rounded-xl font-black shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] cursor-pointer"
          >
            Buy us a Coffee
            <Coffee />
          </motion.button>
        </div>
      </div>

      {/* QR Code Popup */}
      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowQR(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8, rotate: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-4 border-[#2D2D2D] rounded-3xl p-6 shadow-[8px_8px_0px_0px_rgba(45,45,45,1)] max-w-sm w-full"
            >
              <div className="text-center">
                <h3 className="font-slackey text-2xl text-[#091f5b] mb-2">
                  Thanks for the support!!
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Scan to buy us a coffee
                </p>

                {/* QR Code placeholder - replace with your actual QR */}
                <div className="bg-white border-4 border-[#2D2D2D] rounded-xl p-4 mx-auto w-fit">
                  <div className="w-48 h-48 bg-gray-100 flex items-center justify-center">
                    <img
                      src="/assets/my-aba.jpg"
                      alt="QR Code"
                      className="w-full h-full"
                    />
                  </div>
                </div>

                <motion.button
                  onClick={() => setShowQR(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-6 bg-[#FF6B6B] border-4 border-[#2D2D2D] px-6 py-2 rounded-xl font-slackey text-white shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] cursor-pointer"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t-2 border-[#2D2D2D]/5 flex flex-col md:row justify-between items-center gap-4">
        <p className="text-xs font-bold text-[#2D2D2D]/40 uppercase tracking-widest">
          © {currentYear} Sakhan Monirothana. Built with love in Cambodia.
        </p>
        <div className="flex gap-6 text-xs font-black text-[#2D2D2D]/60 uppercase tracking-tighter">
          <a href="#" className="hover:text-black">
            Privacy
          </a>
          <a href="#" className="hover:text-black">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  label,
  color,
}: {
  href: string;
  label: string;
  color: string;
}) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ y: -5, rotate: -2 }}
        className="px-6 py-3 border-4 border-[#2D2D2D] rounded-2xl font-slackey text-sm shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] transition-colors"
        style={{ backgroundColor: color }}
      >
        {label}
      </motion.div>
    </Link>
  );
}
