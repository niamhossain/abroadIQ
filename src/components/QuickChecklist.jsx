import React, { useState } from 'react';

const QuickChecklist = ({ handleSelect, select }) => {
    return (
        <div className="join rounded-full m-8">
            <button className={`btn join-item p-7 border border-neutral/40 ${select === "Study" ? 'btn-accent bg-accent/20' : 'btn-ghost bg-base-300'}`} onClick={() => handleSelect('Study')}>Study</button>
            <button className={`btn join-item p-7 border border-neutral/40 ${select === "Work" ? 'btn-accent bg-accent/40' : 'btn-ghost bg-base-300'}`} onClick={() => handleSelect('Work')}>Work</button>
        </div>
    );
};

export default QuickChecklist;