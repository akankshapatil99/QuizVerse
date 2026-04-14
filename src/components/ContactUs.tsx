import { motion } from "motion/react";
import { Mail, Linkedin, Heart } from "lucide-react";

export function ContactUs() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="max-w-3xl mx-auto"
    >
      <div className="bg-white/80 backdrop-blur-sm border border-purple-200 rounded-2xl p-8 shadow-lg">
        <div className="text-center mb-6">
          <h3 className="mb-2">Contact Us</h3>
          <p className="text-sm text-muted-foreground">
            Have questions or feedback? We'd love to hear from you!
          </p>
        </div>

        <div className="space-y-6">
          {/* Creator Credits */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Heart className="h-5 w-5 text-pink-500" />
              <h4 className="text-center">Created by</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Akanksha */}
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-lg p-4 text-center border border-purple-100 shadow-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(168, 85, 247, 0.2)" }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white">A</span>
                </div>
                <h5 className="mb-1">Akanksha</h5>
                <p className="text-sm text-muted-foreground mb-3">Co-Creator</p>
                <div className="flex items-center justify-center gap-2">
                  <a
                    href="mailto:3022411004@despu.edu.in"
                    className="p-2 bg-purple-100 hover:bg-purple-200 rounded-lg transition-colors"
                    title="Email Akanksha"
                  >
                    <Mail className="h-4 w-4 text-purple-600" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/akanksha-p-844672324"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-purple-100 hover:bg-purple-200 rounded-lg transition-colors"
                    title="Akanksha's LinkedIn"
                  >
                    <Linkedin className="h-4 w-4 text-purple-600" />
                  </a>
                </div>
              </motion.div>

              {/* Purvai */}
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-lg p-4 text-center border border-purple-100 shadow-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(168, 85, 247, 0.2)" }}
                transition={{ duration: 0.2 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white">P</span>
                </div>
                <h5 className="mb-1">Purvai</h5>
                <p className="text-sm text-muted-foreground mb-3">Co-Creator</p>
                <div className="flex items-center justify-center gap-2">
                  <a
                    href="mailto:3022411005@despu.edu.in"
                    className="p-2 bg-cyan-100 hover:bg-cyan-200 rounded-lg transition-colors"
                    title="Email Purvai"
                  >
                    <Mail className="h-4 w-4 text-cyan-600" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/purvai-naik-32a071333"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-cyan-100 hover:bg-cyan-200 rounded-lg transition-colors"
                    title="Purvai's LinkedIn"
                  >
                    <Linkedin className="h-4 w-4 text-cyan-600" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center pt-4 border-t border-purple-200">
            <p className="text-xs text-muted-foreground">
              © 2025 QuizVerse. Built with passion by Akanksha & Purvai
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
