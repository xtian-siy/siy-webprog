import { NavLink } from 'react-router-dom';
import logo from '../assets/svg/f1Logo.svg';

const socialLinks = [
    {
        name: 'Facebook',
        href: 'https://www.facebook.com/Formula1',
        path: 'M22 12.06C22 6.505 17.523 2 12 2S2 6.504 2 12.06c0 5.023 3.656 9.185 8.437 9.94v-7.03H7.9v-2.91h2.538V9.844c0-2.521 1.493-3.915 3.778-3.915 1.093 0 2.238.197 2.238.197v2.476h-1.262c-1.242 0-1.628.776-1.628 1.572v1.887h2.773l-.443 2.908h-2.33V22C18.344 21.245 22 17.083 22 12.06'
    },
    {
        name: 'X',
        href: 'https://twitter.com/f1',
        path: 'M17.751 3h3.067l-6.7 7.413L22 20.5h-6.172l-4.833-6.118L5.464 20.5h-3.07l7.167-7.929L2 3h6.328l4.37 5.592zm-1.076 15.723h1.7L7.404 4.683H5.58z'
    },
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/f1/',
        path: 'M7.858 2.07c-1.064.05-1.79.22-2.425.469-.658.256-1.215.6-1.77 1.156a4.9 4.9 0 0 0-1.15 1.773c-.246.637-.413 1.364-.46 2.429-.046 1.066-.057 1.407-.052 4.122s.017 3.056.068 4.123c.051 1.064.22 1.79.47 2.426.256.657.6 1.214 1.156 1.769a4.9 4.9 0 0 0 1.774 1.15c.636.246 1.363.413 2.428.46 1.066.047 1.407.057 4.122.052 2.716-.005 3.056-.017 4.123-.068 1.064-.05 1.79-.221 2.426-.47a4.9 4.9 0 0 0 1.769-1.156 4.9 4.9 0 0 0 1.15-1.774c.246-.636.413-1.363.46-2.427.046-1.067.057-1.408.052-4.123s-.018-3.056-.068-4.122-.221-1.79-.47-2.427a4.9 4.9 0 0 0-1.156-1.769 4.9 4.9 0 0 0-1.774-1.15c-.636-.245-1.363-.413-2.427-.46-1.067-.047-1.407-.057-4.123-.052-2.715.005-3.056.017-4.123.068m.117 18.078c-.975-.043-1.504-.205-1.857-.34-.467-.181-.8-.398-1.152-.746a3.1 3.1 0 0 1-.75-1.148c-.137-.353-.302-.882-.347-1.857-.05-1.054-.061-1.37-.066-4.04s.004-2.986.05-4.041c.042-.974.205-1.504.34-1.857.182-.468.398-.8.747-1.151.35-.351.682-.568 1.148-.75.353-.138.881-.302 1.856-.348 1.055-.05 1.37-.06 4.04-.066 2.67-.005 2.986.004 4.041.05.975.043 1.505.204 1.857.34.467.182.8.397 1.151.747.35.35.568.681.75 1.149.138.351.302.88.348 1.855.05 1.054.061 1.37.066 4.04s-.004 2.986-.05 4.04c-.043.976-.205 1.505-.34 1.859-.181.466-.398.8-.747 1.15-.35.35-.681.569-1.148.75-.352.138-.882.302-1.856.349-1.054.05-1.37.06-4.04.065s-2.986-.005-4.04-.05m8.152-13.492a1.2 1.2 0 1 0 2.4-.006 1.2 1.2 0 0 0-2.4.006M6.865 12.01a5.134 5.134 0 1 0 10.269-.02 5.134 5.134 0 0 0-10.269.02m1.802-.004a3.333 3.333 0 1 1 6.666-.012 3.333 3.333 0 0 1-6.666.012'
    },
    {
        name: 'YouTube',
        href: 'https://www.youtube.com/f1',
        path: 'M19.792 5.415c.86.23 1.54.911 1.771 1.771C21.988 8.752 22 12 22 12s0 3.26-.424 4.814a2.52 2.52 0 0 1-1.771 1.772c-1.553.423-7.805.423-7.805.423s-6.252 0-7.805-.423a2.52 2.52 0 0 1-1.771-1.772C2 15.248 2 12 2 12s0-3.248.41-4.8c.232-.86.912-1.541 1.772-1.772 1.554-.424 7.805-.437 7.805-.437s6.252 0 7.805.424M15.184 12l-5.187 3.004V8.996z'
    }
];

const footerSocialClassName = 'flex h-10 w-10 items-center justify-center rounded-full border-2 border-transparent text-zinc-500 transition hover:border-zinc-900 hover:bg-zinc-50 hover:text-zinc-900';

const Footer = () => {
    return (
        <footer className="border-t-2 border-zinc-100 bg-black/95 backdrop-blur-sm ">
            <div className="mx-auto flex max-w-6xl items-center-safe justify-between gap-4 px-4 py-16 sm:px-6 lg:px-8">

                <NavLink to="/" className="flex items-start gap-3">
                    <div className="space-y-0.5">

                        <img src={logo} alt="Logo" className="h-11 w-15 border-1 bg-zinc-900" />
                    </div>
                </NavLink>


                <nav className="flex items-end gap-2">
                    {socialLinks.map((social) => (
                        <a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={footerSocialClassName}
                            aria-label={social.name}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    fill="currentColor"
                                    d={social.path}
                                    // Handle special fill rules for YouTube if needed
                                    fillRule={social.name === 'YouTube' ? 'evenodd' : 'nonzero'}
                                    clipRule={social.name === 'YouTube' ? 'evenodd' : 'nonzero'}
                                />
                            </svg>
                        </a>
                    ))}
                </nav>

                <p className="text-sm items-end text-zinc-500">
                    © 2003-2026 Formula One World Championship Limited
                </p>

            </div>
        </footer>
    );
};

export default Footer;
