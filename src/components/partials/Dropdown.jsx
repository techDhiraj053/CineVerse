import React from "react";

const Dropdown = ({ title, options, func }) => {
  return (
    <div className="select w-full sm:w-[280px]">
      <select
        defaultValue="0"
        onChange={func}
        name={`${title}-dropdown`}
        id={`${title}-dropdown`}
        className="text-sm sm:text-base"
      >
        <option value="0" disabled>
          {title}
        </option>

        {options.map((o, i) => (
          <option value={o} key={i}>
            {o.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
