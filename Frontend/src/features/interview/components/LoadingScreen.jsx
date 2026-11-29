import loadingGif from "../../../assets/interview-loading.gif";
import "./LoadingScreen.scss";

const LoadingScreen = ({
    title = "Generating your interview strategy...",
    subtitle = "AI is analyzing your resume and job description"
}) => {
    return (
        <main className="loading-screen">
            <img
                src={loadingGif}
                alt="Loading interview strategy"
                className="loading-screen__gif"
                width={180}
                height={180}
            />
            <h1 className="loading-screen__title">{title}</h1>
            {subtitle && <p className="loading-screen__subtitle">{subtitle}</p>}
        </main>
    );
};

export default LoadingScreen;
