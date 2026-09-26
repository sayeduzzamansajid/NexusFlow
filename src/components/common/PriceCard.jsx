import check from '../../assets/icons/check.svg';
const PriceCard = ({ plan, isAnnual }) => {
    const {
        name,
        description,
        priceMonthly,
        priceAnnual,
        unit,
        featured,
        popularBadge,
        ctaText,
        ctaLink,
        features
    } = plan
    const price = isAnnual ? priceAnnual : priceMonthly

    if (featured) {
        return (
            <div className="p-8 rounded-xl border-2 border-white bg-[#0a0a0a] flex flex-col justify-between space-y-6 relative shadow-2xl">
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-white">{name}</h3>
                        {popularBadge && (
                            <span className="px-2 py-0.5 text-[10px] font-mono font-bold text-black bg-white rounded">
                                {popularBadge}
                            </span>
                        )}
                    </div>
                    <p className="text-xs text-neutral-400">{description}</p>

                    <div className="flex items-baseline gap-1 font-mono">
                        <span className="text-4xl font-bold text-white pricing-value">
                            {price}
                        </span>
                        {unit && <span className="text-xs text-neutral-500">{unit}</span>}
                    </div>

                    <div className="pt-4 border-t border-neutral-800 space-y-2.5 text-xs text-neutral-200 font-mono">
                        {features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                                <img src={check} alt="check" className="w-3.5 h-3.5 invert" />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <a
                    href={ctaLink}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono font-medium text-black bg-white hover:bg-neutral-200 rounded-lg transition-colors"
                >
                    <span>{ctaText}</span>
                    <img src="/src/assets/icons/arrow-right.svg" alt="" className="w-3.5 h-3.5 invert" />
                </a>
            </div>
        )
    }

    return (
        <div className="p-8 rounded-xl border border-neutral-800 bg-[#0a0a0a] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
                <div>
                    <h3 className="text-base font-bold text-white">{name}</h3>
                    <p className="text-xs text-neutral-400">{description}</p>
                </div>

                <div className="flex items-baseline gap-1 font-mono">
                    <span className="text-4xl font-bold text-white pricing-value">
                        {price}
                    </span>
                    {unit && <span className="text-xs text-neutral-500">{unit}</span>}
                </div>

                <div className="pt-4 border-t border-neutral-900 space-y-2.5 text-xs text-neutral-300 font-mono">
                    {features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                            <img src="src/assets/icons/check.svg" alt="" className="w-3.5 h-3.5 invert" />
                            <span>{feature}</span>
                        </div>
                    ))}
                </div>
            </div>

            <a
                href={ctaLink}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono font-medium text-neutral-300 bg-neutral-900 hover:bg-neutral-800 hover:text-white border border-neutral-800 rounded-lg transition-colors"
            >
                <span>{ctaText}</span>
                <img src="/assets/icons/arrow-right.svg" alt="" className="w-3.5 h-3.5 invert opacity-70" />
            </a>
        </div>
    );
};

export default PriceCard;