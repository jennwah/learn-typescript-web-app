import { ExplainerStep } from "../components/lesson/ConceptExplainer";
import { Exercise } from "../components/lesson/CodePlayground";
import { QuizQuestion } from "../components/lesson/Quiz";
import { TypeChallengeData } from "../components/lesson/TypeChallenge";
import { BossChallengeData } from "../components/lesson/BossChallenge";

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  explainer: ExplainerStep[];
  exercise: Exercise;
  quiz: QuizQuestion[];
  typeChallenge?: TypeChallengeData;
  bossChallenge?: BossChallengeData;
}

export const lessons: Lesson[] = [
  // ===== MODULE 1: TypeScript Foundations =====
  {
    id: "1-1",
    moduleId: "1",
    title: "What is TypeScript?",
    description: "Type annotations, primitives, any, and unknown",
    explainer: [
      {
        code: `// JavaScript - no type info\nlet name = "Alice";\nname = 42; // No error, but a bug!\n\n// TypeScript - catches errors\nlet name: string = "Alice";\nname = 42; // Error! Type 'number' is not assignable to 'string'`,
        highlight: [6, 7],
        explanation: "TypeScript adds static types to JavaScript. The compiler catches type errors before your code runs, preventing bugs."
      },
      {
        code: `// Primitive types\nlet age: number = 25;\nlet name: string = "Alice";\nlet active: boolean = true;\nlet nothing: null = null;\nlet notDefined: undefined = undefined;`,
        highlight: [2, 3, 4],
        explanation: "TypeScript has the same primitive types as JavaScript: number, string, boolean, null, and undefined. You annotate variables with a colon followed by the type."
      },
      {
        code: `// any - opts out of type checking\nlet risky: any = "hello";\nrisky = 42;        // No error\nrisky.foo.bar;     // No error (but will crash!)\n\n// unknown - safe alternative\nlet safe: unknown = "hello";\nsafe = 42;         // OK\n// safe.foo;       // Error! Must check type first\nif (typeof safe === "string") {\n  console.log(safe.toUpperCase()); // OK!\n}`,
        highlight: [7, 10, 11],
        explanation: "'any' disables type checking - avoid it! 'unknown' is the safe alternative: you can assign anything to it, but must check the type before using it."
      }
    ],
    exercise: {
      id: "ex-1-1",
      instructions: "Declare three variables with proper type annotations: a 'username' of type string, an 'age' of type number, and an 'isStudent' of type boolean.",
      startingCode: `// TODO: Declare 'username' as a string\n\n// TODO: Declare 'age' as a number\n\n// TODO: Declare 'isStudent' as a boolean\n`,
      validation: [
        { pattern: "username\\s*:\\s*string", message: "Declare 'username' with type 'string'" },
        { pattern: "age\\s*:\\s*number", message: "Declare 'age' with type 'number'" },
        { pattern: "isStudent\\s*:\\s*boolean", message: "Declare 'isStudent' with type 'boolean'" }
      ],
      hint: "Use the syntax: let variableName: type = value;",
      solution: `let username: string = "Alice";\nlet age: number = 25;\nlet isStudent: boolean = true;`
    },
    quiz: [
      { question: "What does TypeScript add to JavaScript?", options: ["Runtime performance", "Static type checking", "New data structures", "Async support"], correctIndex: 1, explanation: "TypeScript adds static type checking that catches errors at compile time, before your code runs." },
      { question: "Which type should you avoid using?", options: ["unknown", "string", "any", "number"], correctIndex: 2, explanation: "'any' disables type checking entirely. Use 'unknown' instead when the type is truly not known." },
      { question: "What is the correct type annotation syntax?", options: ["let x string = 'hi'", "let x: string = 'hi'", "let string x = 'hi'", "let x = string('hi')"], correctIndex: 1, explanation: "TypeScript uses a colon after the variable name to annotate its type: let x: string = 'hi'" }
    ],
    typeChallenge: {
      id: "tc-1-1",
      description: "Fill in the correct types for each variable.",
      codeTemplate: `let greeting: ___TYPE1___ = "Hello";\nlet count: ___TYPE2___ = 42;\nlet isValid: ___TYPE3___ = true;`,
      blanks: [
        { placeholder: "___TYPE1___", answer: "string", hint: "What type is a text value?" },
        { placeholder: "___TYPE2___", answer: "number", hint: "What type is 42?" },
        { placeholder: "___TYPE3___", answer: "boolean", hint: "What type is true/false?" }
      ]
    }
  },
  {
    id: "1-2",
    moduleId: "1",
    title: "Arrays & Tuples",
    description: "Typed arrays and fixed-length tuples",
    explainer: [
      {
        code: `// Typed arrays\nlet numbers: number[] = [1, 2, 3];\nlet names: string[] = ["Alice", "Bob"];\n\n// Alternative syntax\nlet scores: Array<number> = [95, 87, 92];`,
        highlight: [2, 3],
        explanation: "Arrays in TypeScript are typed. Use type[] or Array<type> syntax. All elements must match the declared type."
      },
      {
        code: `// Tuples - fixed length, specific types per position\nlet person: [string, number] = ["Alice", 30];\n\n// Each position has its own type\nlet record: [number, string, boolean] = [1, "active", true];\n\n// Access is type-safe\nperson[0].toUpperCase(); // OK - string method\nperson[1].toFixed(2);    // OK - number method`,
        highlight: [2, 5],
        explanation: "Tuples are arrays with a fixed number of elements where each position has a specific type. They're great for returning multiple values."
      },
      {
        code: `// Readonly arrays\nconst colors: readonly string[] = ["red", "green"];\n// colors.push("blue"); // Error! readonly\n\n// Readonly tuples\nconst point: readonly [number, number] = [10, 20];\n// point[0] = 5; // Error! readonly`,
        highlight: [2, 6],
        explanation: "Add 'readonly' to prevent modifications to arrays and tuples after creation."
      }
    ],
    exercise: {
      id: "ex-1-2",
      instructions: "Create a typed array of numbers called 'scores' and a tuple called 'userInfo' with a string (name) and number (age).",
      startingCode: `// TODO: Create a 'scores' array of numbers with values [95, 87, 92]\n\n// TODO: Create a 'userInfo' tuple of [string, number]\n`,
      validation: [
        { pattern: "scores\\s*:\\s*number\\[\\]", message: "Declare 'scores' as number[]" },
        { pattern: "userInfo\\s*:\\s*\\[string,\\s*number\\]", message: "Declare 'userInfo' as [string, number]" }
      ],
      hint: "Tuple syntax: let x: [type1, type2] = [val1, val2];",
      solution: `let scores: number[] = [95, 87, 92];\nlet userInfo: [string, number] = ["Alice", 30];`
    },
    quiz: [
      { question: "How do you type an array of strings?", options: ["string{}", "string[]", "[string]", "Array(string)"], correctIndex: 1, explanation: "Use string[] or Array<string> to declare an array of strings." },
      { question: "What is a tuple?", options: ["A dynamic array", "An array with fixed length and typed positions", "A readonly array", "A set of unique values"], correctIndex: 1, explanation: "Tuples have fixed length with specific types at each position." },
      { question: "What does 'readonly' do on an array?", options: ["Makes it faster", "Prevents modifications", "Makes it optional", "Converts to tuple"], correctIndex: 1, explanation: "'readonly' prevents push, pop, and other mutations on arrays." }
    ]
  },
  {
    id: "1-3",
    moduleId: "1",
    title: "Objects & Type Aliases",
    description: "Object types, the type keyword, optional and readonly properties",
    explainer: [
      {
        code: `// Object type annotation\nlet user: { name: string; age: number } = {\n  name: "Alice",\n  age: 30\n};\n\n// Optional properties with ?\nlet config: { theme: string; debug?: boolean } = {\n  theme: "dark"\n  // debug is optional, so we can omit it\n};`,
        highlight: [2, 8],
        explanation: "Object types list each property and its type. Use '?' after the property name to make it optional."
      },
      {
        code: `// Type alias - reusable type\ntype User = {\n  name: string;\n  age: number;\n  email?: string;\n};\n\nlet alice: User = { name: "Alice", age: 30 };\nlet bob: User = { name: "Bob", age: 25, email: "bob@test.com" };`,
        highlight: [2, 3, 4, 5, 6],
        explanation: "Use 'type' to create a named alias for any type. This makes your code reusable and self-documenting."
      },
      {
        code: `// Readonly properties\ntype Config = {\n  readonly apiKey: string;\n  readonly baseUrl: string;\n  timeout: number;\n};\n\nconst config: Config = {\n  apiKey: "abc123",\n  baseUrl: "https://api.example.com",\n  timeout: 5000\n};\n\nconfig.timeout = 3000;  // OK\n// config.apiKey = "new"; // Error! readonly`,
        highlight: [3, 4],
        explanation: "Mark properties as 'readonly' to prevent them from being changed after object creation."
      }
    ],
    exercise: {
      id: "ex-1-3",
      instructions: "Create a type alias called 'Product' with properties: name (string), price (number), and an optional description (string).",
      startingCode: `// TODO: Create a type alias 'Product'\n\n\n// TODO: Create a product object using the type\n`,
      validation: [
        { pattern: "type\\s+Product\\s*=", message: "Create a type alias called 'Product'" },
        { pattern: "name\\s*:\\s*string", message: "Add a 'name' property of type string" },
        { pattern: "price\\s*:\\s*number", message: "Add a 'price' property of type number" },
        { pattern: "description\\?\\s*:\\s*string", message: "Add an optional 'description' property" }
      ],
      hint: "Use the 'type' keyword and '?' for optional properties.",
      solution: `type Product = {\n  name: string;\n  price: number;\n  description?: string;\n};\n\nconst laptop: Product = { name: "Laptop", price: 999 };`
    },
    quiz: [
      { question: "How do you make a property optional?", options: ["Add 'optional' keyword", "Add '?' after property name", "Use undefined type", "Wrap in Maybe<>"], correctIndex: 1, explanation: "Add '?' after the property name: { prop?: type }" },
      { question: "What keyword creates a type alias?", options: ["interface", "type", "alias", "define"], correctIndex: 1, explanation: "The 'type' keyword creates a type alias: type Name = { ... }" },
      { question: "What does 'readonly' prevent?", options: ["Reading the property", "Reassigning the property", "Deleting the property", "Accessing the property"], correctIndex: 1, explanation: "'readonly' prevents reassignment of a property after initialization." }
    ],
    typeChallenge: {
      id: "tc-1-3",
      description: "Fill in the correct modifiers for the type.",
      codeTemplate: `type Settings = {\n  ___MOD1___ theme: string;\n  language: string;\n  notifications___MOD2___ boolean;\n};`,
      blanks: [
        { placeholder: "___MOD1___", answer: "readonly", hint: "What keyword prevents reassignment?" },
        { placeholder: "___MOD2___", answer: "?:", hint: "How do you make a property optional?" }
      ]
    }
  },
  {
    id: "1-4",
    moduleId: "1",
    title: "Union & Intersection Types",
    description: "Combining types with unions and intersections",
    explainer: [
      {
        code: `// Union types - value can be ONE of several types\nlet id: string | number = "abc";\nid = 123; // Also valid\n\n// Literal types - exact values\ntype Direction = "north" | "south" | "east" | "west";\nlet heading: Direction = "north";\n// heading = "up"; // Error! Not in the union`,
        highlight: [2, 6],
        explanation: "Union types use '|' to allow a value to be one of several types. Literal types restrict values to specific strings or numbers."
      },
      {
        code: `// Discriminated unions - powerful pattern!\ntype Success = { status: "success"; data: string };\ntype Error = { status: "error"; message: string };\ntype Result = Success | Error;\n\nfunction handle(result: Result) {\n  if (result.status === "success") {\n    console.log(result.data);    // TS knows it's Success\n  } else {\n    console.log(result.message); // TS knows it's Error\n  }\n}`,
        highlight: [2, 3, 4, 7],
        explanation: "Discriminated unions use a common property (like 'status') to tell types apart. TypeScript narrows the type automatically based on the discriminant."
      },
      {
        code: `// Intersection types - combine multiple types\ntype HasName = { name: string };\ntype HasAge = { age: number };\ntype Person = HasName & HasAge;\n\n// Person must have BOTH name AND age\nconst alice: Person = { name: "Alice", age: 30 };`,
        highlight: [4],
        explanation: "Intersection types use '&' to combine types. The result must satisfy ALL combined types simultaneously."
      }
    ],
    exercise: {
      id: "ex-1-4",
      instructions: "Create a union type 'Status' with literal values 'loading', 'success', and 'error'. Then create an intersection type 'Employee' from 'HasName' and 'HasRole'.",
      startingCode: `// TODO: Create union type 'Status' with "loading" | "success" | "error"\n\ntype HasName = { name: string };\ntype HasRole = { role: string };\n\n// TODO: Create intersection type 'Employee' using HasName & HasRole\n`,
      validation: [
        { pattern: "type\\s+Status\\s*=", message: "Create a type alias called 'Status'" },
        { pattern: "\"loading\"\\s*\\|\\s*\"success\"\\s*\\|\\s*\"error\"", message: "Status should be a union of 'loading' | 'success' | 'error'" },
        { pattern: "type\\s+Employee\\s*=\\s*HasName\\s*&\\s*HasRole", message: "Create Employee as HasName & HasRole" }
      ],
      hint: "Union: type A = 'x' | 'y'; Intersection: type B = X & Y;",
      solution: `type Status = "loading" | "success" | "error";\n\ntype HasName = { name: string };\ntype HasRole = { role: string };\n\ntype Employee = HasName & HasRole;`
    },
    quiz: [
      { question: "What does the '|' operator mean in types?", options: ["AND - must be all types", "OR - can be any one type", "NOT - excludes a type", "XOR - exactly one type"], correctIndex: 1, explanation: "The '|' creates a union type where the value can be any one of the listed types." },
      { question: "What does the '&' operator mean in types?", options: ["OR - one of the types", "AND - must satisfy all types", "NOT - excludes a type", "Optional - may have properties"], correctIndex: 1, explanation: "The '&' creates an intersection type that must satisfy all combined types." },
      { question: "What is a discriminated union?", options: ["A union with no shared properties", "A union with a common discriminant property", "An intersection of unions", "A generic union"], correctIndex: 1, explanation: "Discriminated unions have a shared literal property that lets TypeScript narrow to the specific variant." }
    ]
  },
  {
    id: "1-5",
    moduleId: "1",
    title: "Type Narrowing & Guards",
    description: "typeof, in, instanceof, and custom type guards",
    explainer: [
      {
        code: `// typeof narrowing\nfunction format(value: string | number): string {\n  if (typeof value === "string") {\n    return value.toUpperCase(); // TS knows: string\n  }\n  return value.toFixed(2); // TS knows: number\n}`,
        highlight: [3, 4, 6],
        explanation: "TypeScript 'narrows' the type inside conditional blocks. After typeof === 'string', TS knows the variable is a string."
      },
      {
        code: `// 'in' operator narrowing\ntype Fish = { swim: () => void };\ntype Bird = { fly: () => void };\n\nfunction move(animal: Fish | Bird) {\n  if ("swim" in animal) {\n    animal.swim(); // TS knows: Fish\n  } else {\n    animal.fly();  // TS knows: Bird\n  }\n}`,
        highlight: [6, 7],
        explanation: "The 'in' operator checks if a property exists and narrows the type accordingly."
      },
      {
        code: `// Custom type guard with 'is'\nfunction isString(value: unknown): value is string {\n  return typeof value === "string";\n}\n\nfunction process(input: unknown) {\n  if (isString(input)) {\n    console.log(input.toUpperCase()); // TS knows: string!\n  }\n}`,
        highlight: [2, 7, 8],
        explanation: "Custom type guards use 'value is Type' as the return type. When the function returns true, TypeScript narrows the type."
      }
    ],
    exercise: {
      id: "ex-1-5",
      instructions: "Write a function 'describe' that takes a value of type string | number. If it's a string, return its length. If it's a number, return it doubled.",
      startingCode: `// TODO: Write function 'describe' with parameter type string | number\nfunction describe(value) {\n  // TODO: Use typeof to check if string -> return value.length\n  // TODO: Otherwise return value * 2\n}`,
      validation: [
        { pattern: "value\\s*:\\s*string\\s*\\|\\s*number", message: "Parameter should be typed as string | number" },
        { pattern: "typeof\\s+value\\s*===\\s*['\"]string['\"]", message: "Use typeof to check for string" },
        { pattern: "value\\.length", message: "Return value.length for strings" },
        { pattern: "value\\s*\\*\\s*2", message: "Return value * 2 for numbers" }
      ],
      hint: "Use typeof value === 'string' to narrow the type.",
      solution: `function describe(value: string | number) {\n  if (typeof value === "string") {\n    return value.length;\n  }\n  return value * 2;\n}`
    },
    quiz: [
      { question: "Which operator narrows types by checking property existence?", options: ["typeof", "instanceof", "in", "as"], correctIndex: 2, explanation: "The 'in' operator checks if a property exists on an object and narrows accordingly." },
      { question: "What is the return type of a custom type guard?", options: ["boolean", "value is Type", "Type | false", "guard<Type>"], correctIndex: 1, explanation: "Custom type guards use 'paramName is Type' as their return type annotation." },
      { question: "What does 'typeof x === \"number\"' narrow x to?", options: ["any", "unknown", "number", "string | number"], correctIndex: 2, explanation: "After typeof x === 'number', TypeScript narrows x to the number type." }
    ],
    typeChallenge: {
      id: "tc-1-5",
      description: "Fill in the type guard return type.",
      codeTemplate: `function isNumber(val: unknown): ___GUARD___ {\n  return typeof val === "number";\n}`,
      blanks: [
        { placeholder: "___GUARD___", answer: "val is number", hint: "Custom type guard syntax: param is Type" }
      ]
    },
    bossChallenge: {
      moduleId: "1",
      title: "The Type Guardian",
      description: "Create a type-safe shape area calculator using discriminated unions and type narrowing!",
      steps: [
        {
          instructions: "Step 1: Define a Circle type with kind 'circle' and radius property, and a Rectangle type with kind 'rectangle' and width/height properties.",
          startingCode: `// Define Circle and Rectangle types\ntype Circle = {\n  // TODO: add kind and radius\n};\n\ntype Rectangle = {\n  // TODO: add kind and width, height\n};`,
          validation: [
            { pattern: "kind\\s*:\\s*['\"]circle['\"]", message: "Circle needs kind: 'circle'" },
            { pattern: "radius\\s*:\\s*number", message: "Circle needs radius: number" },
            { pattern: "kind\\s*:\\s*['\"]rectangle['\"]", message: "Rectangle needs kind: 'rectangle'" },
            { pattern: "width\\s*:\\s*number", message: "Rectangle needs width: number" }
          ]
        },
        {
          instructions: "Step 2: Create a Shape union type and write a getArea function using type narrowing.",
          startingCode: `// TODO: Create union type Shape = Circle | Rectangle\n\n// TODO: Write getArea function using shape.kind to narrow\nfunction getArea(shape: Shape): number {\n  // Use if/switch on shape.kind\n}`,
          validation: [
            { pattern: "type\\s+Shape\\s*=\\s*Circle\\s*\\|\\s*Rectangle", message: "Create Shape = Circle | Rectangle" },
            { pattern: "shape\\.kind", message: "Use shape.kind to narrow the type" },
            { pattern: "Math\\.PI|3\\.14", message: "Calculate circle area with PI * r^2" }
          ]
        }
      ]
    }
  },

  // ===== MODULE 2: Functions & Interfaces =====
  {
    id: "2-1",
    moduleId: "2",
    title: "Function Types",
    description: "Parameter types, return types, void, and never",
    explainer: [
      {
        code: `// Typed parameters and return type\nfunction add(a: number, b: number): number {\n  return a + b;\n}\n\n// Arrow function with types\nconst multiply = (a: number, b: number): number => a * b;`,
        highlight: [2, 7],
        explanation: "Annotate function parameters with types after each param name, and the return type after the parameter list."
      },
      {
        code: `// void - function returns nothing\nfunction log(message: string): void {\n  console.log(message);\n}\n\n// never - function never returns\nfunction throwError(msg: string): never {\n  throw new Error(msg);\n}\n\nfunction infinite(): never {\n  while (true) {}\n}`,
        highlight: [2, 7, 11],
        explanation: "'void' means the function doesn't return a value. 'never' means the function never completes (throws or loops forever)."
      },
      {
        code: `// Optional and default parameters\nfunction greet(name: string, greeting?: string): string {\n  return \`\${greeting ?? "Hello"}, \${name}!\`;\n}\n\nfunction createUser(name: string, role: string = "user") {\n  return { name, role };\n}`,
        highlight: [2, 6],
        explanation: "Use '?' for optional params and '=' for default values. Optional params must come after required ones."
      }
    ],
    exercise: {
      id: "ex-2-1",
      instructions: "Write a function 'calculateArea' that takes width (number) and height (number) and returns a number. Also write a 'logResult' function that takes a string and returns void.",
      startingCode: `// TODO: Write calculateArea function\n\n// TODO: Write logResult function that returns void\n`,
      validation: [
        { pattern: "function\\s+calculateArea\\s*\\(", message: "Define a function called 'calculateArea'" },
        { pattern: "width\\s*:\\s*number", message: "width should be typed as number" },
        { pattern: "height\\s*:\\s*number", message: "height should be typed as number" },
        { pattern: ":\\s*number\\s*\\{", message: "Return type should be number" },
        { pattern: "function\\s+logResult", message: "Define a function called 'logResult'" },
        { pattern: ":\\s*void", message: "logResult should return void" }
      ],
      hint: "function name(param: type): returnType { ... }",
      solution: `function calculateArea(width: number, height: number): number {\n  return width * height;\n}\n\nfunction logResult(message: string): void {\n  console.log(message);\n}`
    },
    quiz: [
      { question: "What does 'void' mean as a return type?", options: ["Returns null", "Returns undefined", "Returns nothing meaningful", "Function never completes"], correctIndex: 2, explanation: "'void' indicates the function doesn't return a meaningful value." },
      { question: "When should you use 'never' return type?", options: ["When returning null", "When the function never completes normally", "When the return type is unknown", "Always"], correctIndex: 1, explanation: "'never' is for functions that throw errors or run infinite loops." },
      { question: "Where do optional parameters go?", options: ["First", "Anywhere", "After required parameters", "They can't exist"], correctIndex: 2, explanation: "Optional parameters must come after all required parameters." }
    ]
  },
  {
    id: "2-2",
    moduleId: "2",
    title: "Function Overloads",
    description: "Multiple function signatures for different input/output types",
    explainer: [
      {
        code: `// Function overloads\nfunction format(value: string): string;\nfunction format(value: number): string;\nfunction format(value: string | number): string {\n  if (typeof value === "string") {\n    return value.toUpperCase();\n  }\n  return value.toFixed(2);\n}`,
        highlight: [2, 3, 4],
        explanation: "Function overloads let you define multiple call signatures. The implementation signature must be compatible with all overload signatures."
      },
      {
        code: `// Overloads with different return types\nfunction parse(input: string): number;\nfunction parse(input: number): string;\nfunction parse(input: string | number): number | string {\n  if (typeof input === "string") return parseInt(input);\n  return input.toString();\n}\n\nconst num = parse("42");  // TypeScript knows: number\nconst str = parse(42);     // TypeScript knows: string`,
        highlight: [2, 3, 9, 10],
        explanation: "Overloads can have different return types per signature. TypeScript picks the right return type based on the argument type."
      },
      {
        code: `// When to use overloads vs unions\n// Prefer unions when possible:\nfunction simple(x: string | number): string {\n  return String(x);\n}\n\n// Use overloads when return type depends on input:\nfunction getId(type: "string"): string;\nfunction getId(type: "number"): number;\nfunction getId(type: "string" | "number"): string | number {\n  return type === "string" ? "abc" : 123;\n}`,
        highlight: [3, 8, 9],
        explanation: "Use overloads only when the return type varies based on input. If all variants return the same type, a simple union parameter is cleaner."
      }
    ],
    exercise: {
      id: "ex-2-2",
      instructions: "Create function overloads for 'double': when given a string it returns a repeated string, when given a number it returns the number times 2.",
      startingCode: `// TODO: Add overload signature for string input\n// TODO: Add overload signature for number input\n// TODO: Write the implementation\nfunction double(value: string | number): string | number {\n  if (typeof value === "string") return value + value;\n  return value * 2;\n}`,
      validation: [
        { pattern: "function\\s+double\\s*\\(\\s*value\\s*:\\s*string\\s*\\)\\s*:\\s*string", message: "Add string overload: double(value: string): string" },
        { pattern: "function\\s+double\\s*\\(\\s*value\\s*:\\s*number\\s*\\)\\s*:\\s*number", message: "Add number overload: double(value: number): number" }
      ],
      hint: "Write the overload signatures (without body) before the implementation.",
      solution: `function double(value: string): string;\nfunction double(value: number): number;\nfunction double(value: string | number): string | number {\n  if (typeof value === "string") return value + value;\n  return value * 2;\n}`
    },
    quiz: [
      { question: "How many overload signatures can a function have?", options: ["Only 1", "Only 2", "Up to 5", "As many as needed"], correctIndex: 3, explanation: "You can have as many overload signatures as you need." },
      { question: "Which signature contains the function body?", options: ["First overload", "Last overload", "Implementation signature", "All of them"], correctIndex: 2, explanation: "Only the implementation signature (the last one) has the function body." },
      { question: "When should you prefer unions over overloads?", options: ["Always", "When return type doesn't depend on input", "Never", "When there are 2+ params"], correctIndex: 1, explanation: "If the return type is the same regardless of input, a union parameter is simpler." }
    ],
    typeChallenge: {
      id: "tc-2-2",
      description: "Fill in the overload return types.",
      codeTemplate: `function stringify(value: number): ___RET1___;\nfunction stringify(value: boolean): ___RET2___;\nfunction stringify(value: number | boolean): string {\n  return String(value);\n}`,
      blanks: [
        { placeholder: "___RET1___", answer: "string", hint: "What type does String(number) return?" },
        { placeholder: "___RET2___", answer: "string", hint: "What type does String(boolean) return?" }
      ]
    }
  },
  {
    id: "2-3",
    moduleId: "2",
    title: "Interfaces",
    description: "Defining, extending, and implementing interfaces",
    explainer: [
      {
        code: `// Defining an interface\ninterface User {\n  name: string;\n  age: number;\n  email?: string;\n}\n\nconst user: User = { name: "Alice", age: 30 };`,
        highlight: [2, 3, 4, 5],
        explanation: "Interfaces define the shape of objects. They look similar to type aliases but have some unique features."
      },
      {
        code: `// Extending interfaces\ninterface Animal {\n  name: string;\n}\n\ninterface Dog extends Animal {\n  breed: string;\n  bark(): void;\n}\n\nconst dog: Dog = {\n  name: "Rex",\n  breed: "Labrador",\n  bark() { console.log("Woof!"); }\n};`,
        highlight: [6],
        explanation: "Interfaces can extend other interfaces, inheriting all their properties and adding new ones."
      },
      {
        code: `// Multiple inheritance\ninterface Printable {\n  print(): void;\n}\n\ninterface Loggable {\n  log(): void;\n}\n\ninterface Document extends Printable, Loggable {\n  title: string;\n}\n\n// Document has print(), log(), AND title`,
        highlight: [10],
        explanation: "Interfaces can extend multiple other interfaces, combining all their properties."
      }
    ],
    exercise: {
      id: "ex-2-3",
      instructions: "Create an interface 'Vehicle' with make (string) and year (number). Then create interface 'Car' that extends Vehicle and adds model (string).",
      startingCode: `// TODO: Create Vehicle interface\n\n// TODO: Create Car interface extending Vehicle\n`,
      validation: [
        { pattern: "interface\\s+Vehicle", message: "Define an interface called 'Vehicle'" },
        { pattern: "make\\s*:\\s*string", message: "Vehicle needs make: string" },
        { pattern: "year\\s*:\\s*number", message: "Vehicle needs year: number" },
        { pattern: "interface\\s+Car\\s+extends\\s+Vehicle", message: "Car should extend Vehicle" },
        { pattern: "model\\s*:\\s*string", message: "Car needs model: string" }
      ],
      hint: "Use 'interface Name extends Other { ... }'",
      solution: `interface Vehicle {\n  make: string;\n  year: number;\n}\n\ninterface Car extends Vehicle {\n  model: string;\n}`
    },
    quiz: [
      { question: "Can interfaces extend multiple interfaces?", options: ["No", "Yes, with comma separation", "Yes, but only 2", "Only with '&'"], correctIndex: 1, explanation: "Interfaces can extend multiple interfaces: interface A extends B, C { }" },
      { question: "What keyword is used to create an interface?", options: ["type", "interface", "struct", "class"], correctIndex: 1, explanation: "Use the 'interface' keyword to define an interface." },
      { question: "What does extending an interface do?", options: ["Copies it", "Inherits properties and allows adding new ones", "Creates a union", "Makes it readonly"], correctIndex: 1, explanation: "Extending inherits all properties from the parent and lets you add new ones." }
    ]
  },
  {
    id: "2-4",
    moduleId: "2",
    title: "Interface vs Type",
    description: "When to use each and declaration merging",
    explainer: [
      {
        code: `// Both can describe object shapes\ninterface UserI {\n  name: string;\n  age: number;\n}\n\ntype UserT = {\n  name: string;\n  age: number;\n};`,
        highlight: [2, 7],
        explanation: "Both interface and type can describe object shapes. They're interchangeable for basic object types."
      },
      {
        code: `// Only type can do:\ntype ID = string | number;          // unions\ntype Pair = [string, number];       // tuples\ntype StringOrNull = string | null;  // union with null\n\n// Only interface can do:\ninterface Window {\n  title: string;\n}\ninterface Window {\n  count: number;\n}\n// Window now has both title AND count (declaration merging)`,
        highlight: [2, 3, 10, 11, 12],
        explanation: "Types can represent unions, tuples, and primitives. Interfaces support declaration merging - declaring the same interface twice merges them."
      },
      {
        code: `// Rule of thumb:\n// - Use 'interface' for objects and classes\n// - Use 'type' for unions, tuples, and utility types\n\ninterface ApiResponse {\n  data: unknown;\n  status: number;\n}\n\ntype Status = "loading" | "success" | "error";\ntype Pair<T> = [T, T];`,
        highlight: [5, 10, 11],
        explanation: "General advice: use interface for object shapes (especially public APIs) and type for everything else."
      }
    ],
    exercise: {
      id: "ex-2-4",
      instructions: "Create an interface 'Animal' with name property, then declare it again to add 'age' (declaration merging). Create a type alias 'Result' as a union of 'success' | 'failure'.",
      startingCode: `// TODO: Create interface Animal with name: string\n\n// TODO: Declaration merge - add age: number to Animal\n\n// TODO: Create type Result = "success" | "failure"\n`,
      validation: [
        { pattern: "interface\\s+Animal[\\s\\S]*name\\s*:\\s*string", message: "Create interface Animal with name: string" },
        { pattern: "interface\\s+Animal[\\s\\S]*age\\s*:\\s*number", message: "Declare Animal again with age: number" },
        { pattern: "type\\s+Result\\s*=\\s*['\"]success['\"]\\s*\\|\\s*['\"]failure['\"]", message: "Create type Result = 'success' | 'failure'" }
      ],
      hint: "Just write 'interface Animal' twice - TypeScript merges them!",
      solution: `interface Animal {\n  name: string;\n}\n\ninterface Animal {\n  age: number;\n}\n\ntype Result = "success" | "failure";`
    },
    quiz: [
      { question: "Which feature is unique to interfaces?", options: ["Union types", "Declaration merging", "Tuples", "Intersection types"], correctIndex: 1, explanation: "Only interfaces support declaration merging - declaring the same name twice merges them." },
      { question: "Which can define a union type?", options: ["Only interface", "Only type", "Both", "Neither"], correctIndex: 1, explanation: "Only type aliases can define union types: type X = A | B" },
      { question: "What happens when you declare an interface twice?", options: ["Error", "Second overwrites first", "They merge together", "Only first is used"], correctIndex: 2, explanation: "Both declarations merge, combining all properties." }
    ],
    typeChallenge: {
      id: "tc-2-4",
      description: "Choose 'interface' or 'type' for each scenario.",
      codeTemplate: `// Object shape for a public API\n___KEYWORD1___ ApiResponse {\n  data: unknown;\n  status: number;\n}\n\n// Union of string literals\n___KEYWORD2___ Theme = "light" | "dark";`,
      blanks: [
        { placeholder: "___KEYWORD1___", answer: "interface", hint: "Which keyword is preferred for object shapes?" },
        { placeholder: "___KEYWORD2___", answer: "type", hint: "Which keyword supports union types?" }
      ]
    }
  },
  {
    id: "2-5",
    moduleId: "2",
    title: "Enums & Const Assertions",
    description: "Enums, const enums, and as const",
    explainer: [
      {
        code: `// Numeric enum\nenum Direction {\n  Up,     // 0\n  Down,   // 1\n  Left,   // 2\n  Right   // 3\n}\n\nlet dir: Direction = Direction.Up;\nconsole.log(dir); // 0`,
        highlight: [2, 3, 4, 5, 6],
        explanation: "Enums define a set of named constants. By default they're numeric, starting from 0."
      },
      {
        code: `// String enum\nenum Color {\n  Red = "RED",\n  Green = "GREEN",\n  Blue = "BLUE"\n}\n\nlet color: Color = Color.Red;\nconsole.log(color); // "RED"`,
        highlight: [3, 4, 5],
        explanation: "String enums have explicit string values. They're more readable in logs and debugging."
      },
      {
        code: `// const assertion - alternative to enums\nconst DIRECTIONS = {\n  Up: "UP",\n  Down: "DOWN",\n  Left: "LEFT",\n  Right: "RIGHT"\n} as const;\n\n// Type is readonly and literal\ntype Direction = typeof DIRECTIONS[keyof typeof DIRECTIONS];\n// = "UP" | "DOWN" | "LEFT" | "RIGHT"`,
        highlight: [7, 10],
        explanation: "'as const' creates a deeply readonly object with literal types. Combined with typeof, it's a lightweight alternative to enums."
      }
    ],
    exercise: {
      id: "ex-2-5",
      instructions: "Create a string enum 'HttpStatus' with Ok = 'OK', NotFound = 'NOT_FOUND', and Error = 'ERROR'. Then create a const object 'ROLES' with admin and user values using 'as const'.",
      startingCode: `// TODO: Create string enum HttpStatus\n\n// TODO: Create const ROLES object with as const\n`,
      validation: [
        { pattern: "enum\\s+HttpStatus", message: "Create an enum called HttpStatus" },
        { pattern: "Ok\\s*=\\s*['\"]OK['\"]", message: "Add Ok = 'OK'" },
        { pattern: "NotFound\\s*=\\s*['\"]NOT_FOUND['\"]", message: "Add NotFound = 'NOT_FOUND'" },
        { pattern: "as\\s+const", message: "Use 'as const' on the ROLES object" }
      ],
      hint: "enum Name { Key = 'value' } and const obj = { ... } as const;",
      solution: `enum HttpStatus {\n  Ok = "OK",\n  NotFound = "NOT_FOUND",\n  Error = "ERROR"\n}\n\nconst ROLES = {\n  admin: "ADMIN",\n  user: "USER"\n} as const;`
    },
    quiz: [
      { question: "What value does the first numeric enum member get?", options: ["1", "0", "undefined", "null"], correctIndex: 1, explanation: "Numeric enums start at 0 by default." },
      { question: "What does 'as const' do?", options: ["Creates an enum", "Makes values readonly and literal", "Converts to string", "Creates a class"], correctIndex: 1, explanation: "'as const' makes the object readonly with literal (exact) types." },
      { question: "Which is a benefit of string enums over numeric?", options: ["Smaller bundle", "More readable at runtime", "Faster performance", "Auto-incrementing"], correctIndex: 1, explanation: "String enums show meaningful values in logs and debugging, unlike numeric enums." }
    ],
    bossChallenge: {
      moduleId: "2",
      title: "The Interface Architect",
      description: "Design a type-safe API response system using interfaces and enums!",
      steps: [
        {
          instructions: "Step 1: Create a string enum 'StatusCode' with Success = 'SUCCESS', Error = 'ERROR', Loading = 'LOADING'.",
          startingCode: `// Create the StatusCode enum\n`,
          validation: [
            { pattern: "enum\\s+StatusCode", message: "Create enum StatusCode" },
            { pattern: "Success\\s*=\\s*['\"]SUCCESS['\"]", message: "Add Success = 'SUCCESS'" },
            { pattern: "Error\\s*=\\s*['\"]ERROR['\"]", message: "Add Error = 'ERROR'" }
          ]
        },
        {
          instructions: "Step 2: Create an interface 'ApiResponse' with status (StatusCode), data (unknown), and optional message (string).",
          startingCode: `// Create the ApiResponse interface\ninterface ApiResponse {\n  // TODO: add properties\n}`,
          validation: [
            { pattern: "status\\s*:\\s*StatusCode", message: "Add status: StatusCode" },
            { pattern: "data\\s*:\\s*unknown", message: "Add data: unknown" },
            { pattern: "message\\?\\s*:\\s*string", message: "Add optional message: string" }
          ]
        }
      ]
    }
  },

  // ===== MODULE 3: Generics =====
  {
    id: "3-1",
    moduleId: "3",
    title: "Generic Functions",
    description: "Type parameters, inference, and multiple type params",
    explainer: [
      {
        code: `// Without generics - loses type info\nfunction first(arr: any[]): any {\n  return arr[0];\n}\nconst val = first([1, 2, 3]); // type: any 😢\n\n// With generics - preserves type\nfunction firstG<T>(arr: T[]): T {\n  return arr[0];\n}\nconst num = firstG([1, 2, 3]);    // type: number 🎉\nconst str = firstG(["a", "b"]);   // type: string 🎉`,
        highlight: [8, 11, 12],
        explanation: "Generics use <T> as a type parameter. TypeScript infers T from the argument, preserving type information through the function."
      },
      {
        code: `// Multiple type parameters\nfunction pair<A, B>(first: A, second: B): [A, B] {\n  return [first, second];\n}\n\nconst p = pair("hello", 42);\n// type: [string, number]`,
        highlight: [2, 6],
        explanation: "Functions can have multiple type parameters. TypeScript infers each independently."
      },
      {
        code: `// Explicit type arguments\nfunction identity<T>(value: T): T {\n  return value;\n}\n\n// Inferred\nconst a = identity(42);        // T = number\n\n// Explicit\nconst b = identity<string>("hello"); // T = string`,
        highlight: [7, 10],
        explanation: "TypeScript usually infers generics automatically, but you can specify them explicitly with function<Type>(arg)."
      }
    ],
    exercise: {
      id: "ex-3-1",
      instructions: "Write a generic function 'wrap' that takes a value of type T and returns it wrapped in an array [T].",
      startingCode: `// TODO: Write generic function 'wrap'\n// It should take a value of any type and return it in an array\n`,
      validation: [
        { pattern: "function\\s+wrap\\s*<\\s*T\\s*>", message: "Use <T> generic type parameter" },
        { pattern: "value\\s*:\\s*T", message: "Parameter should be of type T" },
        { pattern: ":\\s*T\\[\\]", message: "Return type should be T[]" }
      ],
      hint: "function name<T>(param: T): T[] { return [param]; }",
      solution: `function wrap<T>(value: T): T[] {\n  return [value];\n}`
    },
    quiz: [
      { question: "What does <T> represent?", options: ["A specific type", "A type parameter (placeholder)", "The 'any' type", "A template"], correctIndex: 1, explanation: "<T> is a type parameter - a placeholder that gets filled in when the function is called." },
      { question: "How does TypeScript determine T?", options: ["Always requires explicit type", "Infers from arguments", "Defaults to any", "Random selection"], correctIndex: 1, explanation: "TypeScript infers T from the types of arguments passed to the function." },
      { question: "Can you have multiple type parameters?", options: ["No, only one", "Yes, like <A, B, C>", "Only with classes", "Only 2 max"], correctIndex: 1, explanation: "You can have as many type parameters as needed: <A, B, C, ...>" }
    ],
    typeChallenge: {
      id: "tc-3-1",
      description: "Fill in the generic types.",
      codeTemplate: `function swap<___T1___, ___T2___>(a: A, b: B): [B, A] {\n  return [b, a];\n}`,
      blanks: [
        { placeholder: "___T1___", answer: "A", hint: "First type parameter" },
        { placeholder: "___T2___", answer: "B", hint: "Second type parameter" }
      ]
    }
  },
  {
    id: "3-2",
    moduleId: "3",
    title: "Generic Interfaces & Types",
    description: "Applying generics to interfaces and type aliases",
    explainer: [
      {
        code: `// Generic interface\ninterface Box<T> {\n  value: T;\n  label: string;\n}\n\nconst numBox: Box<number> = { value: 42, label: "count" };\nconst strBox: Box<string> = { value: "hi", label: "greeting" };`,
        highlight: [2, 7, 8],
        explanation: "Interfaces can have type parameters too. You specify the concrete type when using the interface."
      },
      {
        code: `// Generic type alias\ntype Result<T> = {\n  success: boolean;\n  data: T;\n  error?: string;\n};\n\ntype UserResult = Result<{ name: string; age: number }>;\ntype NumberResult = Result<number>;`,
        highlight: [2, 8, 9],
        explanation: "Type aliases work with generics just like interfaces. Create reusable patterns that work with any data type."
      },
      {
        code: `// Generic with defaults\ninterface ApiResponse<T = unknown> {\n  status: number;\n  data: T;\n}\n\n// No type arg needed - defaults to unknown\nconst resp: ApiResponse = { status: 200, data: "anything" };\n\n// Or specify explicitly\nconst userResp: ApiResponse<User> = { status: 200, data: user };`,
        highlight: [2, 8, 11],
        explanation: "Generic types can have default values. If no type argument is provided, the default is used."
      }
    ],
    exercise: {
      id: "ex-3-2",
      instructions: "Create a generic interface 'Container<T>' with a 'value' property of type T and a 'isEmpty' method returning boolean.",
      startingCode: `// TODO: Create generic interface Container<T>\n`,
      validation: [
        { pattern: "interface\\s+Container\\s*<\\s*T\\s*>", message: "Create interface Container<T>" },
        { pattern: "value\\s*:\\s*T", message: "Add value property of type T" },
        { pattern: "isEmpty\\s*\\(\\s*\\)\\s*:\\s*boolean", message: "Add isEmpty() method returning boolean" }
      ],
      hint: "interface Name<T> { prop: T; method(): ReturnType; }",
      solution: `interface Container<T> {\n  value: T;\n  isEmpty(): boolean;\n}`
    },
    quiz: [
      { question: "How do you create a generic interface?", options: ["interface<T> Name", "interface Name<T>", "interface Name(T)", "generic interface Name"], correctIndex: 1, explanation: "Put the type parameter after the name: interface Name<T> { ... }" },
      { question: "Can generic types have default type parameters?", options: ["No", "Yes, with = syntax", "Only interfaces", "Only type aliases"], correctIndex: 1, explanation: "Use = for defaults: interface Box<T = string> { value: T; }" },
      { question: "What's the benefit of generic types?", options: ["Faster runtime", "Reusable type-safe patterns", "Smaller bundle", "Simpler syntax"], correctIndex: 1, explanation: "Generics let you create reusable types that work with many different data types while maintaining type safety." }
    ]
  },
  {
    id: "3-3",
    moduleId: "3",
    title: "Generic Constraints",
    description: "Constraining type parameters with extends and keyof",
    explainer: [
      {
        code: `// Unconstrained - too permissive\nfunction getLength<T>(item: T): number {\n  // return item.length; // Error! T might not have length\n}\n\n// Constrained with extends\nfunction getLength<T extends { length: number }>(item: T): number {\n  return item.length; // OK! T must have length\n}\n\ngetLength("hello");   // OK: string has length\ngetLength([1, 2, 3]); // OK: array has length\n// getLength(42);     // Error: number has no length`,
        highlight: [7, 8],
        explanation: "Use 'extends' to constrain what types T can be. Here T must have a 'length' property."
      },
      {
        code: `// keyof constraint\nfunction getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\n\nconst user = { name: "Alice", age: 30 };\ngetProperty(user, "name"); // OK, returns string\ngetProperty(user, "age");  // OK, returns number\n// getProperty(user, "foo"); // Error! "foo" not in keyof user`,
        highlight: [2, 7, 8],
        explanation: "'keyof T' gives you a union of all property names of T. Constraining K extends keyof T ensures you only use valid property names."
      },
      {
        code: `// Multiple constraints\ninterface HasId {\n  id: number;\n}\ninterface HasName {\n  name: string;\n}\n\nfunction displayEntity<T extends HasId & HasName>(entity: T): string {\n  return \`#\${entity.id}: \${entity.name}\`;\n}`,
        highlight: [9],
        explanation: "Combine constraints with & (intersection). Here T must have both id and name properties."
      }
    ],
    exercise: {
      id: "ex-3-3",
      instructions: "Write a generic function 'pluck' that takes an array of objects and a key, and returns an array of values for that key. Use keyof constraint.",
      startingCode: `// TODO: Write function pluck<T, K extends keyof T>(items: T[], key: K): T[K][]\n`,
      validation: [
        { pattern: "function\\s+pluck\\s*<", message: "Create a generic function 'pluck'" },
        { pattern: "K\\s+extends\\s+keyof\\s+T", message: "K should extend keyof T" },
        { pattern: "items\\s*:\\s*T\\[\\]", message: "First param should be T[]" },
        { pattern: "key\\s*:\\s*K", message: "Second param should be K" }
      ],
      hint: "function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] { return items.map(item => item[key]); }",
      solution: `function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {\n  return items.map(item => item[key]);\n}`
    },
    quiz: [
      { question: "What does 'T extends X' mean in generics?", options: ["T equals X", "T inherits from X", "T must satisfy the shape of X", "T replaces X"], correctIndex: 2, explanation: "'T extends X' means T must be assignable to X - it must have at least the properties X requires." },
      { question: "What does 'keyof T' produce?", options: ["All values of T", "A union of property names of T", "The type of T", "A new object"], correctIndex: 1, explanation: "'keyof T' creates a union type of all property name strings/symbols of T." },
      { question: "What is T[K] when K extends keyof T?", options: ["Always string", "The type of property K on T", "An array", "undefined"], correctIndex: 1, explanation: "T[K] is an indexed access type - it gives you the type of property K on type T." }
    ],
    typeChallenge: {
      id: "tc-3-3",
      description: "Fill in the constraint.",
      codeTemplate: `function longest<T extends ___CONSTRAINT___>(a: T, b: T): T {\n  return a.length >= b.length ? a : b;\n}`,
      blanks: [
        { placeholder: "___CONSTRAINT___", answer: "{ length: number }", hint: "What shape must T have?" }
      ]
    }
  },
  {
    id: "3-4",
    moduleId: "3",
    title: "Utility Types",
    description: "Partial, Pick, Omit, Record, Required, and more",
    explainer: [
      {
        code: `interface User {\n  name: string;\n  age: number;\n  email: string;\n}\n\n// Partial - all properties optional\ntype PartialUser = Partial<User>;\n// { name?: string; age?: number; email?: string }\n\n// Required - all properties required\ntype RequiredUser = Required<PartialUser>;\n// back to { name: string; age: number; email: string }`,
        highlight: [8, 12],
        explanation: "Partial<T> makes all properties optional. Required<T> makes all properties required. Great for update operations."
      },
      {
        code: `// Pick - select specific properties\ntype UserPreview = Pick<User, "name" | "age">;\n// { name: string; age: number }\n\n// Omit - remove specific properties\ntype UserWithoutEmail = Omit<User, "email">;\n// { name: string; age: number }`,
        highlight: [2, 6],
        explanation: "Pick<T, Keys> creates a type with only the selected properties. Omit<T, Keys> creates a type without the specified properties."
      },
      {
        code: `// Record - define key-value pairs\ntype Scores = Record<string, number>;\nconst scores: Scores = { math: 95, english: 87 };\n\n// Readonly - all properties readonly\ntype FrozenUser = Readonly<User>;\nconst user: FrozenUser = { name: "Alice", age: 30, email: "a@b.com" };\n// user.name = "Bob"; // Error! readonly`,
        highlight: [2, 6],
        explanation: "Record<Keys, Value> creates an object type with specified key and value types. Readonly<T> makes all properties readonly."
      }
    ],
    exercise: {
      id: "ex-3-4",
      instructions: "Given the Todo interface, create: 1) TodoPreview using Pick with 'title' and 'completed', 2) TodoUpdate using Partial, 3) TodoRecord using Record<string, Todo>.",
      startingCode: `interface Todo {\n  title: string;\n  description: string;\n  completed: boolean;\n}\n\n// TODO: Create TodoPreview using Pick\n\n// TODO: Create TodoUpdate using Partial\n\n// TODO: Create TodoRecord using Record\n`,
      validation: [
        { pattern: "type\\s+TodoPreview\\s*=\\s*Pick\\s*<\\s*Todo", message: "Create TodoPreview using Pick<Todo, ...>" },
        { pattern: "type\\s+TodoUpdate\\s*=\\s*Partial\\s*<\\s*Todo\\s*>", message: "Create TodoUpdate using Partial<Todo>" },
        { pattern: "type\\s+TodoRecord\\s*=\\s*Record\\s*<\\s*string\\s*,\\s*Todo\\s*>", message: "Create TodoRecord using Record<string, Todo>" }
      ],
      hint: "Pick<Type, 'key1' | 'key2'>, Partial<Type>, Record<KeyType, ValueType>",
      solution: `type TodoPreview = Pick<Todo, "title" | "completed">;\ntype TodoUpdate = Partial<Todo>;\ntype TodoRecord = Record<string, Todo>;`
    },
    quiz: [
      { question: "What does Partial<T> do?", options: ["Removes all properties", "Makes all properties optional", "Makes all properties required", "Picks some properties"], correctIndex: 1, explanation: "Partial<T> transforms all properties of T to optional (adds ? to each)." },
      { question: "What does Pick<T, K> do?", options: ["Picks random properties", "Creates type with only the listed properties", "Removes listed properties", "Makes properties readonly"], correctIndex: 1, explanation: "Pick<T, K> creates a new type with only the properties listed in K." },
      { question: "What does Record<K, V> create?", options: ["An array", "An object with keys K and values V", "A tuple", "A class"], correctIndex: 1, explanation: "Record<K, V> creates an object type where all keys are type K and all values are type V." }
    ],
    typeChallenge: {
      id: "tc-3-4",
      description: "Fill in the correct utility type.",
      codeTemplate: `interface Config {\n  host: string;\n  port: number;\n  debug: boolean;\n}\n\n// Only host and port\ntype ServerConfig = ___UTIL1___<Config, "host" | "port">;\n\n// All optional for updates\ntype ConfigUpdate = ___UTIL2___<Config>;`,
      blanks: [
        { placeholder: "___UTIL1___", answer: "Pick", hint: "Which utility selects specific properties?" },
        { placeholder: "___UTIL2___", answer: "Partial", hint: "Which utility makes everything optional?" }
      ]
    }
  },
  {
    id: "3-5",
    moduleId: "3",
    title: "Mapped & Conditional Types",
    description: "Transform types with mapped types and conditional logic",
    explainer: [
      {
        code: `// Mapped type - transform each property\ntype Readonly<T> = {\n  readonly [K in keyof T]: T[K];\n};\n\ntype Optional<T> = {\n  [K in keyof T]?: T[K];\n};\n\n// This is how Partial and Readonly work internally!`,
        highlight: [2, 3, 6, 7],
        explanation: "Mapped types iterate over properties of a type using 'in keyof'. You can add modifiers like readonly or ? to each property."
      },
      {
        code: `// Conditional type - if/else for types\ntype IsString<T> = T extends string ? "yes" : "no";\n\ntype A = IsString<string>;  // "yes"\ntype B = IsString<number>;  // "no"\n\n// Practical: extract return type\ntype ReturnOf<T> = T extends (...args: any[]) => infer R ? R : never;\ntype X = ReturnOf<() => string>; // string`,
        highlight: [2, 8],
        explanation: "Conditional types use 'T extends X ? A : B' syntax. The 'infer' keyword extracts types from within the condition."
      },
      {
        code: `// Combining mapped and conditional\ntype NonNullableProps<T> = {\n  [K in keyof T]: NonNullable<T[K]>;\n};\n\ninterface Data {\n  name: string | null;\n  age: number | undefined;\n}\n\ntype CleanData = NonNullableProps<Data>;\n// { name: string; age: number }`,
        highlight: [2, 3, 11],
        explanation: "Combine mapped and conditional types for powerful transformations. Here we strip null/undefined from all properties."
      }
    ],
    exercise: {
      id: "ex-3-5",
      instructions: "Create a mapped type 'Stringify<T>' that converts all properties of T to string type.",
      startingCode: `// TODO: Create mapped type Stringify<T>\n// All properties should become type string\n`,
      validation: [
        { pattern: "type\\s+Stringify\\s*<\\s*T\\s*>", message: "Create type Stringify<T>" },
        { pattern: "\\[\\s*K\\s+in\\s+keyof\\s+T\\s*\\]", message: "Use [K in keyof T] mapped type syntax" },
        { pattern: ":\\s*string", message: "Map each property to string" }
      ],
      hint: "type Name<T> = { [K in keyof T]: newType };",
      solution: `type Stringify<T> = {\n  [K in keyof T]: string;\n};`
    },
    quiz: [
      { question: "What does '[K in keyof T]' do?", options: ["Creates a new key", "Iterates over all keys of T", "Filters keys", "Sorts keys"], correctIndex: 1, explanation: "'[K in keyof T]' iterates over every property key in type T." },
      { question: "What does 'infer' do in conditional types?", options: ["Defines a type", "Extracts a type from a pattern", "Creates an enum", "Imports a type"], correctIndex: 1, explanation: "'infer R' extracts and names a type from within the conditional check." },
      { question: "What is 'T extends U ? A : B'?", options: ["A mapped type", "A conditional type", "A generic constraint", "An intersection"], correctIndex: 1, explanation: "This is conditional type syntax: if T extends U, result is A, otherwise B." }
    ],
    bossChallenge: {
      moduleId: "3",
      title: "The Generic Wizard",
      description: "Build advanced generic utilities!",
      steps: [
        {
          instructions: "Step 1: Create a generic type 'Nullable<T>' that makes all properties of T allow null (type becomes T[K] | null).",
          startingCode: `// Create Nullable<T> mapped type\n`,
          validation: [
            { pattern: "type\\s+Nullable\\s*<\\s*T\\s*>", message: "Create type Nullable<T>" },
            { pattern: "\\[\\s*K\\s+in\\s+keyof\\s+T\\s*\\]", message: "Use mapped type syntax" },
            { pattern: "T\\[K\\]\\s*\\|\\s*null", message: "Each property should be T[K] | null" }
          ]
        },
        {
          instructions: "Step 2: Create a conditional type 'IsArray<T>' that returns 'yes' if T is an array, 'no' otherwise.",
          startingCode: `// Create IsArray<T> conditional type\n`,
          validation: [
            { pattern: "type\\s+IsArray\\s*<\\s*T\\s*>", message: "Create type IsArray<T>" },
            { pattern: "T\\s+extends\\s+.*\\[\\]", message: "Check if T extends an array type" },
            { pattern: "\\?\\s*['\"]yes['\"]\\s*:\\s*['\"]no['\"]", message: "Return 'yes' or 'no'" }
          ]
        }
      ]
    }
  },

  // ===== MODULE 4: Classes & Modules =====
  {
    id: "4-1",
    moduleId: "4",
    title: "Classes",
    description: "Properties, constructors, and access modifiers",
    explainer: [
      {
        code: `class User {\n  name: string;\n  age: number;\n\n  constructor(name: string, age: number) {\n    this.name = name;\n    this.age = age;\n  }\n\n  greet(): string {\n    return \`Hi, I'm \${this.name}\`;\n  }\n}`,
        highlight: [2, 3, 5],
        explanation: "TypeScript classes have typed properties and constructor parameters. Methods can have return type annotations."
      },
      {
        code: `// Access modifiers\nclass Account {\n  public name: string;      // accessible anywhere (default)\n  private balance: number;  // only inside the class\n  protected id: string;     // class and subclasses\n\n  constructor(name: string, balance: number) {\n    this.name = name;\n    this.balance = balance;\n    this.id = crypto.randomUUID();\n  }\n}`,
        highlight: [3, 4, 5],
        explanation: "TypeScript adds access modifiers: public (default), private (class only), and protected (class + subclasses)."
      },
      {
        code: `// Parameter properties - shorthand\nclass User {\n  constructor(\n    public name: string,\n    private age: number,\n    readonly id: string\n  ) {}\n  // Properties are automatically created and assigned!\n}\n\nconst user = new User("Alice", 30, "abc");\nconsole.log(user.name); // "Alice"\n// user.id = "new"; // Error! readonly`,
        highlight: [4, 5, 6],
        explanation: "Adding access modifiers to constructor params automatically creates and assigns properties. This eliminates boilerplate."
      }
    ],
    exercise: {
      id: "ex-4-1",
      instructions: "Create a class 'Product' using parameter properties: public name (string), private price (number), and a method 'getPrice' that returns the price.",
      startingCode: `// TODO: Create class Product with parameter properties\n`,
      validation: [
        { pattern: "class\\s+Product", message: "Create a class called 'Product'" },
        { pattern: "public\\s+name\\s*:\\s*string", message: "Add public name: string parameter property" },
        { pattern: "private\\s+price\\s*:\\s*number", message: "Add private price: number parameter property" },
        { pattern: "getPrice\\s*\\(\\s*\\)", message: "Add a getPrice() method" }
      ],
      hint: "class Name { constructor(public prop: type, private prop2: type) {} }",
      solution: `class Product {\n  constructor(\n    public name: string,\n    private price: number\n  ) {}\n\n  getPrice(): number {\n    return this.price;\n  }\n}`
    },
    quiz: [
      { question: "What is the default access modifier?", options: ["private", "protected", "public", "readonly"], correctIndex: 2, explanation: "Properties and methods are public by default in TypeScript." },
      { question: "What does 'private' prevent?", options: ["Reading inside class", "Access from outside the class", "Inheritance", "Instantiation"], correctIndex: 1, explanation: "'private' members can only be accessed within the class itself." },
      { question: "What are parameter properties?", options: ["Properties defined in methods", "Constructor params with access modifiers that auto-create properties", "Static properties", "Readonly properties"], correctIndex: 1, explanation: "Adding public/private/protected/readonly to constructor params auto-creates and assigns class properties." }
    ]
  },
  {
    id: "4-2",
    moduleId: "4",
    title: "Abstract Classes & Inheritance",
    description: "Extending classes and abstract patterns",
    explainer: [
      {
        code: `// Inheritance with extends\nclass Animal {\n  constructor(public name: string) {}\n  speak(): string {\n    return \`\${this.name} makes a sound\`;\n  }\n}\n\nclass Dog extends Animal {\n  bark(): string {\n    return \`\${this.name} barks!\`;\n  }\n  // Can override parent methods\n  speak(): string {\n    return this.bark();\n  }\n}`,
        highlight: [9, 14, 15],
        explanation: "Use 'extends' to inherit from a parent class. Child classes can add methods and override parent methods."
      },
      {
        code: `// Abstract classes - can't be instantiated directly\nabstract class Shape {\n  abstract getArea(): number;  // must be implemented\n  \n  describe(): string {  // concrete method\n    return \`Area: \${this.getArea()}\`;\n  }\n}\n\nclass Circle extends Shape {\n  constructor(private radius: number) { super(); }\n  getArea(): number {\n    return Math.PI * this.radius ** 2;\n  }\n}\n\n// const s = new Shape(); // Error! Abstract class\nconst c = new Circle(5); // OK`,
        highlight: [2, 3, 10, 12],
        explanation: "Abstract classes provide a blueprint. Abstract methods must be implemented by subclasses. You can't create instances of abstract classes directly."
      },
      {
        code: `// implements - class must match interface\ninterface Serializable {\n  serialize(): string;\n}\n\nclass User implements Serializable {\n  constructor(public name: string) {}\n  serialize(): string {\n    return JSON.stringify({ name: this.name });\n  }\n}`,
        highlight: [6],
        explanation: "'implements' ensures a class satisfies an interface contract. The class must provide all required properties and methods."
      }
    ],
    exercise: {
      id: "ex-4-2",
      instructions: "Create an abstract class 'Vehicle' with an abstract method 'getFuelType(): string' and a concrete method 'describe()'. Then create a class 'ElectricCar' extending it.",
      startingCode: `// TODO: Create abstract class Vehicle\n\n// TODO: Create ElectricCar extending Vehicle\n`,
      validation: [
        { pattern: "abstract\\s+class\\s+Vehicle", message: "Create abstract class Vehicle" },
        { pattern: "abstract\\s+getFuelType\\s*\\(\\s*\\)\\s*:\\s*string", message: "Add abstract method getFuelType(): string" },
        { pattern: "class\\s+ElectricCar\\s+extends\\s+Vehicle", message: "Create ElectricCar extending Vehicle" },
        { pattern: "getFuelType\\s*\\(\\s*\\)\\s*:\\s*string\\s*\\{", message: "Implement getFuelType in ElectricCar" }
      ],
      hint: "abstract class X { abstract method(): type; } then class Y extends X { method() { ... } }",
      solution: `abstract class Vehicle {\n  abstract getFuelType(): string;\n  describe(): string {\n    return \`This vehicle uses \${this.getFuelType()}\`;\n  }\n}\n\nclass ElectricCar extends Vehicle {\n  getFuelType(): string {\n    return "electricity";\n  }\n}`
    },
    quiz: [
      { question: "Can you instantiate an abstract class?", options: ["Yes", "No, only subclasses", "Only with 'new'", "Only with a factory"], correctIndex: 1, explanation: "Abstract classes cannot be instantiated directly. You must extend them and create instances of the subclass." },
      { question: "What does 'implements' do?", options: ["Inherits methods", "Ensures class matches an interface", "Creates an instance", "Merges types"], correctIndex: 1, explanation: "'implements' checks that a class satisfies all requirements of an interface." },
      { question: "Must abstract methods be implemented?", options: ["No, they're optional", "Yes, by all subclasses", "Only in abstract subclasses", "Only if called"], correctIndex: 1, explanation: "All abstract methods must be implemented by concrete (non-abstract) subclasses." }
    ],
    typeChallenge: {
      id: "tc-4-2",
      description: "Fill in the keywords.",
      codeTemplate: `___KW1___ class Logger {\n  ___KW2___ log(message: string): void;\n  \n  info(msg: string): void {\n    this.log(\`[INFO] \${msg}\`);\n  }\n}`,
      blanks: [
        { placeholder: "___KW1___", answer: "abstract", hint: "What keyword makes a class non-instantiable?" },
        { placeholder: "___KW2___", answer: "abstract", hint: "What keyword marks a method that must be implemented?" }
      ]
    }
  },
  {
    id: "4-3",
    moduleId: "4",
    title: "Generics with Classes",
    description: "Type-safe collections and patterns with generic classes",
    explainer: [
      {
        code: `// Generic class\nclass Stack<T> {\n  private items: T[] = [];\n\n  push(item: T): void {\n    this.items.push(item);\n  }\n\n  pop(): T | undefined {\n    return this.items.pop();\n  }\n}\n\nconst nums = new Stack<number>();\nnums.push(1);\nnums.push(2);\n// nums.push("hello"); // Error! Not a number`,
        highlight: [2, 5, 9, 14],
        explanation: "Generic classes work like generic functions. The type parameter T is available throughout the class."
      },
      {
        code: `// Generic class with constraints\nclass KeyValueStore<K extends string | number, V> {\n  private store = new Map<K, V>();\n\n  set(key: K, value: V): void {\n    this.store.set(key, value);\n  }\n\n  get(key: K): V | undefined {\n    return this.store.get(key);\n  }\n}`,
        highlight: [2],
        explanation: "Generic class parameters can be constrained just like function parameters. Here keys must be string or number."
      },
      {
        code: `// Generic class implementing generic interface\ninterface Repository<T> {\n  findById(id: string): T | undefined;\n  save(item: T): void;\n}\n\nclass InMemoryRepo<T extends { id: string }> implements Repository<T> {\n  private items: T[] = [];\n\n  findById(id: string): T | undefined {\n    return this.items.find(item => item.id === id);\n  }\n\n  save(item: T): void {\n    this.items.push(item);\n  }\n}`,
        highlight: [7],
        explanation: "Generic classes can implement generic interfaces, creating powerful type-safe patterns like repositories."
      }
    ],
    exercise: {
      id: "ex-4-3",
      instructions: "Create a generic class 'Queue<T>' with enqueue(item: T), dequeue(): T | undefined, and a size getter.",
      startingCode: `// TODO: Create generic class Queue<T>\n`,
      validation: [
        { pattern: "class\\s+Queue\\s*<\\s*T\\s*>", message: "Create class Queue<T>" },
        { pattern: "enqueue\\s*\\(\\s*item\\s*:\\s*T\\s*\\)", message: "Add enqueue(item: T) method" },
        { pattern: "dequeue\\s*\\(\\s*\\)\\s*:\\s*T\\s*\\|\\s*undefined", message: "Add dequeue(): T | undefined method" }
      ],
      hint: "Use a private items: T[] = [] array internally.",
      solution: `class Queue<T> {\n  private items: T[] = [];\n\n  enqueue(item: T): void {\n    this.items.push(item);\n  }\n\n  dequeue(): T | undefined {\n    return this.items.shift();\n  }\n\n  get size(): number {\n    return this.items.length;\n  }\n}`
    },
    quiz: [
      { question: "Where is the type parameter specified on a class?", options: ["After 'class'", "After the class name", "Before 'class'", "Inside the body"], correctIndex: 1, explanation: "Type parameters go right after the class name: class Name<T> { }" },
      { question: "Can generic classes be constrained?", options: ["No", "Yes, with extends", "Only with interfaces", "Only with type aliases"], correctIndex: 1, explanation: "Use extends to constrain class type parameters: class Foo<T extends Bar> { }" },
      { question: "When do you specify the type argument?", options: ["At compile time only", "When creating an instance", "Never, always inferred", "In the constructor body"], correctIndex: 1, explanation: "You specify the type when instantiating: new Stack<number>(), or let it be inferred." }
    ]
  },
  {
    id: "4-4",
    moduleId: "4",
    title: "Module Systems",
    description: "Import/export patterns and declaration files",
    explainer: [
      {
        code: `// Named exports\nexport function add(a: number, b: number): number {\n  return a + b;\n}\n\nexport const PI = 3.14159;\n\nexport interface MathResult {\n  value: number;\n  operation: string;\n}`,
        highlight: [2, 6, 8],
        explanation: "Use 'export' to make functions, variables, types, and interfaces available to other files."
      },
      {
        code: `// Named imports\nimport { add, PI, type MathResult } from "./math";\n\n// Default export\nexport default class Calculator {\n  add(a: number, b: number) { return a + b; }\n}\n\n// Default import\nimport Calculator from "./calculator";`,
        highlight: [2, 5, 10],
        explanation: "Import with { } for named exports, or without braces for default exports. Use 'type' keyword for type-only imports."
      },
      {
        code: `// Type-only imports (erased at runtime)\nimport type { User } from "./types";\n\n// Re-exports\nexport { add, subtract } from "./math";\nexport type { MathResult } from "./math";\n\n// Declaration files (.d.ts)\n// my-lib.d.ts\ndeclare module "my-lib" {\n  export function doStuff(x: string): number;\n}`,
        highlight: [2, 5, 6, 10],
        explanation: "'import type' only imports types (removed at build time). Declaration files (.d.ts) provide types for JavaScript libraries."
      }
    ],
    exercise: {
      id: "ex-4-4",
      instructions: "Write export statements: export a function 'formatDate', export a type 'DateFormat', and write a type-only import statement.",
      startingCode: `// TODO: Export a function formatDate(date: Date): string\n\n// TODO: Export a type DateFormat = "short" | "long"\n\n// TODO: Write a type-only import for an interface User from "./types"\n`,
      validation: [
        { pattern: "export\\s+function\\s+formatDate", message: "Export the formatDate function" },
        { pattern: "export\\s+type\\s+DateFormat", message: "Export the DateFormat type" },
        { pattern: "import\\s+type", message: "Use 'import type' for type-only import" }
      ],
      hint: "export function name(); export type Name = ...; import type { X } from '...';",
      solution: `export function formatDate(date: Date): string {\n  return date.toISOString();\n}\n\nexport type DateFormat = "short" | "long";\n\nimport type { User } from "./types";`
    },
    quiz: [
      { question: "What does 'import type' do?", options: ["Imports everything", "Only imports type information (removed at runtime)", "Imports the default export", "Creates a type alias"], correctIndex: 1, explanation: "'import type' imports only type information, which is erased during compilation." },
      { question: "What are .d.ts files?", options: ["Debug files", "Type declaration files", "Distribution files", "Data files"], correctIndex: 1, explanation: ".d.ts files are declaration files that provide type information for JavaScript code." },
      { question: "Can you export types?", options: ["No, only values", "Yes, with export type", "Only from .d.ts files", "Only interfaces"], correctIndex: 1, explanation: "Types, interfaces, and type aliases can all be exported." }
    ]
  },
  {
    id: "4-5",
    moduleId: "4",
    title: "Declaration Merging & Augmentation",
    description: "Merging declarations and augmenting existing types",
    explainer: [
      {
        code: `// Interface declaration merging\ninterface Config {\n  host: string;\n}\n\ninterface Config {\n  port: number;\n}\n\n// Config now has both host AND port\nconst config: Config = { host: "localhost", port: 3000 };`,
        highlight: [2, 6, 11],
        explanation: "When you declare the same interface name twice, TypeScript merges them into one interface with all properties."
      },
      {
        code: `// Namespace merging with function\nfunction greet(name: string): string {\n  return \`Hello, \${name}\`;\n}\n\nnamespace greet {\n  export const defaultName = "World";\n}\n\ngreet("Alice");          // function call\ngreet.defaultName;       // namespace property`,
        highlight: [2, 6, 7, 10, 11],
        explanation: "Functions and namespaces with the same name merge. This lets you attach properties to functions."
      },
      {
        code: `// Module augmentation - extend third-party types\n// Augment Express Request\ndeclare module "express" {\n  interface Request {\n    userId?: string;\n  }\n}\n\n// Now req.userId is valid in Express handlers`,
        highlight: [3, 4, 5],
        explanation: "Module augmentation lets you add new properties to existing interfaces from third-party libraries."
      }
    ],
    exercise: {
      id: "ex-4-5",
      instructions: "Use interface declaration merging: create interface 'AppConfig' with 'appName: string', then merge it with 'version: number'.",
      startingCode: `// TODO: Declare interface AppConfig with appName\n\n// TODO: Merge by declaring AppConfig again with version\n\n// This should work:\n// const config: AppConfig = { appName: "MyApp", version: 1 };\n`,
      validation: [
        { pattern: "interface\\s+AppConfig[\\s\\S]*appName\\s*:\\s*string", message: "First declaration needs appName: string" },
        { pattern: "interface\\s+AppConfig[\\s\\S]*version\\s*:\\s*number", message: "Second declaration needs version: number" }
      ],
      hint: "Just write interface AppConfig { ... } twice with different properties.",
      solution: `interface AppConfig {\n  appName: string;\n}\n\ninterface AppConfig {\n  version: number;\n}\n\nconst config: AppConfig = { appName: "MyApp", version: 1 };`
    },
    quiz: [
      { question: "What happens with two same-name interfaces?", options: ["Error", "Second replaces first", "They merge", "First is ignored"], correctIndex: 2, explanation: "Same-name interfaces are merged, combining all their properties." },
      { question: "Can type aliases merge like interfaces?", options: ["Yes", "No, duplicate error", "Only with &", "Only in .d.ts files"], correctIndex: 1, explanation: "Type aliases cannot be re-declared. Only interfaces support declaration merging." },
      { question: "What is module augmentation used for?", options: ["Creating modules", "Extending third-party types", "Importing modules", "Deleting types"], correctIndex: 1, explanation: "Module augmentation lets you add new members to existing modules/types from libraries." }
    ],
    bossChallenge: {
      moduleId: "4",
      title: "The Class Constructor",
      description: "Build a type-safe event system using classes and generics!",
      steps: [
        {
          instructions: "Step 1: Create a generic interface EventHandler<T> with a method handle(event: T): void.",
          startingCode: `// Create EventHandler<T> interface\n`,
          validation: [
            { pattern: "interface\\s+EventHandler\\s*<\\s*T\\s*>", message: "Create interface EventHandler<T>" },
            { pattern: "handle\\s*\\(\\s*event\\s*:\\s*T\\s*\\)\\s*:\\s*void", message: "Add handle(event: T): void method" }
          ]
        },
        {
          instructions: "Step 2: Create a class EventBus with a method on<T>(eventName: string, handler: EventHandler<T>): void",
          startingCode: `// Create EventBus class\nclass EventBus {\n  // TODO\n}`,
          validation: [
            { pattern: "class\\s+EventBus", message: "Create class EventBus" },
            { pattern: "on\\s*<\\s*T\\s*>", message: "Add generic method on<T>" },
            { pattern: "handler\\s*:\\s*EventHandler\\s*<\\s*T\\s*>", message: "Handler parameter should be EventHandler<T>" }
          ]
        }
      ]
    }
  },

  // ===== MODULE 5: Real-World Patterns =====
  {
    id: "5-1",
    moduleId: "5",
    title: "Type Assertions & Casting",
    description: "as, non-null assertion (!), and satisfies",
    explainer: [
      {
        code: `// 'as' assertion - tell TS you know better\nconst input = document.getElementById("name") as HTMLInputElement;\ninput.value = "Alice"; // OK - we asserted it's an input\n\n// Without assertion:\nconst el = document.getElementById("name");\n// el.value; // Error! Might be null, might not be input`,
        highlight: [2, 3],
        explanation: "'as' tells TypeScript to treat a value as a specific type. Use it when you know more than TS can infer."
      },
      {
        code: `// Non-null assertion (!)\nfunction getLength(str: string | null): number {\n  // We're sure str isn't null here\n  return str!.length; // ! removes null/undefined\n}\n\n// Be careful! If str IS null, this crashes at runtime`,
        highlight: [4],
        explanation: "The '!' postfix operator tells TypeScript a value is not null/undefined. Use sparingly - it's an escape hatch."
      },
      {
        code: `// satisfies - validates without changing type\ntype Colors = Record<string, string | number[]>;\n\nconst palette = {\n  red: "#ff0000",\n  green: [0, 255, 0],\n} satisfies Colors;\n\n// palette.red is still string (not string | number[])\npalette.red.toUpperCase(); // OK!\n// Without satisfies, this would need assertion`,
        highlight: [7, 10],
        explanation: "'satisfies' validates that a value matches a type WITHOUT widening it. The variable keeps its narrow inferred type."
      }
    ],
    exercise: {
      id: "ex-5-1",
      instructions: "Use 'as' to assert a DOM element as HTMLButtonElement. Use 'satisfies' to validate a config object against a Config type.",
      startingCode: `// TODO: Assert getElementById result as HTMLButtonElement\nconst btn = document.getElementById("submit");\n\ntype Config = Record<string, string>;\n\n// TODO: Add 'satisfies Config' to validate this object\nconst config = {\n  theme: "dark",\n  lang: "en"\n};\n`,
      validation: [
        { pattern: "as\\s+HTMLButtonElement", message: "Use 'as HTMLButtonElement' assertion" },
        { pattern: "satisfies\\s+Config", message: "Add 'satisfies Config' to the config object" }
      ],
      hint: "expr as Type; and { ... } satisfies Type;",
      solution: `const btn = document.getElementById("submit") as HTMLButtonElement;\n\ntype Config = Record<string, string>;\n\nconst config = {\n  theme: "dark",\n  lang: "en"\n} satisfies Config;`
    },
    quiz: [
      { question: "When should you use 'as'?", options: ["Always", "When you know more than TypeScript", "To fix any error", "Never"], correctIndex: 1, explanation: "Use 'as' when you have runtime knowledge that TypeScript can't infer, like DOM element types." },
      { question: "What does '!' do after an expression?", options: ["Negates it", "Asserts non-null/undefined", "Makes it optional", "Converts to boolean"], correctIndex: 1, explanation: "The '!' postfix asserts that the value is not null or undefined." },
      { question: "What advantage does 'satisfies' have over 'as'?", options: ["Faster runtime", "Validates without widening the type", "Works with any type", "Creates new types"], correctIndex: 1, explanation: "'satisfies' checks the value matches a type while keeping the narrow inferred type." }
    ],
    typeChallenge: {
      id: "tc-5-1",
      description: "Fill in the assertion keywords.",
      codeTemplate: `const el = document.querySelector(".btn") ___KW1___ HTMLButtonElement;\nconst name = user.name___KW2___; // non-null assert`,
      blanks: [
        { placeholder: "___KW1___", answer: "as", hint: "Which keyword casts to a type?" },
        { placeholder: "___KW2___", answer: "!", hint: "Which symbol asserts non-null?" }
      ]
    }
  },
  {
    id: "5-2",
    moduleId: "5",
    title: "Template Literal Types",
    description: "String manipulation at the type level",
    explainer: [
      {
        code: `// Template literal types\ntype Greeting = \`Hello, \${string}\`;\n\nlet a: Greeting = "Hello, World";  // OK\nlet b: Greeting = "Hello, Alice";  // OK\n// let c: Greeting = "Hi, World";  // Error!`,
        highlight: [2, 4, 5],
        explanation: "Template literal types use backtick syntax to create string pattern types. They can include other string types."
      },
      {
        code: `// Combining with unions\ntype Color = "red" | "blue";\ntype Size = "sm" | "lg";\ntype ClassName = \`\${Size}-\${Color}\`;\n// "sm-red" | "sm-blue" | "lg-red" | "lg-blue"\n\nlet cls: ClassName = "sm-red"; // OK\n// let bad: ClassName = "md-red"; // Error!`,
        highlight: [4, 5],
        explanation: "When unions are used in template literals, TypeScript generates all possible combinations automatically."
      },
      {
        code: `// Built-in string manipulation types\ntype Upper = Uppercase<"hello">;     // "HELLO"\ntype Lower = Lowercase<"HELLO">;     // "hello"\ntype Cap = Capitalize<"hello">;      // "Hello"\ntype Uncap = Uncapitalize<"Hello">;  // "hello"\n\n// Practical: event handler names\ntype EventName = "click" | "focus";\ntype HandlerName = \`on\${Capitalize<EventName>}\`;\n// "onClick" | "onFocus"`,
        highlight: [2, 3, 4, 5, 9],
        explanation: "TypeScript provides built-in string manipulation types. Combine them with template literals for powerful patterns."
      }
    ],
    exercise: {
      id: "ex-5-2",
      instructions: "Create a type 'CSSProperty' as a template literal combining 'margin' | 'padding' with 'Top' | 'Bottom'. Should produce 'marginTop' | 'marginBottom' | 'paddingTop' | 'paddingBottom'.",
      startingCode: `type Direction = "Top" | "Bottom";\ntype Prop = "margin" | "padding";\n\n// TODO: Create CSSProperty template literal type\n`,
      validation: [
        { pattern: "type\\s+CSSProperty\\s*=\\s*`", message: "Create CSSProperty as a template literal type" },
        { pattern: "\\$\\{Prop\\}", message: "Use ${Prop} in the template" },
        { pattern: "\\$\\{Direction\\}", message: "Use ${Direction} in the template" }
      ],
      hint: "type Name = `${TypeA}${TypeB}`;",
      solution: `type Direction = "Top" | "Bottom";\ntype Prop = "margin" | "padding";\n\ntype CSSProperty = \`\${Prop}\${Direction}\`;`
    },
    quiz: [
      { question: "What type does `${\"a\" | \"b\"}-${\"1\" | \"2\"}` produce?", options: ["string", "\"a-1\"", "\"a-1\" | \"a-2\" | \"b-1\" | \"b-2\"", "\"a\" | \"b\" | \"1\" | \"2\""], correctIndex: 2, explanation: "Template literals with unions produce all combinations." },
      { question: "What does Capitalize<\"hello\"> produce?", options: ["\"HELLO\"", "\"Hello\"", "\"hello\"", "string"], correctIndex: 1, explanation: "Capitalize converts the first character to uppercase: 'Hello'." },
      { question: "Can template literal types use other types?", options: ["Only strings", "Strings and numbers", "Any union type", "Only literals"], correctIndex: 1, explanation: "Template literal types work with string, number, bigint, boolean, null, and undefined literals." }
    ]
  },
  {
    id: "5-3",
    moduleId: "5",
    title: "Decorators",
    description: "Class and method decorators in TypeScript",
    explainer: [
      {
        code: `// Class decorator\nfunction sealed(constructor: Function) {\n  Object.seal(constructor);\n  Object.seal(constructor.prototype);\n}\n\n@sealed\nclass Greeter {\n  greeting: string;\n  constructor(message: string) {\n    this.greeting = message;\n  }\n}`,
        highlight: [2, 7],
        explanation: "Decorators are functions that modify classes or methods. A class decorator receives the constructor function."
      },
      {
        code: `// Method decorator\nfunction log(\n  target: any,\n  propertyKey: string,\n  descriptor: PropertyDescriptor\n) {\n  const original = descriptor.value;\n  descriptor.value = function(...args: any[]) {\n    console.log(\`Calling \${propertyKey}\`);\n    return original.apply(this, args);\n  };\n}\n\nclass Calculator {\n  @log\n  add(a: number, b: number) {\n    return a + b;\n  }\n}`,
        highlight: [2, 15],
        explanation: "Method decorators can wrap methods to add behavior like logging, validation, or caching."
      },
      {
        code: `// Decorator factory - returns a decorator\nfunction minLength(min: number) {\n  return function(target: any, propertyKey: string) {\n    let value: string;\n    Object.defineProperty(target, propertyKey, {\n      get: () => value,\n      set: (newVal: string) => {\n        if (newVal.length < min) {\n          throw new Error(\`\${propertyKey} must be at least \${min} chars\`);\n        }\n        value = newVal;\n      }\n    });\n  };\n}`,
        highlight: [2, 3],
        explanation: "Decorator factories are functions that return decorators. This lets you configure decorator behavior with parameters."
      }
    ],
    exercise: {
      id: "ex-5-3",
      instructions: "Create a simple class decorator 'frozen' that calls Object.freeze on the constructor's prototype.",
      startingCode: `// TODO: Create decorator function 'frozen'\n\n// Then apply it:\n// @frozen\n// class ImmutableClass { }\n`,
      validation: [
        { pattern: "function\\s+frozen", message: "Create a function called 'frozen'" },
        { pattern: "constructor\\s*:\\s*Function|target\\s*:\\s*Function", message: "Accept a constructor/target parameter of type Function" },
        { pattern: "Object\\.freeze", message: "Use Object.freeze inside the decorator" }
      ],
      hint: "function frozen(constructor: Function) { Object.freeze(constructor.prototype); }",
      solution: `function frozen(constructor: Function) {\n  Object.freeze(constructor.prototype);\n}`
    },
    quiz: [
      { question: "What symbol precedes a decorator?", options: ["#", "@", "$", "&"], correctIndex: 1, explanation: "Decorators use the @ symbol: @decoratorName" },
      { question: "What does a class decorator receive?", options: ["An instance", "The constructor function", "The prototype", "The class name"], correctIndex: 1, explanation: "Class decorators receive the class constructor function as their argument." },
      { question: "What is a decorator factory?", options: ["A class that creates decorators", "A function that returns a decorator", "A built-in decorator", "A design pattern"], correctIndex: 1, explanation: "A decorator factory is a function that returns a decorator function, allowing parameterized decorators." }
    ]
  },
  {
    id: "5-4",
    moduleId: "5",
    title: "Error Handling Patterns",
    description: "Type-safe error handling in TypeScript",
    explainer: [
      {
        code: `// Custom error classes\nclass AppError extends Error {\n  constructor(\n    message: string,\n    public code: string,\n    public statusCode: number\n  ) {\n    super(message);\n    this.name = "AppError";\n  }\n}\n\nclass NotFoundError extends AppError {\n  constructor(resource: string) {\n    super(\`\${resource} not found\`, "NOT_FOUND", 404);\n  }\n}`,
        highlight: [2, 5, 6, 13],
        explanation: "Create custom error classes for different error types. This enables type-safe error handling with instanceof checks."
      },
      {
        code: `// Result type pattern (no exceptions)\ntype Result<T, E = Error> =\n  | { ok: true; value: T }\n  | { ok: false; error: E };\n\nfunction divide(a: number, b: number): Result<number, string> {\n  if (b === 0) return { ok: false, error: "Division by zero" };\n  return { ok: true, value: a / b };\n}\n\nconst result = divide(10, 2);\nif (result.ok) {\n  console.log(result.value); // TypeScript knows: number\n} else {\n  console.log(result.error); // TypeScript knows: string\n}`,
        highlight: [2, 3, 4, 12, 14],
        explanation: "The Result type pattern uses discriminated unions instead of try/catch. It makes errors explicit in the type system."
      },
      {
        code: `// Type-safe try/catch\ntry {\n  throw new NotFoundError("User");\n} catch (error) {\n  // error is 'unknown' in TS 4.4+\n  if (error instanceof AppError) {\n    console.log(error.code);       // Type-safe!\n    console.log(error.statusCode); // Type-safe!\n  } else if (error instanceof Error) {\n    console.log(error.message);\n  }\n}`,
        highlight: [5, 6, 7, 8],
        explanation: "In catch blocks, error is type 'unknown'. Use instanceof to narrow it to your custom error types."
      }
    ],
    exercise: {
      id: "ex-5-4",
      instructions: "Create a Result<T> type as a discriminated union with ok: true/value or ok: false/error. Write a function 'safeParse' that returns Result<number>.",
      startingCode: `// TODO: Create Result<T> discriminated union type\n\n// TODO: Write safeParse(input: string): Result<number>\n// Return ok: true with parsed number, or ok: false with error message\n`,
      validation: [
        { pattern: "type\\s+Result\\s*<\\s*T\\s*>", message: "Create type Result<T>" },
        { pattern: "ok\\s*:\\s*true", message: "Include ok: true variant" },
        { pattern: "ok\\s*:\\s*false", message: "Include ok: false variant" },
        { pattern: "function\\s+safeParse", message: "Create function safeParse" }
      ],
      hint: "type Result<T> = { ok: true; value: T } | { ok: false; error: string };",
      solution: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };\n\nfunction safeParse(input: string): Result<number> {\n  const n = Number(input);\n  if (isNaN(n)) return { ok: false, error: "Not a number" };\n  return { ok: true, value: n };\n}`
    },
    quiz: [
      { question: "What type is 'error' in a catch block?", options: ["Error", "any", "unknown", "string"], correctIndex: 2, explanation: "Since TypeScript 4.4, catch clause variables are typed as 'unknown' by default." },
      { question: "What is the Result pattern?", options: ["A try/catch wrapper", "A discriminated union for success/failure", "An error class", "A promise pattern"], correctIndex: 1, explanation: "The Result pattern uses a discriminated union to represent either success (with value) or failure (with error)." },
      { question: "How do you narrow 'unknown' error type?", options: ["Type assertion", "instanceof or typeof checks", "Casting to any", "Ignoring it"], correctIndex: 1, explanation: "Use instanceof (for classes) or typeof (for primitives) to narrow unknown types safely." }
    ],
    typeChallenge: {
      id: "tc-5-4",
      description: "Fill in the Result type.",
      codeTemplate: `type Result<T> =\n  | { ok: ___VAL1___; value: T }\n  | { ok: ___VAL2___; error: string };`,
      blanks: [
        { placeholder: "___VAL1___", answer: "true", hint: "Literal type for success" },
        { placeholder: "___VAL2___", answer: "false", hint: "Literal type for failure" }
      ]
    }
  },
  {
    id: "5-5",
    moduleId: "5",
    title: "Capstone Challenge",
    description: "Put it all together in a final challenge",
    explainer: [
      {
        code: `// Review: TypeScript's type system\n// 1. Primitives & annotations\nlet x: string = "hello";\n\n// 2. Union & intersection\ntype StringOrNumber = string | number;\ntype Named = { name: string } & { age: number };\n\n// 3. Generics\nfunction identity<T>(val: T): T { return val; }`,
        highlight: [3, 6, 7, 10],
        explanation: "Review of core concepts: type annotations, unions, intersections, and generics form the foundation of TypeScript."
      },
      {
        code: `// Review: Advanced patterns\n// Utility types\ntype UserPreview = Pick<User, "name" | "avatar">;\n\n// Mapped types\ntype Readonly<T> = { readonly [K in keyof T]: T[K] };\n\n// Conditional types\ntype Unwrap<T> = T extends Promise<infer U> ? U : T;\n\n// Template literals\ntype EventHandler = \`on\${Capitalize<"click" | "hover">}\`;`,
        highlight: [3, 6, 9, 12],
        explanation: "Advanced patterns: utility types, mapped types, conditional types, and template literals let you express complex type relationships."
      },
      {
        code: `// Review: Classes and modules\nabstract class BaseService<T> {\n  abstract findAll(): Promise<T[]>;\n  abstract findById(id: string): Promise<T | null>;\n}\n\n// Discriminated unions for error handling\ntype ApiResult<T> =\n  | { status: "success"; data: T }\n  | { status: "error"; message: string }\n  | { status: "loading" };`,
        highlight: [2, 8, 9, 10, 11],
        explanation: "Combining generics with abstract classes and discriminated unions creates robust, type-safe patterns."
      }
    ],
    exercise: {
      id: "ex-5-5",
      instructions: "Create a generic type 'ApiResponse<T>' as a discriminated union with status 'success' (data: T), 'error' (message: string), and 'loading' (no extra fields).",
      startingCode: `// TODO: Create ApiResponse<T> discriminated union\n`,
      validation: [
        { pattern: "type\\s+ApiResponse\\s*<\\s*T\\s*>", message: "Create type ApiResponse<T>" },
        { pattern: "status\\s*:\\s*['\"]success['\"]", message: "Include success status" },
        { pattern: "status\\s*:\\s*['\"]error['\"]", message: "Include error status" },
        { pattern: "status\\s*:\\s*['\"]loading['\"]", message: "Include loading status" },
        { pattern: "data\\s*:\\s*T", message: "Success should have data: T" },
        { pattern: "message\\s*:\\s*string", message: "Error should have message: string" }
      ],
      hint: "type X<T> = { status: 'a'; ... } | { status: 'b'; ... } | { status: 'c' };",
      solution: `type ApiResponse<T> =\n  | { status: "success"; data: T }\n  | { status: "error"; message: string }\n  | { status: "loading" };`
    },
    quiz: [
      { question: "Which is NOT a TypeScript utility type?", options: ["Partial", "Pick", "Omit", "Filter"], correctIndex: 3, explanation: "Filter is not a built-in TypeScript utility type. Partial, Pick, and Omit are." },
      { question: "What's the benefit of discriminated unions?", options: ["Performance", "Type-safe branching with narrowing", "Smaller bundle", "Runtime validation"], correctIndex: 1, explanation: "Discriminated unions let TypeScript narrow types in branches, giving you type safety." },
      { question: "What does 'infer' do in conditional types?", options: ["Creates an interface", "Extracts a type from a pattern", "Imports a type", "Defines a variable"], correctIndex: 1, explanation: "'infer' captures and names a type variable within a conditional type check." },
      { question: "Congratulations! What level are you now?", options: ["Type Novice", "Type Warrior", "Type Wizard", "Type Architect"], correctIndex: 3, explanation: "After completing all 25 lessons, you've earned the title of Type Architect! 🎉" }
    ],
    bossChallenge: {
      moduleId: "5",
      title: "The Final Boss - TypeScript Architect",
      description: "Combine everything you've learned in this ultimate challenge!",
      steps: [
        {
          instructions: "Step 1: Create a generic Result<T, E> type using discriminated unions (ok: true with value, ok: false with error).",
          startingCode: `// Create Result<T, E = string>\n`,
          validation: [
            { pattern: "type\\s+Result\\s*<", message: "Create generic type Result" },
            { pattern: "ok\\s*:\\s*true", message: "Include success variant with ok: true" },
            { pattern: "ok\\s*:\\s*false", message: "Include failure variant with ok: false" },
            { pattern: "value\\s*:\\s*T", message: "Success needs value: T" }
          ]
        },
        {
          instructions: "Step 2: Create a generic interface Repository<T> with methods findById(id: string): Result<T> and save(item: T): Result<T>.",
          startingCode: `// Create Repository<T> interface\n`,
          validation: [
            { pattern: "interface\\s+Repository\\s*<\\s*T\\s*>", message: "Create interface Repository<T>" },
            { pattern: "findById\\s*\\(", message: "Add findById method" },
            { pattern: "save\\s*\\(", message: "Add save method" },
            { pattern: "Result\\s*<\\s*T\\s*>", message: "Methods should return Result<T>" }
          ]
        },
        {
          instructions: "Step 3: Create a utility type 'ReadonlyDeep<T>' that makes all properties recursively readonly.",
          startingCode: `// Create ReadonlyDeep<T>\n`,
          validation: [
            { pattern: "type\\s+ReadonlyDeep\\s*<\\s*T\\s*>", message: "Create type ReadonlyDeep<T>" },
            { pattern: "readonly", message: "Use readonly modifier" },
            { pattern: "keyof\\s+T|in\\s+keyof", message: "Use mapped type with keyof T" }
          ]
        }
      ]
    }
  }
];

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

export function getLessonsByModule(moduleId: string): Lesson[] {
  return lessons.filter((l) => l.moduleId === moduleId);
}
