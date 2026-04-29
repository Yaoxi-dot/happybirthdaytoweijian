const { useEffect, useMemo, useRef, useState } = React;
const html = htm.bind(React.createElement);

function BirthdayPage() {
  const [scene, setScene] = useState("prologue");
  const [cakeState, setCakeState] = useState("whole");
  const [showWish, setShowWish] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [showEnding, setShowEnding] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [stars, setStars] = useState([]);
  const rippleIdRef = useRef(0);

  const images = useMemo(
    () => ({
      whole: "./完整蛋糕.png",
      blown: "./吹灭蜡烛的蛋糕.png",
      sliced: "./切块蛋糕.png",
      letter: "./像素信件.png",
    }),
    []
  );

  useEffect(() => {
    document.body.classList.toggle("night-tone", showWish);
  }, [showWish]);

  useEffect(() => {
    if (scene !== "prologue") return undefined;
    const timer = window.setTimeout(() => setScene("ritual"), 2600);
    return () => window.clearTimeout(timer);
  }, [scene]);

  useEffect(() => {
    const removeTimer = window.setInterval(() => {
      const now = Date.now();
      setRipples((prev) => prev.filter((item) => now - item.t < 700));
      setStars((prev) => prev.filter((item) => now - item.t < 900));
    }, 120);
    return () => window.clearInterval(removeTimer);
  }, []);

  useEffect(() => {
    const pointerHandler = (e) => {
      if (scene !== "prologue") return;
      const id = rippleIdRef.current++;
      setRipples((prev) => prev.concat([{ id, x: e.clientX, y: e.clientY, t: Date.now() }]).slice(-22));
    };
    window.addEventListener("pointermove", pointerHandler, { passive: true });
    return () => window.removeEventListener("pointermove", pointerHandler);
  }, [scene]);

  function playBip() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    osc.type = "square";
    osc.frequency.setValueAtTime(860, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.08);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  function handleBlowCandle() {
    playBip();
    setCakeState("blown");
    setShowWish(true);
  }

  function handleEatCake() {
    playBip();
    setCakeState("sliced");
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const burst = Array.from({ length: 18 }).map((_, i) => ({
      id: `${Date.now()}-${i}`,
      x: centerX,
      y: centerY + 10,
      dx: `${(Math.random() - 0.5) * 220}px`,
      dy: `${-(Math.random() * 180 + 40)}px`,
      t: Date.now(),
    }));
    setStars((prev) => prev.concat(burst));
  }

  function openLetter() {
    playBip();
    setShowLetter(true);
  }

  function closeLetter() {
    playBip();
    setShowLetter(false);
    setShowEnding(true);
  }

  return html`
    <div className="relative min-h-screen w-full overflow-hidden font-pixel text-inkPixel">
      <div className="pointer-events-none absolute inset-0">
        <div className="cloud-strip" style=${{ top: "8%", "--dur": "46s", "--alpha": 0.6 }}></div>
        <div className="cloud-strip" style=${{ top: "22%", "--dur": "38s", "--alpha": 0.82 }}></div>
        <div className="cloud-strip" style=${{ top: "40%", "--dur": "52s", "--alpha": 0.68 }}></div>
        <div className="cloud-strip" style=${{ top: "62%", "--dur": "42s", "--alpha": 0.76 }}></div>
      </div>

      ${ripples.map(
        (r) =>
          html`<span key=${r.id} className="ripple" style=${{ left: `${r.x}px`, top: `${r.y}px` }}></span>`
      )}

      ${stars.map(
        (s) =>
          html`<span
            key=${s.id}
            className="star"
            style=${{ left: `${s.x}px`, top: `${s.y}px`, "--dx": s.dx, "--dy": s.dy }}
          ></span>`
      )}

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-4 py-8 text-center sm:px-6">
        ${scene === "prologue"
          ? html`<section className="pixel-paper mx-auto w-full max-w-3xl p-5 sm:p-8">
              <h1 className="text-[12px] leading-7 text-inkPixel sm:text-[16px] sm:leading-8">
                致那个喜欢夏天和积雨云的人。
              </h1>
              <p className="mt-5 text-[10px] leading-6 text-calmDeepBlue sm:text-xs">
                夏风轻轻，云层缓慢漂移，像素庆典将要开始...
              </p>
            </section>`
          : null}

        ${scene === "ritual"
          ? html`<section className="pixel-paper mx-auto w-full max-w-3xl p-4 sm:p-7">
              <h2 className="text-[10px] leading-6 text-calmDeepBlue sm:text-xs">第二幕：仪式</h2>

              <div className="mx-auto mt-4 w-full max-w-[290px] sm:max-w-[360px]">
                <img
                  src=${images[cakeState]}
                  alt="生日蛋糕"
                  className="pixel-img pixel-border mx-auto block h-auto w-full bg-creamWhite object-contain"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                <button
                  onClick=${handleBlowCandle}
                  className="pixel-btn bg-sodaBlue px-3 py-2 text-[10px] leading-5 text-inkPixel sm:px-4 sm:text-xs"
                >
                  吹蜡烛
                </button>
                <button
                  onClick=${handleEatCake}
                  className="pixel-btn bg-creamWhite px-3 py-2 text-[10px] leading-5 text-inkPixel sm:px-4 sm:text-xs"
                >
                  吃蛋糕
                </button>
              </div>

              ${showWish
                ? html`<p className="mt-5 animate-flicker text-[11px] leading-6 text-creamWhite sm:text-sm">
                    祝魏键生日快乐
                  </p>`
                : null}

              <button
                onClick=${openLetter}
                className="pixel-btn mt-6 bg-mistBlue px-3 py-2 text-[10px] leading-5 text-inkPixel sm:px-4 sm:text-xs"
              >
                查看魏键的夏日来信
              </button>
            </section>`
          : null}

        ${showEnding
          ? html`<section className="pixel-paper mt-6 w-full max-w-2xl p-4 sm:p-6">
              <p className="text-[10px] leading-7 text-calmDeepBlue sm:text-xs">
                希望你有一个很好的夏天
              </p>
            </section>`
          : null}
      </main>

      ${showLetter
        ? html`<div className="fixed inset-0 z-20 flex items-center justify-center bg-[#1E2A38]/60 p-4">
            <div className="pixel-paper w-full max-w-lg bg-creamWhite p-4 sm:p-5">
              <img
                src=${images.letter}
                alt="像素信件"
                className="pixel-img pixel-border mx-auto block h-auto w-full object-contain"
              />
              <button
                onClick=${closeLetter}
                className="pixel-btn mt-4 w-full bg-sodaBlue px-4 py-2 text-[10px] leading-6 text-inkPixel sm:text-xs"
              >
                合上信件
              </button>
            </div>
          </div>`
        : null}
    </div>
  `;
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(html`<${BirthdayPage} />`);
