import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  BookOpen,
  Clock,
  ChevronDown,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';
import { Reveal } from '../components/MotionPrimitives';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  BlogCategory,
  openBlogModal,
  setBlogCategory,
  setBlogSearchQuery,
  toggleInlinePost,
} from '../store/uiSlice';

const CATEGORIES: BlogCategory[] = [
  'Todos',
  'Maternidad y Bebés',
  'Salud Femenina',
  'Bienestar y Ciencia',
  'Neurología',
];

export const BlogPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeCategory = useAppSelector((state) => state.ui.activeBlogCategory);
  const searchQuery = useAppSelector((state) => state.ui.blogSearchQuery);
  const expandedIds = useAppSelector((state) => state.ui.expandedInlinePostIds);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = activeCategory === 'Todos' || post.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.points.some(
        (pt) =>
          pt.title.toLowerCase().includes(normalizedQuery) ||
          pt.description.toLowerCase().includes(normalizedQuery)
      )
    );
  });

  return (
    <div className="overflow-x-clip">
      {/* ==================== HERO BLOG ==================== */}
      <section className="relative bg-gradient-to-br from-gesti-950 via-gesti-800 to-gesti-cyan text-white pt-16 pb-24 overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-5">
          <Reveal className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold text-sky-100">
            <Sparkles className="w-3.5 h-3.5 text-sky-200" />
            <span>Educación en Salud GestiMedical</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
              Blog de Bienestar y Prevención
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-sky-100/90 text-base sm:text-lg max-w-2xl mx-auto">
              Guías claras, mitos desmentidos por la ciencia y recomendaciones prácticas para el
              cuidado de toda tu familia.
            </p>
          </Reveal>
        </div>

        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg
            viewBox="0 0 1440 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10 sm:h-14"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 36C480 80 960 -5 1440 42V70H0V36Z" fill="#f8fafc" />
          </svg>
        </div>
      </section>

      {/* ==================== FILTERS & SEARCH ==================== */}
      <section className="py-14 lg:py-20 bg-slate-50 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => dispatch(setBlogCategory(category))}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="activeBlogCatPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-gesti-700 to-gesti-cyan"
                      />
                    ) : null}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => dispatch(setBlogSearchQuery(e.target.value))}
                placeholder="Buscar tema, mito o síntoma..."
                aria-label="Buscar artículos en el blog"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:bg-white focus:border-gesti-500 focus:outline-none focus:ring-2 focus:ring-gesti-500/20"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => dispatch(setBlogSearchQuery(''))}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>
          </div>

          {/* Articles Grid */}
          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl bg-white p-12 text-center border border-slate-200/80 space-y-3">
              <p className="font-display text-xl font-bold text-slate-800">
                No encontramos artículos con ese criterio
              </p>
              <p className="text-sm text-slate-500">
                Prueba seleccionando otra categoría o limpiando el término de búsqueda.
              </p>
              <button
                type="button"
                onClick={() => {
                  dispatch(setBlogCategory('Todos'));
                  dispatch(setBlogSearchQuery(''));
                }}
                className="px-5 py-2.5 rounded-xl bg-gesti-700 text-white text-sm font-semibold"
              >
                Mostrar todos los artículos
              </button>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => {
                  const isExpanded = expandedIds.includes(post.id);

                  return (
                    <motion.article
                      layout
                      key={post.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="group rounded-3xl bg-white border border-slate-200/80 hover:border-gesti-300 shadow-card hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
                    >
                      {/* Card Image */}
                      <div
                        onClick={() => dispatch(openBlogModal(post.id))}
                        className="relative h-52 overflow-hidden bg-gesti-900 cursor-pointer"
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gesti-950/75 via-transparent to-transparent" />
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-gesti-800 text-xs font-bold shadow-sm">
                          {post.category}
                        </span>
                        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-sky-100">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readTime}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold">
                            <BookOpen className="w-3.5 h-3.5" />
                            {post.points.length} puntos
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 space-y-4">
                        <h2 className="font-display text-xl font-bold text-slate-900 leading-snug">
                          {post.title}
                        </h2>
                        <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>

                        {/* Optional Inline Preview Accordion */}
                        <AnimatePresence initial={false}>
                          {isExpanded ? (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.28 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3 pb-1 border-t border-slate-100 space-y-2.5 max-h-72 overflow-y-auto pr-1">
                                {post.points.map((pt, i) => (
                                  <div
                                    key={pt.title}
                                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs space-y-1"
                                  >
                                    <p className="font-bold text-slate-900">
                                      {i + 1}. {pt.title}
                                    </p>
                                    <p className="text-slate-600 leading-relaxed">
                                      {pt.description}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>

                        {/* Card Actions */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => dispatch(openBlogModal(post.id))}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 hover:bg-gesti-700 text-gesti-700 hover:text-white text-xs sm:text-sm font-bold transition-colors"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Lectura completa</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => dispatch(toggleInlinePost(post.id))}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 px-2.5 py-2 rounded-lg"
                          >
                            <span>{isExpanded ? 'Ocultar resumen' : 'Vista rápida'}</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};
