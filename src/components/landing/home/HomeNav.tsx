import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, scrollTo } from "@/components/landing/shared";
import logo from "@/assets/kerri-logo.jpg.asset.json";

export function HomeNav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  const jump = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollTo(id));
  };
  return (
    <header className="home-nav sticky top-0 z-[60] border-b border-sport-line bg-sport-dark text-sport-light">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <Link
          to="/"
          aria-label="케리 홈"
          className="flex items-center gap-2.5 text-2xl font-extrabold"
        >
          <img src={logo.url} alt="" className="size-8 rounded-md" />
          KERRI<span className="text-sport-clay">.</span>
        </Link>
        <nav aria-label="주 메뉴" className="hidden items-center gap-6 lg:flex">
          <Button
            variant="ghost"
            className="hover:bg-sport-line hover:text-sport-light"
            onClick={() => jump("features")}
          >
            코치앱
          </Button>
          <Button variant="ghost" asChild className="hover:bg-sport-line hover:text-sport-light">
            <Link to="/member">회원앱</Link>
          </Button>
          <Button variant="ghost" asChild className="hover:bg-sport-line hover:text-sport-light">
            <Link to="/pricing">요금제</Link>
          </Button>
          <Button
            variant="ghost"
            className="hover:bg-sport-line hover:text-sport-light"
            onClick={() => jump("faq")}
          >
            FAQ
          </Button>
          <Button
            asChild
            className="h-11 bg-sport-light px-5 text-sport-dark hover:bg-sport-light/90"
          >
            <Link to="/download">
              앱 다운로드
              <ArrowUpRight />
            </Link>
          </Button>
        </nav>
        <Button
          variant="ghost"
          size="icon"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="size-12 hover:bg-sport-line hover:text-sport-light lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </Container>
      {open && (
        <nav
          aria-label="모바일 메뉴"
          className="fixed inset-x-0 bottom-0 top-16 flex flex-col gap-3 overflow-auto bg-sport-dark px-6 py-8 sm:top-20 lg:hidden"
        >
          <Button
            variant="ghost"
            className="h-14 justify-start text-xl hover:bg-sport-line hover:text-sport-light"
            onClick={() => jump("features")}
          >
            코치앱
          </Button>
          <Button
            variant="ghost"
            asChild
            className="h-14 justify-start text-xl hover:bg-sport-line hover:text-sport-light"
          >
            <Link to="/member" onClick={() => setOpen(false)}>
              회원앱
            </Link>
          </Button>
          <Button
            variant="ghost"
            asChild
            className="h-14 justify-start text-xl hover:bg-sport-line hover:text-sport-light"
          >
            <Link to="/pricing" onClick={() => setOpen(false)}>
              요금제
            </Link>
          </Button>
          <Button
            variant="ghost"
            className="h-14 justify-start text-xl hover:bg-sport-line hover:text-sport-light"
            onClick={() => jump("faq")}
          >
            FAQ
          </Button>
          <Button asChild className="mt-auto min-h-14">
            <Link to="/download" onClick={() => setOpen(false)}>
              앱 다운로드
              <ArrowUpRight />
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
