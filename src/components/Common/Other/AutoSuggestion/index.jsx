import React from 'react';
import Select from 'react-select';

export default function Index({ data, updateNameOfChemical, prevalue, disabled }) {


    const onTextChanged = (res) => {
        updateNameOfChemical(res);

    };

    // const formattedPrevalue = prevalue ? { value: prevalue, label: prevalue } : null;

    return (
        <>
            <div className='autosuggest'>
                <Select
                    options={data}
                    onChange={onTextChanged}
                    // isDisabled={disabled}
                    // value={formattedPrevalue}
                // isClearable={true}
                />
            </div>

        </>
    );
}

