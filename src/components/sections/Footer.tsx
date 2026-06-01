export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-gray-200 dark:border-gray-800 mt-10">
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
        © {new Date().getFullYear()} Vansh Sharma. All rights reserved.
      </p>
      <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">
        Built with Next.js, Tailwind CSS, and Framer Motion.
      </p>
    </footer>
  );
}