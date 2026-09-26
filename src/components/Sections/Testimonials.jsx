import { testimonialData } from "../../data/data";
import TestimonialCard from "../common/TestimonialCard";

const Testimonials = () => {
    return (
        <section id="testimonials" class="py-24 border-b border-neutral-800 bg-black">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* <!-- Section Heading --> */}

                <div class="text-left max-w-2xl space-y-2 mb-16">
                    <div class="text-xs font-mono text-neutral-400 uppercase tracking-widest">[ 04 ] CUSTOMERS</div>
                    <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                        Loved by engineers. Trusted by founders.
                    </h2>
                    <p class="text-sm sm:text-base text-neutral-400">
                        How leading technology organizations leverage NexusFlow every single day.
                    </p>
                </div>

                {/* <!-- Testimonials Grid (Re-usable Component via Array of Objects) --> */}

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {
                        testimonialData.map((customer) => <TestimonialCard key={customer.role} customer={customer} />)
                    }

                </div>

            </div>
        </section>
    );
};

export default Testimonials;