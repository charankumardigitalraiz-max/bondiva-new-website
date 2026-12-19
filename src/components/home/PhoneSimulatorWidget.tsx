import React, { useEffect, useState } from 'react';
import {
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Sparkles,
  Video,
  VideoOff,
} from 'lucide-react';

interface ChatMsg {
  id: string;
  sender: string;
  text: string;
}

export const PhoneSimulatorWidget: React.FC = () => {
  const [callState, setCallState] = useState<'incoming' | 'active'>('incoming');
  const [mode, setMode] = useState<'video' | 'audio'>('video');
  const [muted, setMuted] = useState(false);
  const [timer, setTimer] = useState(0);
  const [reactions, setReactions] = useState<{ id: number; emoji: string; left: number }[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([]);

  useEffect(() => {
    if (callState !== 'active') {
      setTimer(0);
      setChatMessages([]);
      setMuted(false);
      return;
    }
    const interval = window.setInterval(() => setTimer((prev) => prev + 1), 1000);
    return () => window.clearInterval(interval);
  }, [callState]);

  useEffect(() => {
    if (callState !== 'active') return;
    const msgs = [
      { sender: 'Bella', text: 'Hey! Welcome to Bondiva!' },
      { sender: 'Bella', text: 'Voice & HD video are crystal clear.' },
      { sender: 'Bella', text: 'Tap a reaction or switch mode below!' },
    ];
    const timers = msgs.map((m, idx) =>
      window.setTimeout(() => {
        setChatMessages((prev) => [...prev, { ...m, id: `${idx}-${Date.now()}` }]);
      }, (idx + 1) * 2000)
    );
    return () => timers.forEach(window.clearTimeout);
  }, [callState]);

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60).toString().padStart(2, '0');
    const secs = (sec % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const emitReaction = (emoji: string) => {
    const id = Date.now() + Math.random();
    setReactions((prev) => [...prev, { id, emoji, left: 16 + Math.random() * 68 }]);
    window.setTimeout(() => {
      setReactions((prev) => prev.filter((r) => r.id !== id));
    }, 1800);
  };

  const acceptCall = (selectedMode: 'video' | 'audio') => {
    setMode(selectedMode);
    setCallState('active');
  };

  return (
    <div className="relative z-10 h-[500px] w-[260px] overflow-hidden rounded-[40px] border-[12px] border-[#1E293B] bg-[#1a0714] shadow-[0_25px_60px_rgba(0,0,0,0.32)]">
      {/* Top Status Bar & Dynamic Island */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-2.5 text-[9px] font-semibold text-white">
        <span>9:41</span>
        <div className="h-[16px] w-[62px] rounded-full bg-[#0f172a]" />
        <span>••• ▰</span>
      </div>

      {callState === 'incoming' ? (
        <div className="relative flex h-full flex-col items-center justify-between bg-[radial-gradient(circle_at_50%_22%,#ff795e_0%,#b02267_46%,#28081b_100%)] px-4 pb-8 pt-12 text-center text-white">
          <div className="pointer-events-none absolute -top-10 h-44 w-44 rounded-full bg-[#ffd0c2]/30 blur-3xl" />

          <div className="relative z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#ffd0c2]" />
            Bondiva Live Call
          </div>

          <div className="relative z-10 flex flex-col items-center gap-3.5">
            <div className="relative">
              <span className="absolute -inset-2 animate-ping rounded-full border-2 border-[#ffd0c2]/60" />
              <span className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#ff795e] via-[#ffb5c8] to-[#961c58] p-[3px]" />
              <img
                src="/caller-avatar.png"
                alt="Bella"
                className="relative h-24 w-24 rounded-full border-2 border-white object-cover object-top shadow-2xl"
              />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-400 px-2 py-0.5 text-[8px] font-bold text-[#0b291f] shadow-md">
                ONLINE · 22ms
              </span>
            </div>

            <div className="mt-2">
              <h3 className="font-display text-2xl font-normal tracking-tight text-white">
                Bella
              </h3>
              <p className="mt-0.5 text-[11px] font-medium text-[#ffe2ea]">
                Inviting you to connect live
              </p>
            </div>
          </div>

          {/* 3 Vibrant Action Buttons */}
          <div className="relative z-10 grid w-full grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => acceptCall('audio')}
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/20 bg-white/15 py-2.5 text-white backdrop-blur-md transition hover:bg-white/25"
            >
              <Mic className="h-4 w-4 text-[#ffd0c2]" />
              <span className="text-[9px] font-semibold">Audio</span>
            </button>
            <button
              type="button"
              onClick={() => acceptCall('video')}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-600 py-2.5 text-white shadow-[0_8px_22px_rgba(16,185,129,0.45)] transition hover:scale-105"
            >
              <Video className="h-4 w-4" />
              <span className="text-[9px] font-bold">Video</span>
            </button>
            <button
              type="button"
              onClick={() => setCallState('incoming')}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-gradient-to-b from-[#ff5a5f] to-[#d62839] py-2.5 text-white shadow-[0_8px_20px_rgba(239,68,68,0.4)] transition hover:scale-105"
            >
              <PhoneOff className="h-4 w-4" />
              <span className="text-[9px] font-semibold">Decline</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#ff795e_0%,#961c58_45%,#1d071b_100%)]">
          {mode === 'video' ? (
            <>
              <img
                src="/caller-avatar.png"
                alt="Active video call feed"
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#180512]/90 via-transparent to-[#180512]/60" />
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center pb-20 text-center text-white">
              <div className="relative">
                <span className="absolute -inset-3 animate-ping rounded-full border border-[#ffd0c2]/50" />
                <img
                  src="/caller-avatar.png"
                  alt="Active audio caller"
                  className="relative h-24 w-24 rounded-full border-2 border-white object-cover object-top shadow-2xl"
                />
              </div>
              <p className="mt-4 font-display text-lg">Bella</p>
              <p className="text-[10px] text-[#ffe2ea]">HD Spatial Audio Connected</p>
              <div className="mt-3 flex h-5 items-end gap-1" aria-hidden="true">
                <span className="h-3 w-1 animate-pulse rounded-full bg-[#ffd0c2]" />
                <span className="h-5 w-1 animate-pulse rounded-full bg-white [animation-delay:120ms]" />
                <span className="h-4 w-1 animate-pulse rounded-full bg-[#ff795e] [animation-delay:240ms]" />
                <span className="h-5 w-1 animate-pulse rounded-full bg-white [animation-delay:80ms]" />
                <span className="h-2.5 w-1 animate-pulse rounded-full bg-[#ffd0c2] [animation-delay:200ms]" />
              </div>
            </div>
          )}

          {/* Top LIVE Badge + Self PiP */}
          <div className="absolute inset-x-3 top-10 z-20 flex items-start justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-2.5 py-1 text-[9px] font-bold tracking-wider text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {mode === 'video' ? 'HD' : 'AUDIO'} · {formatTime(timer)}
            </span>

            {mode === 'video' && (
              <div className="flex h-12 w-10 flex-col items-center justify-center rounded-xl border border-white/40 bg-gradient-to-br from-[#ff795e] to-[#88134d] text-white shadow-lg">
                <span className="font-display text-xs font-bold">Y</span>
                <span className="text-[6px] text-white/80">You</span>
              </div>
            )}
          </div>

          {/* Floating reactions */}
          <div className="pointer-events-none absolute inset-0 z-20">
            {reactions.map((r) => (
              <span
                key={r.id}
                className="absolute bottom-24 animate-bounce text-2xl"
                style={{ left: `${r.left}%` }}
              >
                {r.emoji}
              </span>
            ))}
          </div>

          {/* Incoming chat bubbles */}
          <div className="absolute inset-x-3 bottom-20 z-20 flex max-h-[115px] flex-col justify-end gap-1.5 overflow-hidden">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className="max-w-[90%] self-start rounded-2xl rounded-bl-sm border border-white/20 bg-black/40 px-3 py-1.5 text-left backdrop-blur-md"
              >
                <span className="block text-[8px] font-bold text-[#ffd0c2]">{msg.sender}</span>
                <span className="block text-[10px] leading-snug text-white">{msg.text}</span>
              </div>
            ))}
          </div>

          {/* Bottom Controls Dock */}
          <div className="absolute inset-x-2.5 bottom-3 z-20 flex items-center justify-between gap-1 rounded-full border border-white/25 bg-black/50 px-2 py-2 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setMuted((prev) => !prev)}
              aria-label="Toggle microphone"
              className={`grid h-8 w-8 place-items-center rounded-full transition ${
                muted ? 'bg-rose-500 text-white' : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {muted ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setMode((prev) => (prev === 'video' ? 'audio' : 'video'))}
              aria-label="Switch audio or video"
              className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
            >
              {mode === 'video' ? <Video className="h-3.5 w-3.5" /> : <VideoOff className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => emitReaction('✨')}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-xs transition hover:scale-110 hover:bg-white/25"
              aria-label="Send sparkle reaction"
            >
              ✨
            </button>
            <button
              type="button"
              onClick={() => emitReaction('🔥')}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-xs transition hover:scale-110 hover:bg-white/25"
              aria-label="Send fire reaction"
            >
              🔥
            </button>
            <button
              type="button"
              onClick={() => setCallState('incoming')}
              aria-label="End simulator call"
              className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#ff5a5f] to-[#d62839] text-white shadow-md transition hover:scale-105"
            >
              <Phone className="h-3.5 w-3.5 rotate-[135deg]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
