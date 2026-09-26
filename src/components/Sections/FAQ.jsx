import { useState } from 'react'
import { faqData } from "../../data/data";
import FaqAcordion from "../common/FaqAcordion";

const FAQ = () => {
    const [openId, setOpenId] = useState(null);

    const handleToggle = (id) => {
        setOpenId((prevId) => (prevId === id ? null : id))
    }
    return (
        <section className="py-24 border-b border-neutral-800 bg-black">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* <!-- Section Heading --> */}

                <div className="text-left space-y-2 mb-16">
                    <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">[ 06 ] FAQ</div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                        Frequently Asked Questions
                    </h2>
                </div>

                {/* <!-- FAQ Accordion List (Re-usable Component via Array of Objects) --> */}

                <div className="divide-y divide-neutral-800 border-y border-neutral-800" id="faq-accordion">
                    {
                        faqData.map(q => <FaqAcordion
                            key={q.id}
                            q={q}
                            isOpen={openId === q.id}
                            onToggle={() => handleToggle(q.id)}
                        />)
                    }
                </div>

            </div>
        </section>
    );
};

export default FAQ;