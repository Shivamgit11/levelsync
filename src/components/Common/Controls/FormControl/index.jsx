import React from "react";
import SimpleHeading from "../Headings/SimpleHeading";
import SubHeading from "../Headings/SubHeading";
import InputLabel from "../Inputs/InputLabel";
import InputLableAddition from "../Inputs/InputLabelAddition";
import Checkbox from "../CheckBox";
import SelectLabel from "../SelectLabel";
import Radio from "../Radio";
import SimpleFile from "../FileInputs/SimpleFile";
import SearchInput from "../../Controls/SearchInput";
import CustomInputAutocomplete from "../../Other/CustomInputAutocomplete";
import AutoSuggestion from "../../Other/AutoSuggestion";
import DateTimePicker from "../../Other/DateTimePicker";
import CustomInputAutocompleteSelect from "../../Other/CustomInputAutocompleteselect";
// import DateTimePicker from "../../Other/DateTimePicker";
const FormControl = (props) => {
  const { control, ...rest } = props;
  switch (control) {
    case "SimpleHeading":
      return <SimpleHeading {...rest} />;
    case "SubHeading":
      return <SubHeading {...rest} />;
    case "InputLabel":
      return <InputLabel {...rest} />;
    case "InputLabelWithAddition":
      return <InputLableAddition {...rest} />;
    case "InputLabelWithAdditionSelect":
      return <InputLableAddition {...rest} />;
    case "AutoCompleteSelectWithAddition": 
        return <CustomInputAutocompleteSelect {...rest} />
    case "Checkbox":
      return <Checkbox {...rest} />;
    case "Radio":
      return <Radio {...rest} />;
    case "CustomInputAutocomplete":
      return <CustomInputAutocomplete {...rest} />;
    case "DateTimePicker":
      return <DateTimePicker {...rest} />;
    case "AutoSuggestion":
      return <AutoSuggestion {...rest} />;
    case "SelectLabel":
      return <SelectLabel {...rest} />;
    case "Search":
      return <SearchInput {...rest} />;
    case "SimpleFile":
      return <SimpleFile {...rest} />;

    default:
      return null;
  }
};

export default FormControl;
