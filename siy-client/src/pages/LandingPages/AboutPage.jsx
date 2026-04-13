import Snap1 from '../../assets/pics/Snap1.jpg';
import Snap2 from '../../assets/pics/Snap2.jpg';
import Snap3 from '../../assets/pics/Snap3.jpg';
import Snap4 from '../../assets/pics/Snap4.jpg';
import Race from '../../assets/pics/Race.jpg';
import Button from '../../components/Button';

const AboutPage = () => {
    return (
        <div className="flex w-full flex-col gap-6">
            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                    <div className="rounded-3xl border-2 border-dashed border-zinc-300 bg-zinc-100 p-6">

                        <img className='w-full h-full object-cover' src={Race} alt="Formula 1 Race" />

                    </div>

                    <div>
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                            This is Formula 1 Racing
                        </p>
                        <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
                            Dive into the Full swing of Formula 1 Racing
                        </h1>
                        <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
                            Experience the adrenaline rush of Formula 1 racing, where cutting-edge technology meets unparalleled skill on the track, delivering heart-pounding action and unforgettable moments for fans worldwide.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Button to="/" variant="primary">
                                Back Home
                            </Button>
                            <Button to="/articles">Open Articles</Button>
                        </div>
                    </div>
                </div>
            </section>


            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                        Formula 1 Reaching New Heights
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-zinc-900">News Around the World</h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">150,000+ Fans</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Fans supporting Formula 1 globally online live streams, social media, and forums.
                        </p>
                    </div>

                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">$12M+ Raised Funds</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Formula 1's charitable initiatives and fundraising efforts for various causes.
                        </p>
                    </div>

                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">45+ Countries</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Formula 1's global reach with races held in various countries across different continents.
                        </p>
                    </div>

                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">10+ New Academies</p>
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            Formula 1's commitment to nurturing young talent through the establishment of new racing academies worldwide.
                        </p>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                            Storylines to Follow
                        </p>
                        <h2 className="mt-2 text-2xl font-semibold text-zinc-900">Editor's Choice</h2>

                        <div className="mt-6 space-y-4">
                            <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                                <h3 className="text-lg font-semibold text-zinc-900">New Drama</h3>
                                <p className="mt-3 text-sm leading-6 text-zinc-600">
                                    The latest twists and turns in the world of Formula 1, from unexpected victories to off-track controversies.
                                </p>
                            </article>

                            <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                                <h3 className="text-lg font-semibold text-zinc-900">Great Rivalries</h3>
                                <p className="mt-3 text-sm leading-6 text-zinc-600">
                                    The intense competition between top drivers and teams, fueling the
                                </p>
                            </article>

                            <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                                <h3 className="text-lg font-semibold text-zinc-900">Risky Decisions</h3>
                                <p className="mt-3 text-sm leading-6 text-zinc-600">
                                    The high-stakes choices made by drivers and teams that can make or break their chances in the championship.
                                </p>
                            </article>
                        </div>
                    </div>

                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                            Snaps from the track
                        </p>
                        <div className="mt-5 grid gap-4 sm:grid-cols-2">
                            <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-zinc-200">
                                <img className="w-full h-full object-cover" src={Snap1} alt="Formula 1 Snap" />
                            </div>
                            <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-zinc-200">
                                <img className="w-full h-full object-cover" src={Snap2} alt="Formula 1 Snap" />
                            </div>
                            <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-zinc-200">
                                <img className="w-full h-full object-cover" src={Snap3} alt="Formula 1 Snap" />
                            </div>
                            <div className="flex aspect-square items-center justify-center rounded-[1.25rem] bg-zinc-200">
                                <img className="w-full h-full object-cover" src={Snap4} alt="Formula 1 Snap" />
                            </div>
                        </div>
                        <Button className="mt-5">View Section</Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;


