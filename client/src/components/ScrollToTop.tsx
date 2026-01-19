import { useEffect } from "react";
import { useLocation } from "wouter";

/**
 * Componente que faz scroll automático para o topo da página
 * sempre que a rota mudar
 */
export function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" // Scroll instantâneo para melhor UX
    });
  }, [location]);

  return null;
}
