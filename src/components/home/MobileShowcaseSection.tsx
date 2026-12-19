import React from 'react';

export const MobileShowcaseSection: React.FC = () => {
  return (
    <section
      id="mobile"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-[#ff795e] py-16 lg:py-12"
    >
      <div className="pointer-events-none absolute -right-[210px] top-[140px] h-[540px] w-[540px] rounded-full border border-[#fff9f0]/35 shadow-[0_0_0_26px_rgba(255,249,240,0.13),0_0_0_67px_rgba(255,249,240,0.09),0_0_0_120px_rgba(255,249,240,0.05)]" />

      <div className="relative mx-auto w-full max-w-[1160px] px-8">
        <div className="mb-8 max-w-[780px] text-left">
          <span className="text-[9px] font-bold uppercase tracking-[1.8px] text-[#5d223d]">
            03 / ALWAYS WITH YOU
          </span>
          <h2 className="mt-3 font-display text-4xl font-normal leading-[0.98] tracking-[-2.5px] text-[#241723] sm:text-6xl lg:text-[66px]">
            Made for your <em className="not-italic text-[#fff3e7]">pocket moments.</em>
          </h2>
          <p className="mt-3 max-w-[440px] text-left text-sm leading-relaxed text-[#53283c]">
            Everything you need for a great conversation, thoughtfully brought together on mobile.
          </p>
        </div>

        <div className="grid grid-cols-2 items-start gap-4 lg:grid-cols-4">
          {/* Card 1: Live Call Home */}
          <article className="mt-4 -rotate-2 rounded-[4px_4px_4px_28px] border border-[#fff9f3] bg-[#fff7ed] p-3.5 pb-4 shadow-[0_19px_38px_rgba(119,43,59,0.2)] transition duration-300 hover:-translate-y-2 hover:rotate-0">
            <div className="relative h-[285px] overflow-hidden rounded-[26px] border-[5px] border-[#32192e] bg-[#fffaf7] p-3 text-[#352438] shadow-[0_0_0_1px_#fff]">
              <div className="flex justify-between text-[7px] font-semibold text-[#453142]">
                <span>9:41</span>
                <span>●●●</span>
              </div>
              <div className="mx-1 mt-4 text-[10px] leading-snug text-[#716576]">
                Good afternoon,
                <strong className="block text-[17px] text-[#392437]">
                  Amara <span className="text-[#d3447b]">♡</span>
                </strong>
              </div>
              <div className="mx-auto my-3 h-[112px] w-[112px] overflow-hidden rounded-full border-2 border-white shadow-[0_0_0_10px_#ffe5d8,0_0_0_20px_#fff0e8]">
                <img
                  src="/caller-avatar.png"
                  alt="Live caller on Bondiva"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="text-center text-[8px] text-[#756875]">Make a moment of it</div>
              <div className="absolute bottom-9 left-3 right-3 rounded-[10px] bg-[#a52b62] py-2 text-center text-[8px] font-semibold text-white shadow-[0_7px_15px_rgba(151,28,88,0.25)]">
                Start a conversation →
              </div>
              <div className="absolute inset-x-0 bottom-2 border-t border-[#eee4e9] pt-1.5 text-center text-[10px] text-[#b6466d]">
                ⌂　 ◉　 ♡　 ◌
              </div>
            </div>
            <h3 className="mx-1 mt-4 font-display text-sm text-[#3d1d32]">Live call home</h3>
            <p className="mx-1 mt-1 text-[10px] text-[#775864]">Find your way to the next hello.</p>
          </article>

          {/* Card 2: Audio & Video */}
          <article className="rotate-[1.5deg] rounded-[4px_4px_4px_28px] border border-[#fff9f3] bg-[#fdf4e9] p-3.5 pb-4 shadow-[0_19px_38px_rgba(119,43,59,0.2)] transition duration-300 hover:-translate-y-2 hover:rotate-0">
            <div className="relative h-[285px] overflow-hidden rounded-[26px] border-[5px] border-[#32192e] bg-gradient-to-b from-[#fffbfc] to-[#fae7ed] p-3 text-[#352438] shadow-[0_0_0_1px_#fff]">
              <div className="flex justify-between text-[7px] font-semibold text-[#453142]">
                <span>9:41</span>
                <span>●●●</span>
              </div>
              <div className="mx-auto mt-4 w-max rounded-full bg-[#e7f8f0] px-2 py-1 text-[7px] font-semibold tracking-wider text-[#27845f]">
                ● ONLINE NOW
              </div>
              <div className="mx-auto mt-3 h-[108px] w-[108px] overflow-hidden rounded-full border-2 border-white shadow-[0_0_0_8px_#f9e0d9]">
                <img
                  src="/video-call-person.jpg"
                  alt="Woman smiling on a live video call"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 text-center">
                <strong className="block text-[11px]">A new voice awaits</strong>
                <span className="mt-0.5 block text-[8px] text-[#847783]">Say hello to someone new</span>
              </div>
              <div className="mt-3 flex justify-center gap-2">
                <span className="rounded-[10px] bg-[#eee3e9] px-3 py-1.5 text-[10px] text-[#781e4a]">◖</span>
                <span className="rounded-[10px] bg-[#a72d66] px-3 py-1.5 text-[10px] text-white">▣</span>
              </div>
              <div className="absolute inset-x-0 bottom-2 border-t border-[#eee4e9] pt-1.5 text-center text-[10px] text-[#b6466d]">
                ⌂　 ◉　 ♡　 ◌
              </div>
            </div>
            <h3 className="mx-1 mt-4 font-display text-sm text-[#3d1d32]">Audio &amp; video</h3>
            <p className="mx-1 mt-1 text-[10px] text-[#775864]">Choose the way you want to connect.</p>
          </article>

          {/* Card 3: Easy Sign-in */}
          <article className="mt-7 -rotate-1 rounded-[4px_4px_4px_28px] border border-[#fff9f3] bg-[#fdf4e9] p-3.5 pb-4 shadow-[0_19px_38px_rgba(119,43,59,0.2)] transition duration-300 hover:-translate-y-2 hover:rotate-0">
            <div className="relative h-[285px] overflow-hidden rounded-[26px] border-[5px] border-[#32192e] bg-[radial-gradient(circle_at_50%_45%,#fde7ef,#fff8fb_60%)] p-3 text-[#352438] shadow-[0_0_0_1px_#fff]">
              <div className="flex justify-between text-[7px] font-semibold text-[#453142]">
                <span>9:41</span>
                <span>●●●</span>
              </div>
              <div className="mx-auto mt-6 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#f4a0bb] to-[#8d1d58] font-display text-2xl text-white shadow-[0_8px_20px_rgba(163,38,98,0.25)]">
                b
              </div>
              <div className="mt-4 text-center text-xs leading-snug">
                Your people,
                <strong className="block text-[15px]">just a tap away.</strong>
              </div>
              <div className="mt-4 rounded-lg border border-[#ead8e1] bg-white px-2.5 py-2 text-[8px] text-[#756b78]">
                +1　 Phone number
              </div>
              <div className="mt-1.5 text-center text-[7px] text-[#907f8c]">
                We&apos;ll send you a secure code
              </div>
              <div className="absolute bottom-9 left-3 right-3 rounded-[10px] bg-[#a52b62] py-2 text-center text-[8px] font-semibold text-white shadow-[0_7px_15px_rgba(151,28,88,0.25)]">
                Continue →
              </div>
              <div className="absolute inset-x-0 bottom-2 border-t border-[#eee4e9] pt-1.5 text-center text-[10px] text-[#b6466d]">
                ⌂　 ◉　 ♡　 ◌
              </div>
            </div>
            <h3 className="mx-1 mt-4 font-display text-sm text-[#3d1d32]">Easy sign-in</h3>
            <p className="mx-1 mt-1 text-[10px] text-[#775864]">Quick, simple access to your space.</p>
          </article>

          {/* Card 4: Real Profile & Safety Screenshot */}
          <article className="mt-2 rotate-[2.2deg] rounded-[4px_4px_4px_28px] border border-[#fff9f3] bg-[#fdf4e9] p-3.5 pb-4 shadow-[0_19px_38px_rgba(119,43,59,0.2)] transition duration-300 hover:-translate-y-2 hover:rotate-0">
            <div className="relative h-[285px] overflow-hidden rounded-[26px] border-[5px] border-[#32192e] bg-[#f1dce4] shadow-[0_0_0_1px_#fff]">
              <img
                src="/dwarable.png"
                alt="Bondiva profile and safety screen"
                className="h-full w-full object-cover object-top"
              />
              <span className="absolute bottom-3 left-2.5 right-2.5 rounded-full border border-white/30 bg-[#30152c]/75 py-1.5 text-center text-[7px] font-semibold tracking-[0.55px] text-white backdrop-blur-md">
                YOUR SPACE, YOUR WAY
              </span>
            </div>
            <h3 className="mx-1 mt-4 font-display text-sm text-[#3d1d32]">Profile &amp; safety</h3>
            <p className="mx-1 mt-1 text-[10px] text-[#775864]">
              Personal touches, thoughtful protections.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};
