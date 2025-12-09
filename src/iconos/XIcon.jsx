// src/components/iconos/XIcon.jsx
import React from 'react';
import PropTypes from 'prop-types';

const XIcon = ({ color = 'red', size = 17, ...props }) => (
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
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

XIcon.propTypes = {
  color: PropTypes.string,
  size: PropTypes.number,
};

export default XIcon;
