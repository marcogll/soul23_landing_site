// Recovered from the published static build of soul23.mx
import { C, Te, VC, wt } from "../vendor/aliases";

function AN() {
  const r = C.useRef(null);
  return (
    C.useEffect(() => {
      const n = new VC({ lerp: 0.1, duration: 1.2, smoothWheel: !0 });
      return (
        (r.current = n),
        n.on("scroll", Te.update),
        wt.ticker.add((a) => {
          n.raf(a * 1e3);
        }),
        wt.ticker.lagSmoothing(0),
        () => {
          (n.destroy(), wt.ticker.remove(n.raf));
        }
      );
    }, []),
    r
  );
}

export { AN };
