import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FileText,
  FolderOpen,
  Search,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const SECTIONS = [
  { id: 'hero', label: 'Overview & 3D Tech Matrix', hint: 'Top' },
  { id: 'work', label: 'Selected Work', hint: '01' },
  { id: 'experience', label: 'Experience & Core Web Vitals', hint: '02' },
  { id: 'archive', label: 'Visual Archive', hint: '03' },
  { id: 'capabilities', label: 'Capabilities & Stack Ledger', hint: '04' },
  { id: 'about', label: 'About, Education & Honors', hint: '05' },
  { id: 'contact', label: 'Contact & Direct Email', hint: '06' },
];

export default function CommandPalette({ open, onClose, onSelectProject }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const sectionCmds = SECTIONS.map((s) => ({
      id: `sec-${s.id}`,
      group: 'Navigate',
      label: s.label,
      meta: s.hint,
      icon: 'section',
      run: () => {
        onClose();
        const el = document.getElementById(s.id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectCmds = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Studies',
      label: p.title,
      meta: `${p.category} · ${p.domain}`,
      keywords: p.tech.join(' '),
      icon: 'project',
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const actionCmds = [
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: copied ? `Copied ${PROFILE.email}` : `Copy Email (${PROFILE.email})`,
        meta: 'Clipboard',
        icon: 'copy',
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 900);
          } catch {
            window.location.href = `mailto:${PROFILE.email}`;
            onClose();
          }
        },
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Open Curriculum Vitae (PDF)',
        meta: 'Resume',
        icon: 'file',
        run: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        meta: 'External',
        icon: 'link',
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        meta: 'External',
        icon: 'link',
        run: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...sectionCmds, ...projectCmds, ...actionCmds];
  }, [copied, onClose, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        (cmd.meta && cmd.meta.toLowerCase().includes(q)) ||
        (cmd.keywords && cmd.keywords.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setActiveIndex(0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 20);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  const renderIcon = (type) => {
    if (type === 'project') return <FolderOpen className="w-3.5 h-3.5 shrink-0" />;
    if (type === 'copy') {
      return copied ? (
        <Check className="w-3.5 h-3.5 shrink-0 text-[#1F6F4A]" />
      ) : (
        <Copy className="w-3.5 h-3.5 shrink-0" />
      );
    }
    if (type === 'file') return <FileText className="w-3.5 h-3.5 shrink-0" />;
    if (type === 'link') return <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />;
    return <Compass className="w-3.5 h-3.5 shrink-0" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#121211]/65 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#F4F2EC] border border-[#141413]/20 text-[#141413] shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#141413]/12 bg-[#FAF9F5]">
              <Search className="w-4 h-4 text-[#5A5852] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open a case study, or search tech..."
                className="w-full bg-transparent text-sm text-[#141413] placeholder:text-[#5A5852]/75 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="w-7 h-7 flex items-center justify-center border border-[#141413]/15 text-[#5A5852] hover:text-[#141413] hover:border-[#141413] transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[54vh] overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[#5A5852]">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const showGroupHeader =
                    idx === 0 || filtered[idx - 1].group !== cmd.group;
                  const isActive = idx === activeIndex;
                  return (
                    <React.Fragment key={cmd.id}>
                      {showGroupHeader && (
                        <div className="px-4 pt-3 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5A5852]">
                          {cmd.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={cmd.run}
                        className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                          isActive
                            ? 'bg-[#141413] text-[#F4F2EC]'
                            : 'text-[#141413] hover:bg-[#EAE6DC]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium truncate">
                          {renderIcon(cmd.icon)}
                          <span className="truncate">{cmd.label}</span>
                        </span>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider shrink-0 ${
                            isActive ? 'text-[#E6A48E]' : 'text-[#5A5852]'
                          }`}
                        >
                          {cmd.meta}
                        </span>
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-[#141413]/12 bg-[#EAE6DC]/60 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#5A5852]">
              <span>↑↓ Navigate · ↵ Open</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
