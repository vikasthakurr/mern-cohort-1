const columns = [
  { title: "About", links: ["Contact Us", "About Us", "Careers", "Press"] },
  { title: "Help", links: ["Payments", "Shipping", "Cancellation & Returns", "FAQ"] },
  { title: "Policy", links: ["Return Policy", "Terms of Use", "Security", "Privacy"] },
  { title: "Social", links: ["Facebook", "Twitter", "YouTube", "Instagram"] },
];

const Footer = () => {
  return (
    <footer className="mt-10 bg-[#172337] text-sm text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-5">
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {col.title}
            </h4>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:underline">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Mail Us
          </h4>
          <p className="leading-relaxed">
            WishKart Pvt. Ltd.
            <br />
            support@wishkart.example
          </p>
        </div>
      </div>

      <div className="border-t border-slate-700">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs">
          <span>
            <span className="text-[#ffe500]">★</span> Become a Seller &nbsp;·&nbsp; Advertise
            &nbsp;·&nbsp; Gift Cards
          </span>
          <span>© {new Date().getFullYear()} WishKart.com</span>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
