const socials = ['GitHub', 'Twitter', 'LinkedIn'];

const groups = [
  { title: 'PRODUCT', links: ['Home', 'Technologies', 'Projects'] },
  { title: 'COMPANY', links: ['About', 'Contact', 'Careers'] },
  { title: 'LEGAL', links: ['Privacy Policy', 'Terms of Service'] },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl brand-gradient flex items-center justify-center text-white font-bold">
              DS
            </span>
            <span className="text-lg font-semibold text-gray-800">
              Dev <span className="font-bold text-gray-900">Stack</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-gray-600 max-w-xs">
            Curated tools, technologies, and resources for developers building modern software.
          </p>
          <div className="mt-4 flex gap-4 text-sm text-gray-600">
            {socials.map((s) => (
              <a key={s} href="#" className="hover:text-gray-900">
                {s}
              </a>
            ))}
          </div>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h4 className="text-xs font-bold tracking-wider text-gray-500 mb-4">{g.title}</h4>
            <ul className="space-y-2">
              {g.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-gray-500">
          <p>© 2026 Dev Stack. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-900">Privacy</a>
            <a href="#" className="hover:text-gray-900">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}