import "./PinkLoader.scss";

const PinkLoader = () => {
    return (
        <main className="pink-loader" aria-label="Loading">
            <div className="pink-loader__text">
                <span className="pink-loader__word">Loading</span>
                <span className="pink-loader__dots" aria-hidden="true">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                </span>
            </div>
        </main>
    );
};

export default PinkLoader;
