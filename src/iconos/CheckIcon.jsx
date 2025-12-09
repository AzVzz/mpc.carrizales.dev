// src/components/iconos/CheckIcon.jsx
import React from 'react';
import PropTypes from 'prop-types';

const CheckIcon = ({ color = 'green', size = 17, ...props }) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: 'inline-block', verticalAlign: 'middle' }}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

CheckIcon.propTypes = {
  color: PropTypes.string,
  size: PropTypes.number,
};

export default CheckIcon;
