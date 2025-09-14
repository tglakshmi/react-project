import './netflix-section.css'
import {NetflixMain} from './netflix-main'
export function NetflixSection()
{
    return(
        <section className="text-white section text-center mt-4">
           <div className="section-title">Unlimited movies, TV <br/>shows, and more</div> 
<div className="section-subtitle">Starts at $7.99. Cancel anytime.</div>
<NetflixMain/>
        </section>
    )
}