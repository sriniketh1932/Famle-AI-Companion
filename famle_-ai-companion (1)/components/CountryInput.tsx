import React, { useState, useMemo } from 'react';
import { COUNTRIES } from '../constants';

interface CountryInputProps {
  value: string;
  onChange: (value: string) => void;
}

const CountryInput: React.FC<CountryInputProps> = ({ value, onChange }) => {
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredCountries = useMemo(() => {
    if (!value) return [];
    return COUNTRIES.filter(country =>
      country.toLowerCase().includes(value.toLowerCase())
    ).slice(0, 5); // Show top 5 matches
  }, [value]);

  const handleSelect = (country: string) => {
    onChange(country);
    setShowSuggestions(false);
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 150)} // Delay to allow click
        placeholder="Which country do you live in?"
        className="w-full px-4 py-3 bg-primary-light dark:bg-primary-dark border-2 border-accent-light/50 dark:border-accent-dark/50 rounded-lg text-text-light dark:text-text-dark placeholder-text-light/50 dark:placeholder-text-dark/50 focus:outline-none focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark"
        aria-label="Your Country"
        autoComplete="off"
      />
      {showSuggestions && filteredCountries.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-secondary-light dark:bg-secondary-dark border border-gray-200 dark:border-gray-700 rounded-md shadow-lg max-h-60 overflow-auto">
          {filteredCountries.map(country => (
            <li
              key={country}
              onClick={() => handleSelect(country)}
              className="px-4 py-2 cursor-pointer text-text-light dark:text-text-dark hover:bg-primary-light dark:hover:bg-primary-dark"
            >
              {country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CountryInput;