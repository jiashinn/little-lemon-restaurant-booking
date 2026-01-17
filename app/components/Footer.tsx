"use client";

export default function Footer() {
  return (
    <footer className=" text-gray-300 py-8 bg-[#495e57]">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 ">
        {/* About / Address */}
        <div>
          <h3 className="text-xl font-bold text-white mb-2">Little Lemon</h3>
          <p>123 Delicious St.</p>
          <p>Foodie City, FC 45678</p>
          <p>Tel: +1 (234) 567-890</p>
        </div>

        {/* Social Media */}
        <div className="flex flex-col items-start md:items-center">
          <h3 className="text-xl font-bold text-white mb-2">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a
              href="https://www.facebook.com"
              className="hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M22 12c0-5.522-4.478-10-10-10S2 6.478 2 12c0 5 3.657 9.128 8.438 9.879v-6.987h-2.54v-2.892h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.196 2.238.196v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.892h-2.33v6.987C18.343 21.128 22 17 22 12z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com"
              className="hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.342 3.608 1.317.975.975 1.255 2.242 1.317 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.342 2.633-1.317 3.608-.975.975-2.242 1.255-3.608 1.317-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.342-3.608-1.317-.975-.975-1.255-2.242-1.317-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.342-2.633 1.317-3.608.975-.975 2.242-1.255 3.608-1.317C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.736 0 8.332.014 7.052.072 5.775.129 4.602.399 3.635 1.366c-.967.967-1.237 2.14-1.294 3.417C2.014 6.668 2 7.072 2 12c0 4.928.014 5.332.072 6.613.057 1.277.327 2.45 1.294 3.417.967.967 2.14 1.237 3.417 1.294C8.668 23.986 9.072 24 12 24s3.332-.014 4.613-.072c1.277-.057 2.45-.327 3.417-1.294.967-.967 1.237-2.14 1.294-3.417C23.986 17.332 24 16.928 24 12s-.014-5.332-.072-6.613c-.057-1.277-.327-2.45-1.294-3.417-.967-.967-2.14-1.237-3.417-1.294C15.332.014 14.928 0 12 0z" />
                <path d="M12 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM18.406 4.594a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
              </svg>
            </a>
            <a
              href="https://www.twitter.com"
              className="hover:text-white transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M23.954 4.569a10 10 0 0 1-2.825.775 4.932 4.932 0 0 0 2.163-2.724 9.86 9.86 0 0 1-3.127 1.195 4.916 4.916 0 0 0-8.38 4.482A13.95 13.95 0 0 1 1.671 3.149a4.822 4.822 0 0 0-.666 2.475 4.92 4.92 0 0 0 2.188 4.096 4.902 4.902 0 0 1-2.229-.616v.062a4.919 4.919 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.224.084 4.928 4.928 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.396 0-.788-.023-1.175-.068a13.945 13.945 0 0 0 7.557 2.212c9.054 0 14.001-7.496 14.001-13.986 0-.21 0-.423-.015-.634A9.936 9.936 0 0 0 24 4.59z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Extra Info / Links */}
        <div className="flex flex-col items-start md:items-end ">
          <h3 className="text-xl font-bold text-white mb-2">Opening Hours</h3>
          <p>Mon – Fri: 10:00 AM – 10:00 PM</p>
          <p>Sat – Sun: 11:00 AM – 11:00 PM</p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm bg-[#495e57]">
        © 2026 Little Lemon. All rights reserved.
      </div>
    </footer>
  );
}
