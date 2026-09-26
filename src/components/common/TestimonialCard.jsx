const TestimonialCard = ({ customer }) => {
    return (
        <div class="p-6 rounded-xl border border-neutral-800 bg-[#0a0a0a] flex flex-col justify-between space-y-6">
            <p class="text-sm text-neutral-300 leading-relaxed">
                {customer.quote}
            </p>
            <div class="flex items-center gap-3 pt-4 border-t border-neutral-900">
                <img src={`${customer.avatar}`} alt={customer.name} class="w-8 h-8 rounded-full border border-neutral-800" />
                <div>
                    <div class="text-xs font-semibold text-white">{customer.name}</div>
                    <div class="text-[11px] font-mono text-neutral-500">{customer.role}</div>
                </div>
            </div>
        </div>
    );
};

export default TestimonialCard;