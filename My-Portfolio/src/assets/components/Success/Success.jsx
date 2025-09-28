import React, { useState } from 'react';
import './Success.css';
import bazar from '../../images/bazar.png';
import rg from '../../images/rg.png';
import wer from '../../images/wer.png';
import wt from '../../images/wt.png';
import bachelor from '../../images/bachelor.png';
import zira from '../../images/zira.png';

const SuccessItem = ({ img, text }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className='success-list-element'>
            <img src={img} alt="" />
            {!expanded && (
                <button onClick={() => setExpanded(true)}>Read more</button>
            )}
            {expanded && <p>{text}</p>}
        </div>
    );
};

const Success = () => {
    return (
        <div id="success" className="success">     
            <h1 className="success-message">Personal & Professional Successes</h1>
            <div className="success-list">
                <SuccessItem img={bazar} text="The Bazaar application, developed for the Software Engineering course, in which I participated in the development process, focusing mainly on the frontend." />
                <SuccessItem img={rg} text="3D model developed for the Computer Graphics course." />
                <SuccessItem img={wer} text="Participated in the World Championship of Educational Robotics held in Shanghai in 2017." />
                <SuccessItem img={wt} text="Application developed in the Web Technologies course using HTML and CSS." />
                <SuccessItem img={bachelor} text="Completed the first cycle of studies with a GPA of 9.50." />
                <SuccessItem img={zira} text="Recipient of the ZIRA Company Scholarship for the 2024/25 academic year." />
            </div>   
        </div>
    );
}
export default Success;
