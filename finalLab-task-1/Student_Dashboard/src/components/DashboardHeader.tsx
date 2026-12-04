
import PropTypes from "prop-types";

interface DashboardHeaderProps {
    title: string;
    tagline: string;
}

function DashboardHeader({ title, tagline }: DashboardHeaderProps) {
    return (
        <header className="dashboard-header">

            <h1>{title}</h1>
            <p>{tagline}</p>

            <nav>
                <a href="#home">Home</a>
                <a href="#students">Students</a>
                <a href="#courses">Courses</a>
                <a href="#about">About</a>
            </nav>

        </header>
    );
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
};

export default DashboardHeader;
