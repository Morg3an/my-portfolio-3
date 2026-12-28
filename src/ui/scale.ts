// Style files cannot export functions, so these stand apart. street.css.ts and scene.css.ts set the variables.

/** A length in the drawing, where a gate is 300 wide. */
export const px = (length: number) => `calc(var(--u) * ${length})`;

/** The height of the red soil, where the status stands. */
export const soil = 'var(--soil)';
