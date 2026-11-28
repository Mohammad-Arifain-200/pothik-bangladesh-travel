import React, { useMemo, useState } from 'react';
import {
  Search,
  BookOpen,
  Clock,
  ArrowRight,
  ArrowLeft,
  Share2,
  Check,
  Mountain,
  Compass,
} from 'lucide-react';
import { BLOG_POSTS, BlogPost, PageType } from '../data/trekData';

interface BlogsViewProps {
  onNavigate: (page: PageType) => void;
}

const BlogCoverGraphic: React.FC<{ post: BlogPost; compact?: boolean }> = ({ post, compact }) => {
  return (
    <div
      className={`relative w-full overflow-hidden bg-slate-900 ${
        compact ? 'h-56' : 'h-72 sm:h-96'
      }`}
    >
      <img
        src={post.image}
        alt={post.title}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-slate-950/35" />

      {/* Branded Editorial Overlay matching video frame */}
      <div className="absolute inset-x-4 top-4 flex items-start justify-between">
        <div className="px-2.5 py-1 rounded-md bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider shadow">
          {post.featured ? 'Featured Article' : post.category}
        </div>
        <span className="text-[11px] font-script text-sky-200 bg-slate-950/50 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-white/15">
          More Trips, Less Drama
        </span>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
        <span className="font-script text-2xl sm:text-4xl font-bold text-white drop-shadow-md">
          Where Every Trail Finds
        </span>
        <span className="font-display text-xl sm:text-3xl font-extrabold text-sky-300 drop-shadow-md">
          the Soul of Bengal
        </span>
      </div>

      <div className="absolute bottom-3 left-4 flex items-center gap-2 text-xs text-white/90">
        <Mountain className="w-3.5 h-3.5 text-sky-400" />
        <span className="font-medium">pothik.bd</span>
      </div>
    </div>
  );
};

export const BlogsView: React.FC<BlogsViewProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | BlogPost['category']>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const catOk = categoryFilter === 'All' || p.category === categoryFilter;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [searchQuery, categoryFilter]);

  const featuredPost = filteredPosts.find((p) => p.featured) || filteredPosts[0];

  const handleShare = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  if (activePost) {
    return (
      <article className="bg-slate-50/50 min-h-screen py-10 sm:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setActivePost(null)}
            className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-sky-600 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </button>

          <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
            <BlogCoverGraphic post={activePost} />

            <div className="p-6 sm:p-10">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 mb-5">
                <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-600 font-semibold">
                  {activePost.category}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {activePost.readTime}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>{activePost.date}</span>
              </div>

              {/* Callout Block */}
              <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-4 sm:p-5 text-sm text-slate-700 italic leading-relaxed mb-8">
                {activePost.callout}
              </div>

              {/* Article Sections */}
              <div className="space-y-8">
                {activePost.sections.map((sec, idx) => (
                  <section key={idx} className="space-y-3">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                      {sec.heading}
                    </h2>
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {sec.bullets && (
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {activePost.faqs && (
                  <section className="space-y-4 pt-4 border-t border-slate-100">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                      Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                      {activePost.faqs.map((item, fIdx) => (
                        <div key={fIdx}>
                          <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                            {item.q}
                          </h3>
                          <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.a}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                <section className="pt-4 border-t border-slate-100">
                  <h2 className="font-display text-xl font-extrabold text-slate-900">
                    Start Your Journey with Pothik
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Explore. Book. Travel. Experience all 8 divisions of Bangladesh with Pothik.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activePost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </section>
              </div>

              {/* Bottom Bar */}
              <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-sky-600 cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span className="text-emerald-600">Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Share this guide with friends</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('packages')}
                  className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Explore Trek Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="bg-slate-50/50 min-h-screen">
      {/* Scenic Travel Journal Hero */}
      <section className="relative bg-slate-950 text-white py-16 sm:py-22 text-center px-4 overflow-hidden">
        <img
          src="/assets/places/tanguar-haor.jpg"
          alt="Tanguar Haor wetlands in Sunamganj, Bangladesh"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/55 to-slate-950/85" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Official Pothik Travel Journal</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight [text-wrap:balance]">
            Trail Stories &amp; <span className="text-sky-400">Travel Guides</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Expert insights, travel guides, trail stories, and preparation tips curated by our
            certified trek leaders and travel experts.
          </p>

          <div className="relative max-w-lg mx-auto mt-7">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles (e.g. Sajek, Keokradong, Bandarban, gear)..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-wrap items-center justify-center gap-2 pb-6 border-b border-slate-200">
          {(['All', 'Guide', 'Stories', 'Gear Tips'] as const).map((tab) => {
            const active = categoryFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setCategoryFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {tab !== 'All' && <Compass className="w-3.5 h-3.5" />}
                <span>{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Article Split Card */}
        {featuredPost && (
          <div className="mt-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <BlogCoverGraphic post={featuredPost} compact />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-600 font-semibold">
                    {featuredPost.category}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-slate-900">
                  {featuredPost.title}
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-sky-50 text-sky-600 font-bold text-xs flex items-center justify-center border border-sky-100">
                    PT
                  </div>
                  <span className="text-xs font-semibold text-slate-800">
                    {featuredPost.author}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(featuredPost)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Read Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Latest Stories & Guides Grid */}
        <div className="mt-12 pb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-xl font-extrabold text-slate-900">
              {categoryFilter === 'All'
                ? 'Latest Stories & Guides'
                : `${categoryFilter} Articles`}
            </h3>
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              {filteredPosts.length} Articles
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => setActivePost(post)}
                className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <BlogCoverGraphic post={post} compact />
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-600 font-semibold">
                        {post.category}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                      {post.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{post.date}</span>
                  <span className="font-bold text-sky-600 inline-flex items-center gap-1">
                    Read {post.category === 'Guide' ? 'Guide' : 'Story'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
