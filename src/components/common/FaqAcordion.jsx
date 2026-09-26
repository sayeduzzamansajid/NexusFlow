import Expand from '../../assets/icons/chevron-down.svg'
const FaqAcordion = ({ q, onToggle, isOpen }) => {
    return (
        <div className="faq-item py-6 px-3">
            <button onClick={onToggle} className="faq-trigger w-full cursor-pointer flex items-center justify-between text-left focus:outline-none" aria-expanded={isOpen}>
                <span className="text-base font-semibold text-white">{q.question}</span>
                <img src={Expand} alt="Expand" className={`faq-icon w-4 h-4 invert opacity-60 transition-transform ${isOpen ? 'rotate-180' : ''
                    }`} />
            </button>
            {isOpen && (
                <div className="faq-content pt-4 text-sm text-neutral-400 leading-relaxed">
                    {q.answer}
                </div>
            )}
        </div>
    );
};

export default FaqAcordion;