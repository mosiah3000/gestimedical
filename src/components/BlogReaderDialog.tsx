import React, { useEffect, useRef } from 'react';
import { X, Clock, BookOpen, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { closeBlogModal, openBlogModal } from '../store/uiSlice';

export const BlogReaderDialog: React.FC = () => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef<boolean>(false);
  const dispatch = useAppDispatch();
  const selectedPostId = useAppSelector((state) => state.ui.selectedPostId);

  const currentIndex = BLOG_POSTS.findIndex((p) => p.id === selectedPostId);
  const post = currentIndex >= 0 ? BLOG_POSTS[currentIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (post) {
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [post]);

  // Light dismiss fallback per Modern Web Guidance (pointerdown + pointerup outside rect)
  const isOutside = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  const prevPost =
    currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : BLOG_POSTS[BLOG_POSTS.length - 1];
  const nextPost =
    currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : BLOG_POSTS[0];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="blog-modal-title"
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        dispatch(closeBlogModal());
      }}
      onPointerDown={(e) => {
        if (dialogRef.current) {
          pressedOutsideRef.current = isOutside(e, dialogRef.current);
        }
      }}
      onPointerUp={(e) => {
        if (dialogRef.current && pressedOutsideRef.current && isOutside(e, dialogRef.current)) {
          dialogRef.current.close();
        }
      }}
      className="w-[94vw] max-w-3xl max-h-[88vh] rounded-3xl bg-white text-slate-800 p-0 shadow-2xl border border-sky-100 open:flex open:flex-col overflow-hidden m-auto"
    >
      {post ? (
        <>
          {/* Header Banner */}
          <div className="relative h-52 sm:h-64 w-full shrink-0 overflow-hidden bg-gesti-900">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gesti-950/90 via-gesti-950/35 to-transparent" />

            <form method="dialog" className="absolute top-4 right-4 z-10">
              <button
                type="submit"
                value="close"
                {...({ autofocus: '' } as Record<string, string>)}
                aria-label="Cerrar artículo"
                className="w-10 h-10 rounded-full bg-slate-900/65 hover:bg-slate-900 text-white backdrop-blur-md flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            <div className="absolute bottom-4 left-6 right-6 text-white space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="px-3 py-1 rounded-full bg-gesti-cyan text-white shadow-sm">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm">
                  <BookOpen className="w-3.5 h-3.5" />
                  {post.points.length} puntos clave
                </span>
              </div>
              <h1
                id="blog-modal-title"
                className="font-display text-xl sm:text-2xl md:text-3xl font-bold leading-tight"
              >
                {post.title}
              </h1>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed border-l-4 border-gesti-cyan pl-4 bg-sky-50/60 py-3 pr-4 rounded-r-xl">
              {post.excerpt}
            </p>

            <div className="grid grid-cols-1 gap-4">
              {post.points.map((pt, idx) => (
                <div
                  key={pt.title}
                  className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/75 hover:border-sky-200 transition-colors flex items-start gap-3.5"
                >
                  <div className="w-7 h-7 rounded-full bg-sky-100 text-gesti-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-display font-bold text-slate-900 text-base">
                      {pt.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{pt.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {post.outro ? (
              <div className="p-5 rounded-2xl bg-gradient-to-r from-gesti-900 to-gesti-800 text-sky-50 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">{post.outro}</p>
              </div>
            ) : null}
          </div>

          {/* Modal Footer Navigation */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-4 shrink-0">
            <button
              type="button"
              onClick={() => dispatch(openBlogModal(prevPost.id))}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-gesti-700 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="truncate max-w-[130px] sm:max-w-[200px]">{prevPost.title}</span>
            </button>

            <form method="dialog">
              <button
                type="submit"
                value="close"
                className="px-4 py-2 rounded-xl bg-slate-200/80 hover:bg-slate-300/80 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
              >
                Cerrar
              </button>
            </form>

            <button
              type="button"
              onClick={() => dispatch(openBlogModal(nextPost.id))}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gesti-700 hover:text-gesti-900 transition-colors"
            >
              <span className="truncate max-w-[130px] sm:max-w-[200px]">{nextPost.title}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      ) : null}
    </dialog>
  );
};
