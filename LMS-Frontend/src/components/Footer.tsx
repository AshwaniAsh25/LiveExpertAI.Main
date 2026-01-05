import Logo from "../assets/home/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#AEB0E6] text-white mt-12">
      
      {/* MAIN FOOTER */}
      <div className="px-6 lg:px-10 py-8 grid grid-cols-1 md:grid-cols-5 gap-8">

        {/* BRAND */}
        <div className="md:col-span-2 space-y-3">
          <img src={Logo} className="w-36" />

          <p className="text-xs leading-relaxed max-w-sm opacity-90">
            LiveExpert.ai is the top online tutoring platform for children,
            connecting students with qualified tutors across every school subject.
          </p>

          <div className="text-xs space-y-1 opacity-90">
            <p>📞 +91 8143073515</p>
            <p>✉️ support@liveexpert.ai</p>
            <p>📍 KSR Colony Ameenpur, Hyderabad – 502032</p>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-2 pt-2">
            {["facebook", "twitter", "instagram", "linkedin", "youtube"].map(
              (icon) => (
                <div
                  key={icon}
                  className="w-7 h-7 bg-white/20 rounded-full"
                />
              )
            )}
          </div>
        </div>

        {/* OUR COMPANY */}
        <div>
          <h4 className="text-sm font-semibold mb-3">Our company</h4>
          <ul className="space-y-1 text-xs opacity-90">
            <li>About</li>
            <li>Terms & Conditions</li>
            <li>Find tutor</li>
            <li>FAQs</li>
            <li>How it works</li>
            <li>Blogs</li>
          </ul>
        </div>

        {/* TUTORS NEAR YOU */}
        <div>
          <h4 className="text-sm font-semibold mb-3">Tutors near you</h4>
          <ul className="space-y-1 text-xs opacity-90">
            <li>India</li>
            <li>Afghanistan</li>
            <li>Albania</li>
            <li>Algeria</li>
            <li>American Samoa</li>
            <li>Andorra</li>
            <li>Angola</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-sm font-semibold mb-3">Our services</h4>
          <ul className="space-y-1 text-xs opacity-90">
            <li>Java</li>
            <li>.NET</li>
            <li>Python</li>
            <li>Microsoft Power Platform</li>
            <li>SAP</li>
            <li>Full Stack</li>
            <li>Cloud</li>
            <li>DevOps
</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/20 px-6 lg:px-10 py-3 flex flex-col md:flex-row justify-between items-center text-[11px] opacity-90">
        <p>© 2025 LiveExpert.ai. All rights reserved.</p>

        <div className="flex gap-4 mt-2 md:mt-0">
          <span>Terms & Conditions</span>
          <span>Privacy Policy</span>
        </div>
      </div>

    </footer>
  );
}
