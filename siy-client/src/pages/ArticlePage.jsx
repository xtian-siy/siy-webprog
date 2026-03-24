import Button from '../components/button';
import H1 from '../assets/H1.jpg';
import H2 from '../assets/H2.png';
import H3 from '../assets/H3.jpg';
import H4 from '../assets/H4.jpg';

const ArticlePage = () => {
    return (
        <div className="flex w-full flex-col gap-6">
            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                    Articles
                </p>
                <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
                    2026 Formula 1 Season Preview: Teams, Drivers, and Key Storylines to Watch
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
                    Get ready for an exhilarating 2026 Formula 1 season as teams gear up with new regulations, driver line-up changes, and cutting-edge technology. From the battle for the championship to emerging talents, this season promises high-speed action and unforgettable moments on the track.
                </p>
                <div className="mt-6">
                    <Button to="/">Back Home</Button>
                </div>
            </section>

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                        Featured Articles
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-zinc-900">Formula 1 Guide</h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200">

                            <img src={H1} alt="Article 01" className="h-full w-full object-cover rounded-[1.25rem]" />
                           
                        </div>
        
                        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Article 01
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-zinc-900">Formula 1 Academy</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Read the next generation of Formula 1 stars in the F1 Academy.
                        </p>
                        <Button className="mt-4">Read More</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200">

                         <img src={H2} alt="Article 02" className="h-full w-full object-cover rounded-[1.25rem]" />
                           
                           
                        </div>
                        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Article 02
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-zinc-900">Paddock Club</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Read here on how you can experience the ultimate Formula 1 hospitality with the Paddock Club.
                        </p>
                        <Button className="mt-4">Read More</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200">
                        <img src={H3} alt="Article 03" className="h-full w-full object-cover rounded-[1.25rem]" />
                                
                        </div>

                        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Article 03
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-zinc-900">Formula 1 Merchandise</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Get your hands on the latest Formula 1 merchandise, from team apparel to exclusive collectibles.    
                            </p>
                        <Button className="mt-4">Read More</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200">
                            <img src={H4} alt="Article 04" className="h-full w-full object-cover rounded-[1.25rem]" />
                        </div>
                        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Article 04
                        </p>
                        <h3 className="mt-2 text-lg font-semibold text-zinc-900">Formula 1 x Apple</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Read here on how you can watch the action live, wherever you are.
                        </p>
                        <Button className="mt-4">Read More</Button>
                    </article>
                </div>
            </section>
        </div>
    );
};

export default ArticlePage;