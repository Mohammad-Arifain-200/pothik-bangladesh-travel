import { useEffect, useState } from 'react';
import { PageType, TREK_PACKAGES, TrekPackage } from './data/trekData';
import { AuthUser, Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { PackagesView } from './components/PackagesView';
import { BlogsView } from './components/BlogsView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { LoginView } from './components/LoginView';
import { PackageDetailView } from './components/PackageDetailView';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';

const SESSION_KEY = 'pothik_active_user_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Destinations');
  const [activePackage, setActivePackage] = useState<TrekPackage | null>(null);
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? (JSON.parse(saved) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      else localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const handleNavigate = (page: PageType, categoryTitle?: string) => {
    setActivePackage(null);
    setCurrentPage(page);
    if (categoryTitle) {
      setSelectedCategory(categoryTitle);
    } else if (page === 'packages' && !categoryTitle) {
      setSelectedCategory('All Destinations');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExplorePackage = (pkg: TrekPackage) => {
    setActivePackage(pkg);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTrekSlug = (slug: string) => {
    const found = TREK_PACKAGES.find((p) => p.slug === slug);
    if (found) {
      handleExplorePackage(found);
    }
  };

  const handleLoginSuccess = (loggedInUser: AuthUser) => {
    setUser(loggedInUser);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-white text-slate-900">
      <Navbar
        currentPage={currentPage}
        user={user}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        {activePackage ? (
          <PackageDetailView
            key={activePackage.id}
            pkg={activePackage}
            user={user}
            onBack={() => {
              setActivePackage(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={handleNavigate}
            onSelectPackage={handleExplorePackage}
          />
        ) : (
          <>
            {currentPage === 'home' && (
              <HomeView
                onNavigate={handleNavigate}
                onExplorePackage={handleExplorePackage}
              />
            )}
            {currentPage === 'packages' && (
              <PackagesView
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                onExplorePackage={handleExplorePackage}
                onNavigate={(p) => handleNavigate(p)}
              />
            )}
            {currentPage === 'blogs' && (
              <BlogsView onNavigate={(p) => handleNavigate(p)} />
            )}
            {currentPage === 'about' && (
              <AboutView onNavigate={handleNavigate} />
            )}
            {currentPage === 'contact' && <ContactView />}
            {currentPage === 'login' && (
              <LoginView
                onLoginSuccess={handleLoginSuccess}
                onCancel={() => handleNavigate('home')}
              />
            )}
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectTrekSlug={handleSelectTrekSlug}
      />

      <WhatsAppWidget />
    </div>
  );
}
