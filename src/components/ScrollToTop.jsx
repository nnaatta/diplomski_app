import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Pri svakoj promjeni rute vraća stranicu na vrh
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // 'instant' poništava eventualni scroll-behavior: smooth iz CSS-a
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
