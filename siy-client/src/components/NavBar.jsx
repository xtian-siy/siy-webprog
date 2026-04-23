import { NavLink } from 'react-router-dom';
import logo from '../assets/svg/f1Logo.svg';
import LogInButton from '../assets/svg/door-open.svg';

const links = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Articles', to: '/articles' },

];

const navLinkClassName = ({ isActive }) =>
    [
        'rounded-full border-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] transition',
        isActive
            ? 'border-zinc-900 bg-zinc-900 text-zinc-50'
            : 'border-transparent text-zinc-500 hover:border-zinc-900 hover:bg-zinc-50 hover:text-zinc-900',
    ].join(' ');

const NavBar = () => {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-zinc-100 bg-black/95 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
                <NavLink to="/" className="flex items-center gap-3">
                    <div className="space-y-0.5">

                        <img src={logo} alt="Logo" className="h-11 w-15 border-1 bg-zinc-900" />

                    </div>
                </NavLink>

                <nav className="hidden items-center gap-2 md:flex">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.to === '/'}

                            className={navLinkClassName}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>


                <div className='search-box border-2 border-zinc-100 rounded-full px-4 py-2 flex'>
                    <input
                        className='bg-transparent text-white placeholder:text-zinc-400 focus:outline-none'
                        type="text"
                        placeholder='Search'
                    />
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>


                <div className="flex items-center gap-2 md:indent-1">
                    <NavLink to="/dashboard" className={navLinkClassName}>

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 scale-150 text-zinc-100 hover:text-black transition-colors duration-200"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 3h7v7H3V3zm11 0h7v4h-7V3zM3 14h4v7H3v-7zm7 0h11v7H10v-7z"
                            />
                        </svg>

                    </NavLink>
                </div>

                <div className="flex items-center gap-2 md:indent-1">
                    <NavLink to="/auth/signin" className={navLinkClassName}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 scale-150 text-zinc-100 hover:text-black transition-colors duration-200"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                        </svg>
                    </NavLink>
                </div>






            </div>
        </header>
    );
};

export default NavBar;