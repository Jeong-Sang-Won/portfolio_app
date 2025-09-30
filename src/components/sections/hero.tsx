"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "웹기획자 / UX 컨설턴트";
  
  useEffect(() => {
    // 진입 애니메이션
    setIsVisible(true);
    
    // 타이핑 효과
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);
    
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section 
      id="hero" 
      className="min-h-screen flex flex-col justify-center relative overflow-hidden"
    >
      <div 
        className={`container transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            안녕하세요, <br />
            <span className="text-green-500">홍길동</span>입니다.
          </h1>
          
          <div className="h-8 mb-6">
            <p className="text-xl md:text-2xl font-medium text-foreground/80">
              {typedText}
              <span className="animate-blink">|</span>
            </p>
          </div>
          
          <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl">
            사용자 중심의 디자인 철학을 바탕으로 비즈니스 가치를 창출하는 
            UX 전문가입니다. 복잡한 문제를 단순하게 해결하는 것이 제 목표입니다.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#projects"
              className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-center font-medium transition-colors hover:bg-primary/90"
            >
              프로젝트 보기
            </Link>
            <Link
              href="#contact"
              className="px-6 py-3 rounded-full border border-border bg-secondary text-secondary-foreground text-center font-medium transition-colors hover:bg-secondary/80"
            >
              연락하기
            </Link>
          </div>
        </div>
      </div>
      
      {/* 배경 장식 요소 */}
      <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-primary/10 blur-3xl"></div>
      <div className="absolute top-32 -left-16 w-48 h-48 rounded-full bg-accent/10 blur-3xl"></div>
    </section>
  );
}
