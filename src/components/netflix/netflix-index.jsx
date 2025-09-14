import './netflix-index.css';
import './netflix-header.jsx';
import './netflix-section.jsx';
import { NetflixHeader } from './netflix-header.jsx';
import { NetflixSection } from './netflix-section.jsx';
import { NetflixMain } from './netflix-main.jsx';
export function NetflixIndex()
{
    return(
        <div className="banner">
            <div className="shade"><div><NetflixHeader/></div>
            <div><NetflixSection/></div></div>
            
        </div>
    )
}