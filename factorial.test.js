// Worked Solo. Aloyo Brenda
const chai = require('chai');
const expect = chai.expect;
const Factorial = require('./factorial'); // same folder, adjust path if needed

describe('Factorial Function', function() {

    it('should return 120 for input 5', function() {
        expect(Factorial(5)).to.equal(120);
    });

    it('should return -1 for input -1', function() {
        expect(Factorial(-1)).to.equal(-1);
    });

    it('should return 1 for input 0', function() {
        expect(Factorial(0)).to.equal(1);
    });

});
