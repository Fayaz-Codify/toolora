import type { SVGAttributes } from 'react';

/** A hex nut with a lit centre. The hexagon follows the current text colour. */
export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 32 32"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M16 4 26.4 10v12L16 28 5.6 22V10Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinejoin="round"
            />
            <circle cx="16" cy="16" r="5" fill="#84cc16" />
        </svg>
    );
}
