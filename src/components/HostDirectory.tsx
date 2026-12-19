import React, { useMemo, useState } from 'react';
import { Phone, Search, Star, Video } from 'lucide-react';
import type { CallMode, HostProfile } from '../types';

interface HostDirectoryProps {
  hosts: HostProfile[];
  onStartCall: (host: HostProfile, mode: CallMode) => void;
}

type FilterTab = 'all' | 'video' | 'audio' | 'online';

export const HostDirectory: React.FC<HostDirectoryProps> = ({ hosts, onStartCall }) => {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');

  const filteredHosts = useMemo(() => {
    return hosts.filter((host) => {
      if (filter === 'video' && !host.supportsVideo) return false;
      if (filter === 'audio' && !host.supportsAudio) return false;
      if (filter === 'online' && host.status !== 'online') return false;

      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        host.name.toLowerCase().includes(q) ||
        host.role.toLowerCase().includes(q) ||
        host.topic.toLowerCase().includes(q) ||
        host.languages.some((lang) => lang.toLowerCase().includes(q))
      );
    });
  }, [hosts, filter, query]);

  const tabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: 'All Hosts' },
    { id: 'online', label: 'Online Now' },
    { id: 'video', label: 'HD Video' },
    { id: 'audio', label: 'Audio Only' },
  ];

  return (
    <section id="directory" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#EF9D9D]/35 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#EC4646]">
            Live Call Hub
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#1E293B] sm:text-4xl">
            Connect on Audio or Video in One Tap
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#64748B]">
            Filter active hosts by call mode, language, or topic and launch an instant encrypted call right in your browser.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topic, name, language..."
            className="w-full rounded-2xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm text-zinc-900 shadow-sm placeholder:text-zinc-400 focus:border-violet-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === tab.id
                ? 'bg-gradient-to-r from-[#EF9D9D] via-[#EC4646] to-[#C06C84] text-white shadow-md shadow-rose-200/60'
                : 'border border-[#EF9D9D]/30 bg-white text-[#64748B] hover:bg-rose-50 hover:text-[#EC4646]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredHosts.map((host) => (
          <article
            key={host.id}
            className="group flex flex-col justify-between rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100/60"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${host.avatarColor} font-display text-base font-bold text-white shadow-md`}
                  >
                    {host.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-zinc-900">{host.name}</h3>
                    <p className="text-xs text-zinc-500">{host.role}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    host.status === 'online'
                      ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                      : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      host.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                  {host.status === 'online' ? 'Online' : 'In Call'}
                </span>
              </div>

              <p className="mt-4 text-xs font-semibold text-violet-700">{host.topic}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{host.bio}</p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {host.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                  >
                    {lang}
                  </span>
                ))}
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-zinc-700">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {host.rating} ({host.callsCompleted})
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-zinc-100 pt-4">
              <button
                onClick={() => onStartCall(host, 'audio')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#EF9D9D]/30 bg-[#FFF8F8] px-3 py-2.5 text-xs font-semibold text-[#1E293B] transition hover:border-[#EC4646]/50 hover:bg-rose-50 hover:text-[#EC4646]"
              >
                <Phone className="h-3.5 w-3.5 text-[#EC4646]" />
                Audio Call
              </button>
              <button
                onClick={() => onStartCall(host, 'video')}
                disabled={!host.supportsVideo}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#EF9D9D] via-[#EC4646] to-[#C06C84] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Video className="h-3.5 w-3.5" />
                Video Call
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredHosts.length === 0 && (
        <div className="mt-8 rounded-3xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-500">
          No hosts match your current filter. Try clearing your search query.
        </div>
      )}
    </section>
  );
};
