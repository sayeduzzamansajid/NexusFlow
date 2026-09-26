
const FaqAcordion = ({ q }) => {
    return (
        <div className="faq-item py-6 px-3">
            <button className="faq-trigger w-full flex items-center justify-between text-left focus:outline-none" aria-expanded="false">
                <span className="text-base font-semibold text-white">{q.question}</span>
                <img src="assets/icons/chevron-down.svg" alt="Expand" className="faq-icon w-4 h-4 invert opacity-60 transition-transform" />
            </button>
            <div className="faq-content hidden pt-4 text-sm text-neutral-400 leading-relaxed">
                {q.answer}
            </div>
        </div>
    );
};

export default FaqAcordion;