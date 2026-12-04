import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Moon,
  ScrollText,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { getMangaChaptersForBook, type MangaPage } from '../data/mangaChapters';
import { getFormatLabel, type Book } from '../types/library';
import { BookCover } from './BookCover';

interface MangaReaderModalProps {
  book: Book | null;
  onClose: () => void;
}

export function MangaReaderModal({ book, onClose }: MangaReaderModalProps) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [pageIdx, setPageIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'page' | 'scroll'>('page');
  const [readingDir, setReadingDir] = useState<'rtl' | 'ltr'>('rtl');
  const [paperTheme, setPaperTheme] = useState<'manga' | 'night'>('manga');
  const [zoom, setZoom] = useState(100);

  const chapters = useMemo(() => {
    if (!book) return [];
    return getMangaChaptersForBook(book);
  }, [book]);

  useEffect(() => {
    setChapterIdx(0);
    setPageIdx(0);
    setZoom(100);
  }, [book?.id]);

  const activeChapter = chapters[chapterIdx];
  const totalPages = activeChapter?.pages.length || 0;
  const activePage = activeChapter?.pages[pageIdx];

  function handleNextPage() {
    if (!activeChapter) return;
    if (pageIdx < activeChapter.pages.length - 1) {
      setPageIdx((p) => p + 1);
    } else if (chapterIdx < chapters.length - 1) {
      setChapterIdx((c) => c + 1);
      setPageIdx(0);
    }
  }

  function handlePrevPage() {
    if (!activeChapter) return;
    if (pageIdx > 0) {
      setPageIdx((p) => p - 1);
    } else if (chapterIdx > 0) {
      const prevCh = chapters[chapterIdx - 1];
      setChapterIdx((c) => c - 1);
      setPageIdx(Math.max(0, prevCh.pages.length - 1));
    }
  }

  useEffect(() => {
    if (!book) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      } else if (viewMode === 'page') {
        if (e.key === 'ArrowRight') {
          if (readingDir === 'rtl') handlePrevPage();
          else handleNextPage();
        } else if (e.key === 'ArrowLeft') {
          if (readingDir === 'rtl') handleNextPage();
          else handlePrevPage();
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!book || !activeChapter) return null;

  const activeBook = book;
  const isMangaPaper = paperTheme === 'manga';

  function renderMangaPageCanvas(page: MangaPage) {
    const mainPanel = page.panels[1];
    const topPanel = page.panels[0];
    const bottomPanel = page.panels[2];

    return (
      <div
        key={`${activeChapter.number}-${page.pageNumber}`}
        className={`mx-auto rounded-lg border-2 shadow-2xl overflow-hidden transition-colors ${
          isMangaPaper
            ? 'bg-[#faf7f0] border-[#0c182c] text-slate-950'
            : 'bg-[#0c182c] border-slate-700 text-white'
        }`}
        style={{
          maxWidth: `${Math.round((760 * zoom) / 100)}px`,
        }}
      >
        {/* Top Page Margin Header */}
        <div
          className={`px-5 py-2.5 border-b flex items-center justify-between text-[11px] font-mono-num ${
            isMangaPaper
              ? 'border-slate-300 bg-[#f3efe4] text-slate-600'
              : 'border-white/10 bg-[#08111f] text-slate-400'
          }`}
        >
          <span className="truncate font-semibold">
            {activeBook.title.split('—')[0].trim()} · {activeChapter.jpSubtitle}
          </span>
          <span className="shrink-0">
            HAL. {String(page.pageNumber).padStart(2, '0')} /{' '}
            {String(totalPages).padStart(2, '0')}
          </span>
        </div>

        {/* Authentic Manga Panel Grid */}
        <div className="p-4 sm:p-5 space-y-3">
          {/* Panel 1: Establishing Scene & Narration */}
          <div
            className={`relative border-2 overflow-hidden rounded-sm ${
              isMangaPaper ? 'border-slate-950' : 'border-white/25'
            }`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 relative min-h-[150px]">
                <BookCover
                  title={activeBook.title}
                  author={activeBook.author}
                  category={activeBook.category}
                  coverUrl={activeBook.coverUrl}
                  variant="scene"
                  className="w-full h-full min-h-[150px]"
                />
                <div
                  className="absolute inset-0 pointer-events-none opacity-35"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-25deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 10px)',
                  }}
                />
              </div>

              <div
                className={`sm:col-span-7 p-4 flex flex-col justify-between ${
                  isMangaPaper ? 'bg-slate-950 text-white' : 'bg-[#08111f] text-slate-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono-num uppercase tracking-widest text-[#ff7a00]">
                    {activeChapter.title}
                  </span>
                  {topPanel?.sfx && (
                    <span className="font-display text-sm font-bold text-[#ff7a00]">
                      {topPanel.sfx}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed font-medium text-slate-100 my-2">
                  {topPanel?.narration}
                </p>
                <div className="h-px bg-white/15" />
              </div>
            </div>
          </div>

          {/* Panel 2: Main Dialogue & Japanese SFX Focus */}
          <div
            className={`relative border-2 p-5 sm:p-6 overflow-hidden rounded-sm ${
              isMangaPaper
                ? 'border-slate-950 bg-white text-slate-950'
                : 'border-white/25 bg-[#132442] text-white'
            }`}
          >
            {/* Manga Speedlines & Screentone Texture */}
            <div
              className="absolute inset-0 pointer-events-none opacity-15"
              style={{
                backgroundImage: isMangaPaper
                  ? 'radial-gradient(#0c182c 1px, transparent 1px)'
                  : 'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '8px 8px',
              }}
            />

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-3 flex-1">
                {mainPanel?.speaker && (
                  <p className="text-xs font-bold uppercase tracking-wider text-[#ff7a00]">
                    {mainPanel.speaker}
                  </p>
                )}
                {/* Speech Bubble */}
                <div
                  className={`relative p-4 sm:p-5 rounded-2xl border-2 ${
                    isMangaPaper
                      ? 'bg-[#fffdf9] border-slate-950 text-slate-950'
                      : 'bg-[#08111f] border-white/40 text-white'
                  }`}
                >
                  <p className="text-base sm:text-lg font-semibold leading-snug">
                    “{mainPanel?.dialogue}”
                  </p>
                </div>
              </div>

              {mainPanel?.sfx && (
                <div className="sm:w-32 shrink-0 flex flex-col items-center justify-center py-2">
                  <span className="font-display text-2xl sm:text-3xl font-bold tracking-wider text-[#ff7a00] -rotate-6 select-none">
                    {mainPanel.sfx}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Panel 3: Split Closing / Transition Panel */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div
              className={`sm:col-span-8 border-2 p-4 flex items-center justify-between gap-3 rounded-sm ${
                isMangaPaper
                  ? 'border-slate-950 bg-[#f7f3e9] text-slate-800'
                  : 'border-white/25 bg-[#08111f] text-slate-200'
              }`}
            >
              <p className="text-xs sm:text-sm font-medium leading-relaxed">
                {bottomPanel?.narration}
              </p>
              {bottomPanel?.sfx && (
                <span className="font-display text-base font-bold text-[#ff7a00] shrink-0">
                  {bottomPanel.sfx}
                </span>
              )}
            </div>

            <div
              className={`sm:col-span-4 border-2 p-4 flex flex-col justify-center rounded-sm ${
                isMangaPaper
                  ? 'border-slate-950 bg-[#0c182c] text-white'
                  : 'border-white/25 bg-[#ff7a00] text-white'
              }`}
            >
              <p className="text-[10px] font-mono-num uppercase tracking-wider opacity-80">
                Mangaka
              </p>
              <p className="text-xs font-semibold truncate mt-0.5">{activeBook.author}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#060d19]/95 backdrop-blur-sm flex flex-col text-white"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manga-reader-title"
    >
      {/* Reader Top Control Bar */}
      <header className="bg-[#0c182c] border-b border-white/10 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <BookOpen className="w-5 h-5 text-[#ff7a00] shrink-0" />
          <div className="min-w-0">
            <h2
              id="manga-reader-title"
              className="font-display text-base sm:text-lg font-bold uppercase tracking-wide text-white truncate"
            >
              {book.title}
            </h2>
            <p className="text-xs text-slate-400 truncate">
              {getFormatLabel(book.format)} · {book.category} · {book.author}
            </p>
          </div>
        </div>

        {/* Chapter & Reading Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={chapterIdx}
            onChange={(e) => {
              setChapterIdx(Number(e.target.value));
              setPageIdx(0);
            }}
            aria-label="Pilih Chapter"
            className="px-3 py-1.5 text-xs font-medium bg-[#132442] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#ff7a00]"
          >
            {chapters.map((ch, idx) => (
              <option key={ch.number} value={idx}>
                {ch.title}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-[#132442] border border-white/10 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('page')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'page' ? 'bg-[#ff7a00] text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>Halaman</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('scroll')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'scroll' ? 'bg-[#ff7a00] text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>Gulir</span>
            </button>
          </div>

          {viewMode === 'page' && (
            <button
              type="button"
              onClick={() => setReadingDir((d) => (d === 'rtl' ? 'ltr' : 'rtl'))}
              className="px-2.5 py-1.5 text-xs font-medium bg-[#132442] border border-white/15 rounded-lg text-slate-200 hover:border-[#ff7a00] whitespace-nowrap shrink-0"
              title="Ubah arah baca manga"
            >
              {readingDir === 'rtl' ? 'Arah: Kanan → Kiri' : 'Arah: Kiri → Kanan'}
            </button>
          )}

          <div className="hidden sm:flex items-center gap-1 bg-[#132442] border border-white/15 rounded-lg px-2 py-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(80, z - 10))}
              className="p-1 text-slate-300 hover:text-white"
              aria-label="Perkecil halaman"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono-num text-slate-200 w-10 text-center">{zoom}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(130, z + 10))}
              className="p-1 text-slate-300 hover:text-white"
              aria-label="Perbesar halaman"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setPaperTheme((t) => (t === 'manga' ? 'night' : 'manga'))}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-[#132442] border border-white/15 rounded-lg text-slate-200 hover:border-[#ff7a00] whitespace-nowrap shrink-0"
            title="Ganti tema kertas pembaca"
          >
            {isMangaPaper ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{isMangaPaper ? 'Mode Malam' : 'Kertas Manga'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-[#ff7a00] text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" />
            <span>Tutup</span>
          </button>
        </div>
      </header>

      {/* Main Reader Viewport */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
        {viewMode === 'page' && activePage ? (
          <div className="space-y-5">
            {renderMangaPageCanvas(activePage)}
          </div>
        ) : (
          <div className="space-y-6">
            {activeChapter.pages.map((pg) => renderMangaPageCanvas(pg))}
          </div>
        )}
      </div>

      {/* Bottom Reader Navigation Bar */}
      <footer className="bg-[#0c182c] border-t border-white/10 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 shrink-0">
        {viewMode === 'page' ? (
          <>
            <button
              type="button"
              disabled={chapterIdx === 0 && pageIdx === 0}
              onClick={handlePrevPage}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#132442] border border-white/15 rounded-lg hover:border-[#ff7a00] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Halaman Sebelumnya</span>
            </button>

            <div className="flex items-center gap-3 flex-1 max-w-md">
              <span className="text-xs font-mono-num text-slate-300 shrink-0">
                Hal {pageIdx + 1}/{totalPages}
              </span>
              <div className="flex-1 h-1.5 bg-[#132442] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#ff7a00] transition-all duration-200"
                  style={{
                    width: `${Math.round(((pageIdx + 1) / Math.max(1, totalPages)) * 100)}%`,
                  }}
                />
              </div>
              <span className="text-xs font-mono-num text-[#ff7a00] shrink-0">
                Ch. 0{activeChapter.number}
              </span>
            </div>

            <button
              type="button"
              disabled={chapterIdx === chapters.length - 1 && pageIdx === totalPages - 1}
              onClick={handleNextPage}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#ff7a00] hover:bg-[#e56d00] disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {pageIdx === totalPages - 1 && chapterIdx < chapters.length - 1
                  ? `Lanjut Chapter 0${chapterIdx + 2}`
                  : 'Halaman Berikutnya'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <div className="w-full flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={chapterIdx === 0}
              onClick={() => {
                setChapterIdx((c) => Math.max(0, c - 1));
                setPageIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#132442] border border-white/15 rounded-lg hover:border-[#ff7a00] disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Chapter Sebelumnya</span>
            </button>
            <span className="text-xs font-mono-num text-slate-300">
              {activeChapter.title} ({totalPages} halaman)
            </span>
            <button
              type="button"
              disabled={chapterIdx === chapters.length - 1}
              onClick={() => {
                setChapterIdx((c) => Math.min(chapters.length - 1, c + 1));
                setPageIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#ff7a00] hover:bg-[#e56d00] disabled:opacity-40 rounded-lg"
            >
              <span>Chapter Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}
