// Replace everything in [square brackets] and each '#' link
const F = {
  tagline: 'Digital invitations made with love',
  email: '[your-email@example.com]',
  phone: '[+91 XXXXX XXXXX]',
  city: '[City, State, India]',
  links: [
    ['Website', '#'],
    ['Instagram', '#'],
    ['WhatsApp', '#'],
    ['Privacy policy', '#'],
    ['Terms of use', '#'],
  ],
}

export default function SiteFooter() {
  return (
    <div className="mdp" role="contentinfo">
      <p className="mdp-brand">MyDearPage</p>
      <p>{F.tagline}</p>
      <div className="mdp-links">
        {F.links.map(([label, url]) => (
          <a key={label} href={url}>{label}</a>
        ))}
      </div>
      <p>{F.email}<br />{F.phone}<br />{F.city}</p>
      <p className="mdp-copy">
        © {new Date().getFullYear()} MyDearPage. All rights reserved.
      </p>
    </div>
  )
}