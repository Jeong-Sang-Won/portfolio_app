export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-10 bg-secondary/50 border-t border-border">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-foreground/70">
              © {currentYear} 홍길동. All rights reserved.
            </p>
          </div>
          
          <div className="flex gap-6">
            <a 
              href="#hero" 
              className="text-sm text-foreground/70 hover:text-foreground transition-colors"
            >
              홈
            </a>
            <a 
              href="#about" 
              className="text-sm text-foreground/70 hover:text-foreground transition-colors"
            >
              소개
            </a>
            <a 
              href="#projects" 
              className="text-sm text-foreground/70 hover:text-foreground transition-colors"
            >
              프로젝트
            </a>
            <a 
              href="#contact" 
              className="text-sm text-foreground/70 hover:text-foreground transition-colors"
            >
              연락처
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
