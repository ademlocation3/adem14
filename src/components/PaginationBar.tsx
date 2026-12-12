import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { LanguageCode } from '../i18n/domainTranslations';

interface PaginationBarProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const PAGINATION_COPY: Record<
  LanguageCode,
  { prev: string; next: string; pageOf: string; totalLabel: string }
> = {
  ar: {
    prev: 'السابق',
    next: 'التالي',
    pageOf: 'صفحة {page} من {total}',
    totalLabel: 'إجمالي {count}',
  },
  fr: {
    prev: 'Précédent',
    next: 'Suivant',
    pageOf: 'Page {page} sur {total}',
    totalLabel: '{count} au total',
  },
  en: {
    prev: 'Previous',
    next: 'Next',
    pageOf: 'Page {page} of {total}',
    totalLabel: '{count} total',
  },
  es: {
    prev: 'Anterior',
    next: 'Siguiente',
    pageOf: 'Página {page} de {total}',
    totalLabel: '{count} en total',
  },
};

export const PaginationBar: React.FC<PaginationBarProps> = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) => {
  const { lang, isRtl } = useLanguage();
  if (totalPages <= 1) return null;

  const copy = PAGINATION_COPY[lang];
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(totalItems, currentPage * pageSize);

  const pageNumbers: number[] = [];
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);
  for (let p = startPage; p <= endPage; p++) {
    pageNumbers.push(p);
  }

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E4DFD5] bg-white px-4 py-3 text-xs">
      <div className="font-mono text-[#5C635C] tabular-nums" dir={isRtl ? 'rtl' : 'ltr'}>
        {lang === 'ar' ? (
          <>
            <span>صفحة </span>
            <span dir="ltr" className="inline-block font-bold">{currentPage}</span>
            <span> من </span>
            <span dir="ltr" className="inline-block font-bold">{totalPages}</span>
          </>
        ) : (
          <span>
            {copy.pageOf
              .replace('{page}', String(currentPage))
              .replace('{total}', String(totalPages))}
          </span>
        )}
        <span className="mx-2 text-[#A39E93]" aria-hidden="true">
          ·
        </span>
        <span dir="ltr" className="inline-block font-semibold">
          {startItem}–{endItem}
        </span>
        <span> / </span>
        {lang === 'ar' ? (
          <>
            <span>إجمالي </span>
            <span dir="ltr" className="inline-block font-bold">{totalItems}</span>
          </>
        ) : (
          <span>
            {copy.totalLabel.replace('{count}', String(totalItems))}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="inline-flex items-center gap-1 rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-1.5 font-medium text-[#1A1D1A] transition-colors hover:border-[#1B4332] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isRtl ? (
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copy.prev}</span>
        </button>

        {startPage > 1 && (
          <>
            <button
              type="button"
              onClick={() => onPageChange(1)}
              className="rounded-md border border-[#D8D2C7] bg-white px-2.5 py-1.5 font-mono text-[#1A1D1A] hover:border-[#1B4332]"
            >
              1
            </button>
            {startPage > 2 && <span className="px-1 text-[#848A84]">…</span>}
          </>
        )}

        {pageNumbers.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            aria-current={p === currentPage ? 'page' : undefined}
            className={`rounded-md border px-2.5 py-1.5 font-mono tabular-nums transition-colors ${
              p === currentPage
                ? 'border-[#1B4332] bg-[#1B4332] font-semibold text-white'
                : 'border-[#D8D2C7] bg-white text-[#1A1D1A] hover:border-[#1B4332]'
            }`}
          >
            {p}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-1 text-[#848A84]">…</span>}
            <button
              type="button"
              onClick={() => onPageChange(totalPages)}
              className="rounded-md border border-[#D8D2C7] bg-white px-2.5 py-1.5 font-mono text-[#1A1D1A] hover:border-[#1B4332]"
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="inline-flex items-center gap-1 rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-2.5 py-1.5 font-medium text-[#1A1D1A] transition-colors hover:border-[#1B4332] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span>{copy.next}</span>
          {isRtl ? (
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};
