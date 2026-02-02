var, let, and const differ mainly in scope, hoisting, and rebinding. var is function-scoped, ignores block scope, can be redeclared, is hoisted and initialized to undefined, and in browsers it attaches to the global object—there is no real equivalent of this behavior in C++. let and const are block-scoped like C++, but unlike C++ they are hoisted without initialization, which creates the Temporal Dead Zone (TDZ): from the start of the scope until the declaration line, accessing them throws a ReferenceError. A key concept is binding, which is the association between a variable name and a value; let allows rebinding, while const prevents rebinding but not mutation, so objects and arrays declared with const can be modified but not reassigned. In loops, let creates a fresh binding per iteration (important for closures), whereas var reuses the same binding. Modern JavaScript practice is to use const by default, let when reassignment is needed, and avoid var except in legacy code.


“Primitive values in JavaScript are immutable and copied by value, meaning assignments and function calls create independent copies of the value. Objects are mutable and copied by reference, so mutations are shared.”


falsy values are : 
false
0
-0
0n
""
null
undefined
NaN
