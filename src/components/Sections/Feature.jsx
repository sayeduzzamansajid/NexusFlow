import FeatureCard from '../common/FeatureCard';
import { featuredData } from '../../data/data';

const Feature = () => {
    return (
        <section id="features" class="py-24 border-b border-neutral-800 bg-black">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* <!-- Section Heading --> */}

                <div class="text-left max-w-2xl space-y-2 mb-16">
                    <div class="text-xs font-mono text-neutral-400 uppercase tracking-widest">[ 01 ] CAPABILITIES</div>
                    <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                        Engineered for velocity, reliability, and scale.
                    </h2>
                    <p class="text-sm sm:text-base text-neutral-400">
                        Everything required to build, orchestrate, and automate mission-critical software workflows.
                    </p>
                </div>

                {/* <!-- Feature Cards Grid (Re-usable Component via Array of Objects) --> */}

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-800 border border-neutral-800 rounded-xl overflow-hidden">

                    {/* <!-- Card  --> */}
                    {featuredData.map((feature) => (
                        <FeatureCard
                            key={feature.id}
                            feature={feature}
                            
                        />
                    ))}

                </div>

            </div>
        </section>
    );
};

export default Feature;