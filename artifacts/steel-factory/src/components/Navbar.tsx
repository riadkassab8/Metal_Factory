import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-sm">
            <span className="text-primary-foreground font-black text-xl tracking-tighter">F</span>
          </div>
          <span className="font-black text-lg sm:text-2xl tracking-tight whitespace-nowrap">فولاذ المستقبل</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-semibold">
          <a href="#about" className="hover:text-primary transition-colors duration-200">عن المصنع</a>
          <a href="#products" className="hover:text-primary transition-colors duration-200">المنتجات</a>
          <a href="#projects" className="hover:text-primary transition-colors duration-200">المشاريع</a>
          <a href="#contact" className="hover:text-primary transition-colors duration-200">تواصل معنا</a>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full w-10 h-10 ml-4 bg-muted/50 hover:bg-muted"
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">تبديل المظهر</span>
          </Button>
          
          <Button className="font-bold text-md px-6">طلب تسعير</Button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
          
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-border bg-background"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4 font-semibold">
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-border/50">عن المصنع</a>
              <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-border/50">المنتجات</a>
              <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-border/50">المشاريع</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="py-2 border-b border-border/50">تواصل معنا</a>
              <Button className="w-full mt-2">طلب تسعير</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
