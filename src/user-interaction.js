import promptSync from 'prompt-sync';
import { add, sub, mul, div } from './calculator.js';

const prompt = promptSync({ sigint: true });


const a = Number(prompt('Enter first number: '));
const op = prompt('Enter operator (+, -, *, /): ');
const b = Number(prompt('Enter second number: '));


if (Number.isNaN(a) || Number.isNaN(b)) {
  console.log('Invalid numbers entered.');
  process.exit(1);
}

try {
  let result;

  switch (op) {
    case '+':
      result = add(a, b);
      break;
    case '-':
      result = sub(a, b);
      break;
    case '*':
      result = mul(a, b);
      break;
    case '/':
      result = div(a, b);
      break;
    default:
      console.log('Invalid operator. Use +, -, *, or /.');
      process.exit(1);
  }

  console.log('Result:', result);

} catch (e) {
  console.log('Error:', e.message);
  process.exit(1);
}
