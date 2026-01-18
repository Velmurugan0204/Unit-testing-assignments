import { expect } from 'chai';
import { add, sub, mul, div } from '../src/calculator.js';

describe("Calculator", () => {

  it("adds numbers", () => {
    expect(add(2, 3)).to.equal(5);
  });

  it("subtracts numbers", () => {
    expect(sub(5, 2)).to.equal(3);
  });

  it("multiplies numbers", () => {
    expect(mul(4, 3)).to.equal(12);
  });

  it("divides numbers", () => {
    expect(div(10, 2)).to.equal(5);
  });

  it("throws error on divide by zero", () => {
    expect(() => div(10, 0)).to.throw("Cannot divide by zero");
  });

});
