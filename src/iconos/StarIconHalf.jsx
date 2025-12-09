function StarIconHalf(props) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <linearGradient id="half-fill">
            <stop offset="50%" stopColor="#000" /> {/* Mitad llena en negro */}
            <stop offset="50%" stopColor="#d3d3d3" stopOpacity="1" /> {/* Mitad vacía en gris */}
          </linearGradient>
        </defs>
        <polygon 
          fill="url(#half-fill)" 
          stroke="black"  /* Asegura que el borde de la mitad vacía sea negro */
          points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" 
        />
      </svg>
    );
}

export default StarIconHalf;