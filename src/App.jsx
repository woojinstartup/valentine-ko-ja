import { useState } from "react";
import { locales } from "./locales.js";

const t = locales[__LOCALE__];

// The card frame + gif combo repeats on every step.
function Card({ src, alt, size = "big" }) {
  const box =
    size === "big"
      ? "w-[240px] h-[240px] md:w-[280px] md:h-[280px]"
      : "w-[180px] h-[180px]";
  return (
    <div
      className={`relative flex justify-center items-center mb-5 ${box} drop-shadow-xl`}
    >
      <img
        src="/assets/card_frame.png"
        alt="Frame"
        className="absolute inset-0 w-full h-full object-contain z-10 pointer-events-none"
        style={{ imageRendering: "pixelated" }}
      />
      <div
        className="absolute z-0 bg-white rounded-2xl overflow-hidden flex items-center justify-center"
        style={{ inset: "14%" }}
      >
        <img src={src} alt={alt} className="w-full h-full object-contain" />
      </div>
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [date, setDate] = useState("");
  const [activity, setActivity] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const [replied, setReplied] = useState(false);

  const handleNo = () => {
    setNoCount(noCount + 1);
  };
  const taunt = () => t.taunts[Math.min(noCount, t.taunts.length - 1)];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        fontFamily: `'${t.fontUI}', monospace`,
        backgroundImage: "url('/assets/bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Hearts drifting up behind everything. */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
              transform: `scale(${0.5 + Math.random() * 1})`,
            }}
          >
            <div className="css-pixel-heart opacity-60" />
          </div>
        ))}
      </div>

      {step === 4 && (
        <div className="absolute top-24 right-6 flex flex-col gap-4 z-40 items-end">
          <button
            onClick={() => {
              setNoteOpen(true);
              setReplied(true);
            }}
            className="group bg-white text-[#ff3366] text-[13px] md:text-sm py-3 px-4 rounded-sm shadow-[4px_4px_0px_#ff3366] border-4 border-[#ff3366] transition-all hover:translate-y-1 hover:shadow-[0px_0px_0px_#ff3366] flex items-center gap-3 animate-bounce-in"
          >
            <div className="css-pixel-heart scale-50 group-hover:animate-pulse origin-center" />
            <span>{t.newMessage}</span>
          </button>
          {replied && (
            <button className="bg-[#ffccd5] text-[#ff3366] text-[13px] md:text-sm py-3 px-4 rounded-sm shadow-[4px_4px_0px_#ff3366] border-4 border-[#ff3366] transition-all hover:translate-y-1 hover:shadow-[0px_0px_0px_#ff3366] flex items-center gap-2 animate-fade-in-up">
              <span>&gt; {t.reply}</span>
            </button>
          )}
        </div>
      )}

      <div className="z-10 flex flex-col items-center w-full max-w-2xl">
        {step === 0 && (
          <div className="flex flex-col items-center w-full animate-fade-in-up">
            <Card src="/assets/cat_beg.gif" alt="Cute cat begging" />
            <div className="text-center mb-4 flex flex-col items-center z-10">
              <h2 className="text-5xl md:text-6xl mb-1 text-outline-white tracking-widest max-w-sm md:max-w-none">
                {t.question}
              </h2>
            </div>
            <div className="flex flex-row items-center justify-center gap-1.5 md:gap-2 w-full min-h-[100px]">
              <button
                onClick={() => setStep(1)}
                className="active:translate-y-1 transition-all hover:brightness-110 flex items-center justify-center drop-shadow-lg"
                style={{ width: `${140 + noCount * 40}px` }}
              >
                <span className="relative block w-full pixel-btn">
                  <img
                    src="/assets/btn_yes.png"
                    alt={t.yes}
                    className="w-full h-auto object-contain"
                    style={{ imageRendering: "pixelated" }}
                  />
                  <span
                    className="absolute left-1/2 top-[42.3%] -translate-x-1/2 -translate-y-1/2 text-white whitespace-nowrap leading-none"
                    style={{ fontSize: "20cqw" }}
                  >
                    {t.yes}
                  </span>
                </span>
              </button>
              <div className="flex flex-col items-center relative mb-3 md:mb-4">
                <button
                  onClick={handleNo}
                  className="active:translate-y-1 transition-all hover:brightness-110 flex items-center justify-center drop-shadow-lg w-[120px] md:w-[140px]"
                >
                  <span className="relative block w-full pixel-btn">
                    <img
                      src="/assets/btn_no.png"
                      alt={t.no}
                      className="w-full h-auto object-contain"
                      style={{ imageRendering: "pixelated" }}
                    />
                    <span
                      className="absolute left-1/2 top-[49.1%] -translate-x-1/2 -translate-y-1/2 text-[#c10953] whitespace-nowrap leading-none"
                      style={{ fontSize: "19cqw" }}
                    >
                      {t.no}
                    </span>
                  </span>
                </button>
                {noCount > 0 && (
                  <div className="absolute -bottom-9 text-lg md:text-xl text-outline-white whitespace-nowrap animate-fade-in-up z-10 pointer-events-none">
                    {taunt()}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col items-center w-full animate-bounce-in text-center">
            <Card src="/assets/bear_kiss.gif" alt="Happy celebration" />
            <div className="flex items-center justify-center gap-4 mt-2 text-outline-white mb-6">
              <div className="css-pixel-heart scale-75 animate-bounce origin-bottom" />
              <h1 className="text-5xl md:text-7xl animate-pulse">{t.yay}</h1>
              <div
                className="css-pixel-heart scale-75 animate-bounce origin-bottom"
                style={{ animationDelay: "0.2s" }}
              />
            </div>
            <p className="text-outline-white text-sm md:text-base mb-8 tracking-widest leading-loose">
              {t.yaySub}
            </p>
            <button
              onClick={() => setStep(2)}
              className="bg-white text-[#ff3366] text-[13px] md:text-sm py-4 px-6 rounded-sm shadow-[4px_4px_0px_#ff3366] border-4 border-[#ff3366] active:translate-y-1 active:shadow-[0px_0px_0px_#ff3366] transition-all"
            >
              {t.pressToContinue}
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col items-center w-full animate-fade-in-up text-center">
            <Card src="/assets/shy.gif" alt="Planning" size="small" />
            <h1 className="text-3xl md:text-4xl mb-4 text-outline-white tracking-widest">
              {t.pickADate}
            </h1>
            <p className="text-outline-white text-[12px] md:text-[13px] mb-6 tracking-widest leading-loose">
              {t.pickADateSub}
            </p>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-white border-4 border-[#ff3366] text-[#ff3366] p-3 mb-8 text-[13px] md:text-sm rounded-sm shadow-[4px_4px_0px_#ff3366] focus:outline-none cursor-pointer text-center"
              style={{ fontFamily: `'${t.fontUI}', monospace` }}
            />
            <button
              onClick={() => {
                if (date) setStep(3);
              }}
              className={`text-[13px] md:text-sm py-4 px-6 rounded-sm border-4 transition-all ${
                date
                  ? "bg-white text-[#ff3366] border-[#ff3366] shadow-[4px_4px_0px_#ff3366] active:translate-y-1 active:shadow-[0px_0px_0px_#ff3366] cursor-pointer"
                  : "bg-gray-200 text-gray-400 border-gray-400 shadow-[4px_4px_0px_gray] cursor-not-allowed"
              }`}
            >
              {t.continue}
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center w-full animate-fade-in-up text-center">
            <Card src="/assets/excited.gif" alt="Excited to pick" size="small" />
            <h1 className="text-2xl md:text-3xl mb-8 text-outline-white tracking-widest leading-loose">
              {t.whatWouldYouLikeToDo}
            </h1>
            <div className="grid grid-cols-2 gap-3 md:gap-4 w-full max-w-[400px] mb-8 px-4">
              {t.activities.map((a) => (
                <button
                  key={a}
                  onClick={() => setActivity(a)}
                  className={`text-[11px] md:text-[13px] py-4 px-2 rounded-sm border-4 transition-all shadow-[4px_4px_0px_#ff3366] active:translate-y-1 active:shadow-[0px_0px_0px_#ff3366] flex items-center justify-center text-center leading-loose ${
                    activity === a
                      ? "bg-[#ff3366] text-white border-white shadow-[4px_4px_0px_white]"
                      : "bg-white text-[#ff3366] border-[#ff3366]"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                if (activity) setStep(4);
              }}
              className={`text-[13px] md:text-sm py-4 px-6 rounded-sm border-4 transition-all ${
                activity
                  ? "bg-white text-[#ff3366] border-[#ff3366] shadow-[4px_4px_0px_#ff3366] active:translate-y-1 active:shadow-[0px_0px_0px_#ff3366] cursor-pointer"
                  : "bg-gray-200 text-gray-400 border-gray-400 shadow-[4px_4px_0px_gray] cursor-not-allowed"
              }`}
            >
              {t.lockItIn}
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col items-center w-full animate-bounce-in text-center">
            <Card src="/assets/snuggle.gif" alt="Happy snuggle" />
            <h1 className="text-4xl md:text-6xl mb-4 mt-2 text-outline-white tracking-widest animate-pulse">
              {t.itsADate}
            </h1>
            <div className="bg-white/80 p-4 rounded-sm border-4 border-[#ff3366] shadow-[4px_4px_0px_#ff3366] mt-4 flex flex-col gap-3">
              <p className="text-[#ff3366] text-[13px] md:text-sm leading-loose">
                <span className="text-[#c9184a]">{t.dateLabel}</span>{" "}
                {new Date(date).toLocaleDateString(t.dateLocale, {
                  weekday: "short",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
              <p className="text-[#ff3366] text-[13px] md:text-sm leading-loose">
                <span className="text-[#c9184a]">{t.activityLabel}</span>{" "}
                {activity}
              </p>
            </div>
          </div>
        )}
      </div>

      {noteOpen && (
        <div className="fixed inset-0 bg-[#800f2f]/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-[#fff0f3] w-full max-w-md border-8 border-white shadow-[16px_16px_0px_rgba(128,15,47,0.8)] rounded-xl relative flex flex-col p-2">
            <div className="border-4 border-[#ff8fa3] rounded-lg bg-white h-full flex flex-col relative overflow-hidden">
              <div className="bg-[#ff8fa3] px-4 py-3 flex justify-between items-center text-white text-[13px] md:text-sm border-b-4 border-[#ff8fa3]">
                <div className="flex items-center gap-3">
                  <div className="css-pixel-heart scale-50 origin-left" />
                  <span>{t.noteFileName}</span>
                </div>
                <button
                  onClick={() => setNoteOpen(false)}
                  className="bg-[#ff3366] hover:bg-[#c9184a] text-white px-2 py-1 border-2 border-white rounded-sm active:translate-y-px"
                >
                  X
                </button>
              </div>
              <div
                className="p-6 md:p-8 text-[#800f2f] leading-relaxed relative z-10 max-h-[80vh] overflow-y-auto"
                style={{
                  fontFamily: `'${t.fontNote}', monospace`,
                  fontSize: t.noteSize,
                }}
              >
                {t.note.map((line, i) => (
                  <p key={i} className={i === t.note.length - 1 ? "mb-8" : "mb-4"}>
                    {line}
                  </p>
                ))}
                <div className="flex justify-between items-end mt-4">
                  <div className="animate-pulse text-[#ff3366] text-4xl">▼</div>
                  <div className="text-right text-[#c9184a]">
                    <p>{t.xoxo}</p>
                    <p>{t.signature}</p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-2 right-2 opacity-10 pointer-events-none scale-[3] origin-bottom-right">
                <div className="css-pixel-heart" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
