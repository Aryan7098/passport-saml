// chai >= 5 is ESM-only, which cannot be `require`d from the CommonJS test
// files on every supported Node.js version. Mocha awaits this ES module before
// loading the spec files, so expose chai for `test/chai.ts` to re-export.
import * as chai from "chai";

globalThis.chai = chai;
