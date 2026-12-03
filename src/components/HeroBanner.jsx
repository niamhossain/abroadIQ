const HeroBanner = () => {
    return (
        <div className="hero-content flex-col lg:flex-row mx-1 sm:mx-2 lg:mx-5 bg-accent/40 border-2 border-base-300 rounded-4xl mt-7 sm:mt-28 p-10 sm:p-20">
            <h1 className="text-2xl sm:text-5xl font-bold">Go into the <span className="text-accent-content">COUNTRY</span> that suits your Need!</h1>
            <p className="py-6">
                We Compare costs, visas and earning potential, then see trusted agencies near you so <span className="text-accent-content">YOU DONT HAVE TO!!</span>
            </p>
            <button className="btn btn-neutral">Get Started</button>
        </div>
    );
};

export default HeroBanner;