/**
 * foundry-sparks — a tiny canvas spark burst for the web.
 * One fixed canvas, created on first use and animated only while sparks are alive.
 * Respects prefers-reduced-motion. No dependencies.
 */
export type SparkOptions = {
    /** How many sparks to throw. */
    count?: number;
    /** Upward speed in px/s at desktop scale. */
    lift?: number;
    /** Sideways spread in px/s at desktop scale. */
    spread?: number;
};
export type SparksConfig = {
    /** RGB triplet for the spark body, e.g. "214,255,60". */
    color?: string;
    /** RGB triplet for the hot core. */
    hotColor?: string;
    /** z-index of the fixed canvas. Default 60. */
    zIndex?: number;
    /** Maximum live sparks. Default 500. */
    maxSparks?: number;
};
/** Update the palette or limits. Safe to call before or after the first burst. */
export declare function configureSparks(next: SparksConfig): void;
/** Throw sparks from a point in viewport (client) coordinates. */
export declare function burst(x: number, y: number, { count, lift, spread }?: SparkOptions): void;
/** Throw sparks from a random point along the top edge of an element. */
export declare function burstAlong(el: Element, options?: SparkOptions): void;
