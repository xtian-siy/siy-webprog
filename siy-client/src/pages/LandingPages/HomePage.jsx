import f1Page from '../../assets/pics/TheHomeStretch.jpg';
import PhFlag from '../../assets/pics/PHFLAG.jpg';
import LdnFlag from '../../assets/pics/LONDONFLAG.png';
import MFlag from '../../assets/pics/Monaco.jpg';
import USAFlag from '../../assets/pics/USA.png';

import Charles from '../../assets/pics/Charles.jpg';
import Lewis from '../../assets/pics/Lewis1.jpg';
import Max from '../../assets/pics/Max.jpg';
import Button from '../../components/Button';

const HomePage = () => {
    return (
        <div className="flex w-full flex-col gap-6">
            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                    <div>
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                            Speed becomes art
                        </p>
                        <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
                            This is Formula 1
                        </h1>
                        <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
                            Discover the art of racing with our Formula 1 machines, showcasing the thrill of speed, precision, and competition in a world where every millisecond matters.
                        </p>
                        <div className="mt-6">
                            <Button to="/about" variant="primary">
                                Learn More
                            </Button>
                        </div>
                    </div>

                    <div className="rounded-3xl border-2 border-dashed border-zinc-300 bg-zinc-100 p-6">


                        <img className='' src={f1Page} alt="WelcomePage" />

                    </div>

                </div>
            </section>

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                        Upcoming Race Events
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-zinc-900">Formula 1 Grand Prix  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">PHILIPPINES </p>
                        <img className="w-13 h-8" src={PhFlag} alt="Philippines Flag" />
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            APRIL 14, 2026
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">LONDON</p>
                        <img className="w-13 h-8" src={LdnFlag} alt="London Flag" />
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc`-500">
                            MAY 12, 2026
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">MONACO  </p>
                        <img className="w-13 h-8" src={MFlag} alt="Monaco Flag" />
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            JUNE 10, 2026
                        </p>
                    </div>
                    <div className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-5">
                        <p className="text-2xl font-bold text-zinc-900">USA</p>
                        <img className="w-13 h-8" src={USAFlag} alt="USA Flag" />
                        <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                            JULY 8, 2026
                        </p>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                        HOME OF THE CHAMPIONS
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-zinc-900">Racers of Formula 1</h2>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200">
                            <img className="w-full h-full object-cover" src={Charles} alt="Charles Leclerc" /></div>
                        <h3 className="mt-4 text-lg font-semibold text-zinc-900">Charles Leclerc</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Charles Marc Hervé Perceval Leclerc is a Monégasque racing driver who competes in Formula One for Ferrari.                        </p>
                        <Button className="mt-4" variant="primary">Get to know him</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200">
                            <img className="w-full h-full object-cover" src={Lewis} alt="Lewis Hamilton" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-zinc-900">Lewis Hamilton</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Sir Lewis Carl Davidson Hamilton is a British racing driver who competes in Formula One for Ferrari.
                        </p>
                        <Button className="mt-4" variant="primary">Get to know him</Button>
                    </article>

                    <article className="rounded-3xl border-2 border-zinc-900 bg-zinc-100 p-4">
                        <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200">
                            <img className="w-full h-full object-cover" src={Max} alt="Max Verstappen" />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-zinc-900">Max Verstappen</h3>
                        <p className="mt-3 text-sm leading-6 text-zinc-600">
                            Max Emilian Verstappen is a Dutch and Belgian racing driver who competes under the Dutch flag in Formula One for Red Bull Racing.
                        </p>
                        <Button className="mt-4" variant="primary">
                            Get to know him
                        </Button>
                    </article>
                </div>
            </section>
        </div>
    );
};

export default HomePage;