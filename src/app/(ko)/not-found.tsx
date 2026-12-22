import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-lg text-gray-600 mb-8">
        없는 페이지입니다. 주소가 바뀌었을 수 있습니다.
      </p>
      <Link
        href="/"
        className="px-6 py-2 bg-gray-900 text-white rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
      >
        처음으로
      </Link>
    </div>
  );
}
