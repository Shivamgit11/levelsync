import React, { useState, Children, cloneElement, useEffect } from 'react';
import SubTitle from '../Buttons/TabButton';

export function CustomTabs({ children, onChange, activeTab, setActiveTab }) {

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  useEffect(() => {
    onChange && onChange(activeTab);
  }, [activeTab, onChange]);

  return (
    <div className=''>
      <div className="flex items-center">
        {Children.map(children, (child, index) => (
          <div
            className={`mb-[1.25rem]`}
            onClick={() => handleTabClick(index)}
          >
            <SubTitle title={child.props.tabLabel} custom={`${index === activeTab ? 'tab_active_btn' : 'tab_btn'}`} />
          </div>
        ))} 
      </div>
      <div className="custom-tabs-content">
        {Children.map(children, (child, index) => (

          cloneElement(child, { active: index === activeTab })
        ))}
      </div>
    </div>
  );
}

export function CustomTabPanel({ active, children }) {
  return active ? children : null;
}