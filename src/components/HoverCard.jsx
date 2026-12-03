// Front is always visible. Back slides open on hover or keyboard focus,
// and stays open on touch screens (no hover there).
const HoverCard = ({ front, back }) => (
    <div
        tabIndex={0}
        className="group card bg-base-100 shadow-sm border-2 border-transparent outline-none transition duration-300
        hover:-translate-y-1 hover:shadow-xl hover:border-primary focus-visible:border-primary"
    >
        <div className="p-5 flex flex-col gap-2">{front}</div>
        <div
            className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300
            group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr]"
        >
            <div className="overflow-hidden">
                <div className="mx-5 mb-5 pt-4 border-t border-base-300 flex flex-col gap-3">{back}</div>
            </div>
        </div>
    </div>
)

export default HoverCard