import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    window.scrollTo(0, 0);
    html.scrollTop = 0;
    document.body.scrollTop = 0;

    const frame = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      html.style.scrollBehavior = prevBehavior;
    });

    return () => {
      cancelAnimationFrame(frame);
      html.style.scrollBehavior = prevBehavior;
    };
  }, [pathname]);

  return null;
}

export default ScrollToTop;