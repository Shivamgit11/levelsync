import React from 'react'

function TabButton({ type, title, disabled,custom }) {
    return (
        <div className='m-1'>
            <button className={`${custom}`} type={"button"} disabled={disabled}>
                {title}
            </button>

        </div>
    )

}

export default TabButton