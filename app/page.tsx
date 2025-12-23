import { Book, List, Brain, Sparkles, Library, Bookmark, ArrowRight, User } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/60 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600 text-white">
              <Library className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-stone-900">BukuGo</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="hidden text-sm font-medium text-stone-600 hover:text-stone-900 sm:block"
            >
              Features
            </a>
            <a
              href="#"
              className="hidden text-sm font-medium text-stone-600 hover:text-stone-900 sm:block"
            >
              Pricing
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              <User className="h-4 w-4" />
              <span>Login</span>
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-stone-900 sm:text-7xl">
              Your digital library, <span className="text-amber-600">reimagined</span> for the modern reader.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-stone-600">
              BukuGo is the elegant, distraction-free home for your book collection. Catalog, track, and discover your next favorite read with a platform built for book lovers.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                className="group flex items-center gap-2 rounded-lg bg-amber-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                Start your collection
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#" className="text-sm font-semibold leading-6 text-stone-900 hover:text-amber-600 transition">
                Learn more <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          
           {/* Abstract Background Element */}
           <div className="absolute top-0 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl" aria-hidden="true">
            <div
              className="aspect-[1155/678] w-[68.125rem] bg-gradient-to-tr from-[#fcd34d] to-[#d97706] opacity-20"
              style={{
                clipPath:
                  'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
            />
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-amber-600">Everything you need</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                A sanctuary for your books
              </p>
              <p className="mt-6 text-lg leading-8 text-stone-600">
                Forget cluttered spreadsheets and complicated apps. BukuGo gives you the essential tools to manage your library with joy and simplicity.
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                 {/* Feature 1 */}
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-stone-900">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600/10">
                        <Book className="h-6 w-6 text-amber-600" aria-hidden="true" />
                    </div>
                    Smart Library
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-stone-600">
                    <p className="flex-auto">Automatically organize your books by genre, author, or reading status. Import your collection in seconds.</p>
                  </dd>
                </div>
                 {/* Feature 2 */}
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-stone-900">
                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600/10">
                        <List className="h-6 w-6 text-amber-600" aria-hidden="true" />
                    </div>
                    Reading Lists
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-stone-600">
                    <p className="flex-auto">Curate custom lists for "Summer Reads," "Favorites," or "To Read Next." Share them with friends easily.</p>
                  </dd>
                </div>
                 {/* Feature 3 */}
                <div className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-stone-900">
                     <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600/10">
                        <Brain className="h-6 w-6 text-amber-600" aria-hidden="true" />
                    </div>
                    Insightful Stats
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-stone-600">
                    <p className="flex-auto">Visualize your reading habits. See how many pages you've read, your favorite genres, and reading streaks.</p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Clean Value Prop Section */}
        <section className="relative isolate overflow-hidden bg-stone-900 py-24 sm:py-32">
           <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:mx-0">
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Rediscover the joy of reading.</h2>
              <p className="mt-6 text-lg leading-8 text-stone-300">
                Join a community of readers who value simplicity and focus. BukuGo helps you spend less time managing and more time reading.
              </p>
            </div>
             <div className="mx-auto mt-10 max-w-2xl lg:mx-0 lg:max-w-none">
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 text-base font-semibold leading-7 text-white sm:grid-cols-2 md:flex lg:gap-x-10">
                <div className="flex gap-x-2 items-center">
                    <Bookmark className="h-5 w-5 text-amber-500" />
                    <span className="text-stone-300">No ads, ever</span>
                </div>
                <div className="flex gap-x-2 items-center">
                    <Sparkles className="h-5 w-5 text-amber-500" />
                     <span className="text-stone-300">Beautifully minimal</span>
                </div>
                <div className="flex gap-x-2 items-center">
                    <Library className="h-5 w-5 text-amber-500" />
                     <span className="text-stone-300">Open source core</span>
                </div>
              </div>
            </div>
           </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white" aria-labelledby="footer-heading">
        <h2 id="footer-heading" className="sr-only">Footer</h2>
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                 <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-amber-600 text-white">
                         <Library className="h-4 w-4" />
                    </div>
                     <p className="text-sm leading-6 text-stone-600">© 2025 BukuGo Inc. All rights reserved.</p>
                 </div>
                <div className="flex gap-x-6">
                    <a href="#" className="text-sm font-semibold leading-6 text-stone-900 hover:text-amber-600">Privacy</a>
                    <a href="#" className="text-sm font-semibold leading-6 text-stone-900 hover:text-amber-600">Terms</a>
                    <a href="#" className="text-sm font-semibold leading-6 text-stone-900 hover:text-amber-600">Twitter</a>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
}
