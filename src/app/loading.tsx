export default function Loading() {
  return (
    <div className="container-site py-32">
      <div className="mx-auto max-w-3xl animate-pulse">
        <div className="h-4 w-24 rounded-full bg-cream-700" />
        <div className="mt-6 h-16 w-3/4 rounded-2xl bg-cream-700" />
        <div className="mt-4 h-16 w-1/2 rounded-2xl bg-cream-700" />
        <div className="mt-8 h-4 w-full rounded-full bg-cream-600" />
        <div className="mt-3 h-4 w-5/6 rounded-full bg-cream-600" />
      </div>
    </div>
  )
}
