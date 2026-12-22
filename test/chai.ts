import type * as Chai from "chai";

// Populated by `test/chai-setup.mjs`, which mocha loads before the spec files.
const chai = (globalThis as unknown as { chai: typeof Chai }).chai;

export const expect = chai.expect;
