import { Outlet, ScrollRestoration, useNavigation } from 'react-router'
import Header from '@/components/layout/Header.jsx'
import Footer from '@/components/layout/Footer.jsx'

export default function RootLayout() {
  const navigation = useNavigation()
  const isLoading = navigation.state === 'loading'

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Barre de progression pendant le chargement d'une page */}
      <div
        aria-hidden="true"
        className={`fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-blue transition-transform duration-500 ${
          isLoading ? 'scale-x-75' : 'scale-x-0'
        }`}
      />

      <Header />
      <main id="main" className="flex-1" aria-busy={isLoading}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
