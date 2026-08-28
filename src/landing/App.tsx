export default function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="w-full max-w-lg text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Boostat
        </p>
        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          UI Library Comparison
        </h1>
        <p className="mb-10 text-base text-gray-600">
          Same screens, same Inter typeface, same data. Different component
          library. Pick a demo to compare.
        </p>

        <div className="flex flex-col gap-4">
          <a
            href="/untitled/"
            className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-gray-800"
          >
            Demo 1: Untitled UI
          </a>
          <a
            href="/hero/"
            className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-4 text-base font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50"
          >
            Demo 2: Hero UI
          </a>
        </div>
      </div>
    </div>
  );
}
