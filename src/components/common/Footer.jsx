export default function Footer() {
  return (
    <footer className="w-full py-6">
      <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-base text-white/90">
        <li className="flex items-center gap-2">
          <span className="text-white/60">•</span>
          <a href="#" className="hover:text-white transition">
            MST Scan
          </a>
        </li>

        <li className="flex items-center gap-2">
          <span className="text-white/60">•</span>
          <a href="#" className="hover:text-white transition">
            Terms & Condition
          </a>
        </li>

        <li className="flex items-center gap-2">
          <span className="text-white/60">•</span>
          <a href="#" className="hover:text-white transition">
            Privacy Policies
          </a>
        </li>

        <li className="flex items-center gap-2">
          <span className="text-white/60">•</span>
          <a href="#" className="hover:text-white transition">
            Contact Us
          </a>
        </li>
      </ul>
    </footer>
  );
}
