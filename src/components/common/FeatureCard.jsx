const FeatureCard = ({ feature }) => {
    const { code, icon, title, description } = feature;
    return (
        <div class="p-8 bg-[#0a0a0a] hover:bg-[#111111] transition-colors group">
            <div class="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white mb-6">
                <img src={icon} alt="" class="w-5 h-5 invert" />
            </div>
            <div class="text-xs font-mono text-neutral-500 mb-1">{code}</div>
            <h3 class="text-lg font-semibold text-white mb-2 group-hover:text-white transition-colors">{title}</h3>
            <p class="text-sm text-neutral-400 leading-relaxed">
                {description}
            </p>
        </div>
    );
};

export default FeatureCard;