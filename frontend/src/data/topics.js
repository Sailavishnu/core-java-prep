export const topics = [
  {
    id: 'basics',
    title: 'Basics',
    status: 'Complete',
    concept: [
      'Java is a statically typed, compiled-to-bytecode language that runs on the JVM ("Write Once, Run Anywhere").',
      'Every standalone program starts execution inside public static void main(String[] args) and uses either primitive types (stored as raw values) or reference types (pointers to objects on the heap).',
      'Execution flows through expressions, operators, conditionals, loops, arrays, and methods to keep logic structured and reusable.',
    ],
    whyItMatters:
      'Almost every placement online assessment and technical round tests type casting, operator precedence, loops, and JVM basics before moving to DSA or frameworks.',
    diagram: {
      title: 'Java Compilation & Execution Flow',
      nodes: ['Source (.java)', 'javac Compiler', 'Bytecode (.class)', 'JVM Runs'],
      caption:
        'JDK provides javac to compile source code into platform-independent bytecode; JRE/JVM verifies and executes it.',
    },
    exampleCode: `public class BasicsDemo {
    public static int sum(int[] nums) {
        int total = 0;
        for (int n : nums) {
            total += n;
        }
        return total;
    }

    public static void main(String[] args) {
        int age = 21;
        double cgpa = 8.5;
        int rounded = (int) cgpa; // explicit narrowing cast
        int a = 7, b = 2;

        System.out.println("Age: " + age + ", Rounded CGPA: " + rounded);
        System.out.println("Int div: " + (a / b) + ", Double div: " + ((double) a / b));

        int[] marks = {80, 90, 85};
        System.out.println("Total: " + sum(marks));

        String grade = (marks[1] >= 90) ? "A+" : "A";
        System.out.println("Grade: " + grade);

        int x = 5;
        System.out.println("Post: " + x++ + ", Pre: " + ++x);
    }
}`,
    output: `Age: 21, Rounded CGPA: 8
Int div: 3, Double div: 3.5
Total: 255
Grade: A+
Post: 5, Pre: 7`,
    outputExplanation:
      'Casting (int) 8.5 truncates the decimal to 8 instead of rounding. Dividing two ints (7 / 2) drops the remainder to give 3, whereas casting one operand to double gives 3.5. The enhanced for-each loop sums 80 + 90 + 85 = 255. The ternary expression checks 90 >= 90 and returns "A+". Finally, x++ prints 5 then increments x to 6, and ++x increments x to 7 then prints 7.',
    syntaxSummary: [
      {
        keyword: 'byte, short, int, long',
        rule: 'Signed integer primitives (1, 2, 4, 8 bytes); add L suffix for long literals.',
      },
      {
        keyword: 'float, double',
        rule: 'Floating-point primitives (4, 8 bytes); double is default, add f suffix for float.',
      },
      {
        keyword: 'char, boolean',
        rule: 'char holds a 2-byte UTF-16 character; boolean holds only true or false (not 0/1).',
      },
      {
        keyword: 'var (Java 10+)',
        rule: 'Local variable type inference only; variable must be initialized on the same line.',
      },
      {
        keyword: 'final',
        rule: 'Makes a variable assignable only once (constant for primitives, fixed reference for objects).',
      },
      {
        keyword: 'static',
        rule: 'Belongs to the class rather than an instance; main is static so the JVM can invoke it without creating an object.',
      },
      {
        keyword: 'switch (Java 14+)',
        rule: 'Arrow syntax (case 1 -> ...) avoids accidental fall-through and can return a value as an expression.',
      },
      {
        keyword: 'int[] arr',
        rule: 'Fixed-size, zero-indexed array allocated on the heap; length is a field (arr.length), not a method.',
      },
    ],
    commonMistakes: [
      'Assuming integer division produces a decimal (7 / 2 is 3, not 3.5).',
      'Forgetting that narrowing casts like (int) 8.9 truncate instead of rounding.',
      'Confusing == (compares values for primitives, memory references for objects) with .equals() (compares content).',
      'Using arr.length() instead of arr.length on arrays, or hitting ArrayIndexOutOfBoundsException at index arr.length.',
      'Using numeric values like if (1) instead of a boolean expression (does not compile in Java).',
      'Expecting pass-by-reference for primitives or object reassignment inside methods (Java is always pass-by-value).',
    ],
    interviewQuestions: [
      {
        question: 'What is the difference between JDK, JRE, and JVM?',
        answer:
          'JVM executes bytecode on the host OS. JRE contains the JVM plus core runtime libraries needed to run Java apps. JDK includes the JRE plus developer tools such as javac, javadoc, and debuggers.',
      },
      {
        question: 'Is Java pass-by-value or pass-by-reference?',
        answer:
          'Always pass-by-value. For primitives, the value is copied. For objects, a copy of the reference is passed, so mutating fields inside the method affects the caller object, while reassigning the parameter does not.',
      },
      {
        question: 'Why must main() be public static void?',
        answer:
          'public lets the JVM access it from outside the class, static lets the JVM call it without instantiating the class, and void means it returns no value directly to the JVM.',
      },
      {
        question: 'What is the difference between implicit widening and explicit narrowing casting?',
        answer:
          'Widening moves a smaller type to a larger compatible type automatically (e.g., int to double). Narrowing moves a larger type to a smaller one, requires an explicit cast like (int), and can lose precision or overflow.',
      },
      {
        question: 'Can you overload the main() method in Java?',
        answer:
          'Yes, you can declare multiple main methods with different parameter lists, but the JVM always starts execution at main(String[] args).',
      },
    ],
    quickRevision: [
      'Java compiles .java to .class bytecode via javac and runs it on the JVM.',
      'There are 8 primitive types: byte, short, int, long, float, double, char, boolean.',
      'Java is strictly pass-by-value; object arguments pass a copy of the reference.',
      'Use arr.length for arrays and str.length() for Strings; indexes run from 0 to length - 1.',
      'Narrowing casts truncate data; integer division drops decimals unless one operand is floating-point.',
    ],
  },
  {
    id: 'oop',
    title: 'OOP',
    status: 'Placeholder',
    concept: [
      'Object-Oriented Programming models software using classes (blueprints) and objects (instances with state and behavior).',
      'Core pillars are encapsulation, inheritance, polymorphism, and abstraction.',
    ],
    whyItMatters:
      'Interviewers frequently ask OOP design questions, overriding vs overloading, and abstract class vs interface.',
    diagram: {
      title: 'Four Pillars of OOP (Placeholder)',
      showArrows: false,
      nodes: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
      caption: 'Placeholder diagram: replace with class hierarchy / vtable SVG later.',
    },
    exampleCode: `class Animal {
    void speak() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    void speak() {
        System.out.println("Bark");
    }
}

public class OopDemo {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.speak();
    }
}`,
    output: `Bark`,
    outputExplanation:
      'Runtime polymorphism dispatches speak() based on the actual object type (Dog), not the reference type (Animal).',
    syntaxSummary: [
      { keyword: 'class / extends', rule: 'Defines a blueprint; single class inheritance via extends.' },
      { keyword: 'interface / implements', rule: 'Defines a contract; a class can implement multiple interfaces.' },
      { keyword: '@Override', rule: 'Marks a method overriding a superclass or interface method.' },
    ],
    commonMistakes: [
      'Confusing method overloading (compile-time) with method overriding (runtime).',
      'Forgetting that static and private methods cannot be overridden.',
    ],
    interviewQuestions: [
      {
        question: 'Abstract class vs interface — when do you choose each?',
        answer:
          'Placeholder: use abstract classes to share state/base behavior (is-a) and interfaces to define capabilities across unrelated classes.',
      },
      {
        question: 'What is constructor chaining?',
        answer:
          'Placeholder: calling one constructor from another using this() or super() as the first statement.',
      },
      {
        question: 'Does Java support multiple inheritance?',
        answer:
          'Placeholder: not for classes, yes for interfaces (to avoid the diamond problem with state).',
      },
    ],
    quickRevision: [
      'Encapsulation hides fields behind private access and getters/setters.',
      'Inheritance uses extends (single class) and implements (multiple interfaces).',
      'Overloading varies parameter lists; overriding redefines inherited instance methods.',
      'Use @Override to catch signature mistakes at compile time.',
      'Full notes for OOP will be expanded here.',
    ],
  },
  {
    id: 'strings',
    title: 'Strings',
    status: 'Placeholder',
    concept: [
      'String objects in Java are immutable character sequences backed by the String Constant Pool for literal reuse.',
      'For repeated modifications inside loops, use mutable StringBuilder (single-threaded) or StringBuffer (synchronized).',
    ],
    whyItMatters:
      'String immutability, pool behavior, and == vs .equals() are classic MCQ and interview traps.',
    diagram: {
      title: 'String Pool vs Heap (Placeholder)',
      nodes: ['Literal "hi"', 'String Pool', 'new String("hi")', 'Heap Object'],
      caption: 'Placeholder diagram: replace with memory layout SVG later.',
    },
    exampleCode: `public class StringDemo {
    public static void main(String[] args) {
        String a = "java";
        String b = "java";
        String c = new String("java");
        System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));
    }
}`,
    output: `true false true`,
    outputExplanation:
      'Literals a and b point to the same pooled object, while c forces a new heap object; .equals() compares characters.',
    syntaxSummary: [
      { keyword: 'String', rule: 'Immutable sequence; methods like concat() return a new String.' },
      { keyword: 'StringBuilder', rule: 'Mutable, non-synchronized, fast for single-threaded loops.' },
      { keyword: 'StringBuffer', rule: 'Mutable and synchronized (thread-safe, slightly slower).' },
    ],
    commonMistakes: [
      'Comparing two Strings with == instead of .equals().',
      'Concatenating Strings with + inside a large loop instead of using StringBuilder.',
    ],
    interviewQuestions: [
      {
        question: 'Why is String immutable in Java?',
        answer:
          'Placeholder: supports String pooling, thread safety, security, and safe hashCode caching for HashMap keys.',
      },
      {
        question: 'StringBuilder vs StringBuffer?',
        answer:
          'Placeholder: StringBuilder is faster and not thread-safe; StringBuffer is synchronized and thread-safe.',
      },
      {
        question: 'What does intern() do?',
        answer:
          'Placeholder: returns the canonical reference to an equal String from the String Pool.',
      },
    ],
    quickRevision: [
      'String literals share memory in the String Pool.',
      'Always compare String contents with .equals().',
      'Use StringBuilder for heavy string building in loops.',
      'Strings are safe as HashMap keys because they are immutable.',
      'Full notes for Strings will be expanded here.',
    ],
  },
  {
    id: 'exceptions',
    title: 'Exceptions',
    status: 'Placeholder',
    concept: [
      'Exceptions represent runtime errors or abnormal conditions that disrupt normal control flow.',
      'Checked exceptions must be handled or declared with throws; unchecked exceptions (RuntimeException) do not.',
    ],
    whyItMatters:
      'Clean error handling, try-with-resources, and finally execution order show up often in placement tests.',
    diagram: {
      title: 'Throwable Hierarchy (Placeholder)',
      nodes: ['Throwable', 'Error', 'Exception', 'RuntimeException'],
      caption: 'Placeholder diagram: replace with full exception tree SVG later.',
    },
    exampleCode: `public class ExceptionDemo {
    public static void main(String[] args) {
        try {
            int res = 10 / 0;
            System.out.println(res);
        } catch (ArithmeticException e) {
            System.out.println("Caught: " + e.getMessage());
        } finally {
            System.out.println("Always runs");
        }
    }
}`,
    output: `Caught: / by zero
Always runs`,
    outputExplanation:
      'Division by zero throws ArithmeticException, caught by the catch block, and finally executes afterward.',
    syntaxSummary: [
      { keyword: 'try / catch / finally', rule: 'Handles exceptions; finally runs whether an exception occurs or not.' },
      { keyword: 'throw / throws', rule: 'throw raises an instance; throws declares checked exceptions in the signature.' },
      { keyword: 'try (Resource r = ...)', rule: 'Try-with-resources automatically closes AutoCloseable resources.' },
    ],
    commonMistakes: [
      'Catching broad Exception before a more specific subclass (causes compile error).',
      'Swallowing exceptions in an empty catch block.',
    ],
    interviewQuestions: [
      {
        question: 'Checked vs unchecked exceptions?',
        answer:
          'Placeholder: checked exceptions are verified at compile time; unchecked extend RuntimeException and occur at runtime.',
      },
      {
        question: 'Does finally always execute?',
        answer:
          'Placeholder: yes, except rare cases like System.exit(), JVM crash, or an infinite loop inside try/catch.',
      },
      {
        question: 'Difference between final, finally, and finalize?',
        answer:
          'Placeholder: final restricts modification, finally runs cleanup after try/catch, and finalize() is a deprecated GC hook.',
      },
    ],
    quickRevision: [
      'Error indicates serious JVM issues; Exception is for recoverable problems.',
      'Always order catch blocks from most specific to most general.',
      'Prefer try-with-resources for files, streams, and JDBC connections.',
      'Custom exceptions extend Exception (checked) or RuntimeException (unchecked).',
      'Full notes for Exceptions will be expanded here.',
    ],
  },
  {
    id: 'collections',
    title: 'Collections',
    status: 'Complete',
    concept: [
      'The Java Collections Framework provides standard interfaces (List, Set, Queue, Deque, Map) and ready-made implementations for storing and manipulating groups of objects.',
      'Most interfaces extend Collection<E>, while Map<K, V> is a separate root hierarchy for key-value pairs.',
      'Choosing the right implementation depends on ordering, uniqueness, null handling, thread safety, and time complexity of lookup/insert/delete.',
    ],
    whyItMatters:
      'Collections are heavily used in coding rounds (HashMap, ArrayList, PriorityQueue, ArrayDeque) and are a top source of core Java interview questions on HashMap internals and Comparable vs Comparator.',
    diagram: {
      title: 'Core Collections Hierarchy',
      showArrows: false,
      nodes: [
        'Iterable -> Collection',
        'List (ArrayList, LinkedList)',
        'Set (HashSet, TreeSet)',
        'Queue / Deque (ArrayDeque)',
        'Map (HashMap, TreeMap)',
      ],
      caption:
        'List, Set, and Queue extend Collection. Map sits outside Collection because it stores key-value entries instead of single elements.',
    },
    exampleCode: `import java.util.*;

public class CollectionsDemo {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>();
        list.add("Java");
        list.add("SQL");
        list.add("Java"); // duplicates allowed
        System.out.println("List: " + list);

        Set<String> set = new LinkedHashSet<>(list);
        System.out.println("Unique (order kept): " + set);

        String text = "java core java dsa";
        Map<String, Integer> freq = new LinkedHashMap<>();
        for (String word : text.split(" ")) {
            freq.put(word, freq.getOrDefault(word, 0) + 1);
        }
        System.out.println("Word count: " + freq);

        List<Integer> nums = new ArrayList<>(List.of(30, 10, 20));
        Collections.sort(nums);
        System.out.println("Sorted: " + nums);
        nums.sort(Comparator.reverseOrder());
        System.out.println("Reversed: " + nums);

        Deque<String> queue = new ArrayDeque<>();
        queue.offer("T1");
        queue.offer("T2");
        System.out.println("Polled: " + queue.poll() + ", Remaining: " + queue);
    }
}`,
    output: `List: [Java, SQL, Java]
Unique (order kept): [Java, SQL]
Word count: {java=2, core=1, dsa=1}
Sorted: [10, 20, 30]
Reversed: [30, 20, 10]
Polled: T1, Remaining: [T2]`,
    outputExplanation:
      'ArrayList preserves insertion order and allows duplicate "Java". Copying it into a LinkedHashSet removes the duplicate while keeping insertion order (a HashSet would also deduplicate, without guaranteed order). LinkedHashMap counts word frequencies in predictable order using getOrDefault(). Collections.sort sorts in natural ascending order, Comparator.reverseOrder() reverses it, and ArrayDeque acts as a FIFO queue where poll() removes "T1".',
    syntaxSummary: [
      {
        keyword: 'ArrayList vs LinkedList',
        rule: 'ArrayList: O(1) random get, amortized O(1) append. LinkedList: O(1) end insert/remove, O(n) random access.',
      },
      {
        keyword: 'HashSet / LinkedHashSet / TreeSet',
        rule: 'HashSet: O(1) avg, unordered. LinkedHashSet: keeps insertion order. TreeSet: O(log n), sorted.',
      },
      {
        keyword: 'HashMap / LinkedHashMap / TreeMap',
        rule: 'HashMap: O(1) avg lookup, 1 null key. LinkedHashMap: insertion/access order. TreeMap: O(log n), sorted keys.',
      },
      {
        keyword: 'PriorityQueue / ArrayDeque',
        rule: 'PriorityQueue is a min-heap by default. ArrayDeque is faster than legacy Stack for LIFO and Queue for FIFO.',
      },
      {
        keyword: 'Comparable vs Comparator',
        rule: 'Comparable defines natural order inside the class (compareTo). Comparator defines external custom order (compare).',
      },
      {
        keyword: 'List.of(...) / Map.of(...)',
        rule: 'Java 9+ factory methods that return unmodifiable collections and reject null elements/keys/values.',
      },
      {
        keyword: 'Iterator.remove()',
        rule: 'Safe way to delete elements while iterating; modifying directly inside for-each throws ConcurrentModificationException.',
      },
      {
        keyword: 'SequencedCollection (Java 21)',
        rule: 'Adds uniform getFirst(), getLast(), addFirst(), addLast(), and reversed() across ordered collections.',
      },
    ],
    commonMistakes: [
      'Removing elements from an ArrayList inside an enhanced for-each loop (throws ConcurrentModificationException).',
      'Using mutable objects as HashMap keys or overriding equals() without overriding hashCode().',
      'Calling .add() or .sort() on List.of(...) or Arrays.asList(...) expecting a resizable list (List.of is immutable; Arrays.asList is fixed-size).',
      'Forgetting that Collections only store reference types (use Integer instead of int).',
      'Using legacy Stack or Hashtable instead of ArrayDeque or ConcurrentHashMap.',
      'Assuming HashMap or HashSet iterates in insertion order (use LinkedHashMap or LinkedHashSet when order matters).',
    ],
    interviewQuestions: [
      {
        question: 'How does HashMap work internally in Java 8+?',
        answer:
          'HashMap hashes the key to pick a bucket index in an internal array. Entries with colliding hashes form a linked list in that bucket; once a bucket exceeds the treeify threshold (8 nodes) and the table is large enough (64), it converts to a balanced Red-Black tree for O(log n) worst-case lookup. Default load factor is 0.75, triggering resize (doubling capacity) when exceeded.',
      },
      {
        question: 'Why must equals() and hashCode() be overridden together?',
        answer:
          'The contract states that equal objects must return the same hashCode. If you override only equals(), HashMap/HashSet may place logically equal keys in different buckets and fail to find or deduplicate them.',
      },
      {
        question: 'What is the difference between Comparable and Comparator?',
        answer:
          'Comparable (java.lang) is implemented by the class itself via compareTo(T o) to define one natural ordering. Comparator (java.util) is implemented separately via compare(T a, T b) to support multiple custom sort orders without changing the class.',
      },
      {
        question: 'What is the difference between fail-fast and fail-safe iterators?',
        answer:
          'Fail-fast iterators (e.g., ArrayList, HashMap) throw ConcurrentModificationException immediately if the collection is structurally modified during iteration. Fail-safe/weakly consistent iterators (e.g., CopyOnWriteArrayList, ConcurrentHashMap) operate on a snapshot or handle concurrent changes without throwing.',
      },
      {
        question: 'When would you use ArrayList vs LinkedList?',
        answer:
          'Default to ArrayList in almost all cases because of O(1) indexed access and much better CPU cache locality. Consider LinkedList only if you rely heavily on frequent insertions/deletions via an existing ListIterator; for queue/deque operations prefer ArrayDeque.',
      },
    ],
    quickRevision: [
      'List allows duplicates and order; Set enforces uniqueness; Map stores key-value pairs (outside Collection).',
      'Default choices: ArrayList, HashSet, HashMap, ArrayDeque, and PriorityQueue (min-heap).',
      'Always override hashCode() whenever you override equals() for HashMap/HashSet keys.',
      'Use Iterator.remove() or removeIf() to delete while iterating and avoid ConcurrentModificationException.',
      'Java 21 adds SequencedCollection (getFirst, getLast, reversed) for uniform ordered collection APIs.',
    ],
  },
  {
    id: 'generics',
    title: 'Generics',
    status: 'Placeholder',
    concept: [
      'Generics let you parameterize classes, interfaces, and methods with types so errors are caught at compile time instead of runtime.',
      'Type arguments are removed during compilation through type erasure for backward compatibility.',
    ],
    whyItMatters:
      'Questions on wildcards (?, extends, super) and type erasure appear often in intermediate Java interviews.',
    diagram: {
      title: 'PECS Wildcard Rule (Placeholder)',
      nodes: ['? extends T (Producer)', 'List<T>', '? super T (Consumer)'],
      caption: 'Placeholder diagram: replace with subtype relationship SVG later.',
    },
    exampleCode: `import java.util.List;

public class GenericsDemo {
    public static <T> T first(List<T> items) {
        return items.get(0);
    }

    public static void main(String[] args) {
        System.out.println(first(List.of("Java", "21")));
    }
}`,
    output: `Java`,
    outputExplanation:
      'The generic method infers T as String from the argument and returns a strongly typed String without casting.',
    syntaxSummary: [
      { keyword: '<T>', rule: 'Type parameter placeholder for a class or method.' },
      { keyword: '<? extends T>', rule: 'Upper-bounded wildcard — safe for reading T values (Producer).' },
      { keyword: '<? super T>', rule: 'Lower-bounded wildcard — safe for writing T values (Consumer).' },
    ],
    commonMistakes: [
      'Assuming List<Integer> is a subtype of List<Number> (generics are invariant).',
      'Trying to use primitives like List<int> instead of wrapper types.',
    ],
    interviewQuestions: [
      {
        question: 'What is type erasure?',
        answer:
          'Placeholder: the compiler checks generic types and removes them from bytecode, replacing them with Object or their upper bound.',
      },
      {
        question: 'What does PECS stand for?',
        answer:
          'Placeholder: Producer Extends, Consumer Super — guide for choosing bounded wildcards.',
      },
      {
        question: 'Can you create new T() inside a generic class?',
        answer:
          'Placeholder: no, because T is erased at runtime; pass a Class<T> or Supplier<T> instead.',
      },
    ],
    quickRevision: [
      'Generics enforce type safety at compile time and eliminate casts.',
      'Java generics use type erasure at runtime.',
      'Remember PECS: Producer Extends, Consumer Super.',
      'Generic collections only accept reference types, not primitives.',
      'Full notes for Generics will be expanded here.',
    ],
  },
  {
    id: 'multithreading',
    title: 'Multithreading',
    status: 'Placeholder',
    concept: [
      'Multithreading lets a single process execute multiple paths of code concurrently to improve responsiveness and CPU utilization.',
      'Java provides Thread/Runnable, synchronized locks, ExecutorService pools, and Java 21 virtual threads.',
    ],
    whyItMatters:
      'Concurrency basics (race conditions, deadlock, volatile vs synchronized) are frequent interview topics.',
    diagram: {
      title: 'Thread Lifecycle (Placeholder)',
      nodes: ['NEW', 'RUNNABLE', 'BLOCKED / WAITING', 'TERMINATED'],
      caption: 'Placeholder diagram: replace with full state transition SVG later.',
    },
    exampleCode: `public class ThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> System.out.println("Worker running"));
        t.start();
        t.join();
        System.out.println("Main done");
    }
}`,
    output: `Worker running
Main done`,
    outputExplanation:
      'start() launches a new thread and join() makes main wait until the worker completes before printing.',
    syntaxSummary: [
      { keyword: 'start() vs run()', rule: 'start() spawns a new thread; calling run() executes on the current thread.' },
      { keyword: 'synchronized', rule: 'Ensures mutual exclusion and memory visibility on a monitor lock.' },
      { keyword: 'volatile', rule: 'Guarantees visibility across threads, but NOT atomicity for compound actions like x++.' },
    ],
    commonMistakes: [
      'Calling t.run() instead of t.start().',
      'Assuming volatile makes counter++ thread-safe.',
    ],
    interviewQuestions: [
      {
        question: 'Difference between synchronized and volatile?',
        answer:
          'Placeholder: volatile ensures visibility only; synchronized ensures both atomicity (locking) and visibility.',
      },
      {
        question: 'What causes a deadlock?',
        answer:
          'Placeholder: two or more threads waiting forever for locks held by each other in a cycle.',
      },
      {
        question: 'Runnable vs Callable?',
        answer:
          'Placeholder: Runnable returns void and cannot throw checked exceptions; Callable returns a result and can throw.',
      },
    ],
    quickRevision: [
      'Always call start(), never run(), to launch a thread.',
      'Prefer ExecutorService over manually creating raw threads.',
      'volatile solves visibility, not atomic read-modify-write.',
      'Prevent deadlocks by acquiring locks in a consistent order.',
      'Full notes for Multithreading will be expanded here.',
    ],
  },
  {
    id: 'java8',
    title: 'Java 8 (Lambda, Streams, Optional)',
    status: 'Placeholder',
    concept: [
      'Java 8 introduced functional-style programming with lambda expressions, functional interfaces, the Stream API, and Optional.',
      'Streams process collections declaratively as a pipeline of lazy intermediate operations ending in a terminal operation.',
    ],
    whyItMatters:
      'Almost every Java placement coding or interview round expects clean Stream one-liners and null-safe Optional usage.',
    diagram: {
      title: 'Stream Pipeline (Placeholder)',
      nodes: ['Source', 'filter / map', 'sorted', 'collect / reduce'],
      caption: 'Placeholder diagram: replace with lazy evaluation SVG later.',
    },
    exampleCode: `import java.util.*;

public class Java8Demo {
    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3, 4, 5);
        int sumEvenSquares = nums.stream()
                .filter(n -> n % 2 == 0)
                .mapToInt(n -> n * n)
                .sum();
        System.out.println("Sum: " + sumEvenSquares);

        Optional<String> opt = Optional.ofNullable(null);
        System.out.println(opt.orElse("Default"));
    }
}`,
    output: `Sum: 20
Default`,
    outputExplanation:
      'Even numbers (2, 4) are squared to (4, 16) and summed to 20. Optional wraps null and returns "Default" via orElse().',
    syntaxSummary: [
      { keyword: 'Predicate / Function / Consumer / Supplier', rule: 'Core functional interfaces in java.util.function.' },
      { keyword: 'filter / map / flatMap', rule: 'Lazy intermediate Stream operations.' },
      { keyword: 'Optional.orElse / orElseGet', rule: 'orElse evaluates eagerly; orElseGet invokes its Supplier only when empty.' },
    ],
    commonMistakes: [
      'Reusing a Stream after a terminal operation (throws IllegalStateException).',
      'Calling Optional.get() without checking isPresent() or using orElse().',
    ],
    interviewQuestions: [
      {
        question: 'map() vs flatMap()?',
        answer:
          'Placeholder: map transforms each element 1-to-1; flatMap flattens nested streams/collections into a single stream.',
      },
      {
        question: 'What is a functional interface?',
        answer:
          'Placeholder: an interface with exactly one abstract method (optionally marked @FunctionalInterface).',
      },
      {
        question: 'orElse() vs orElseGet()?',
        answer:
          'Placeholder: orElse() always builds the fallback value; orElseGet() only runs the lambda if Optional is empty.',
      },
    ],
    quickRevision: [
      'Streams do not mutate the original collection.',
      'Intermediate operations are lazy until a terminal operation runs.',
      'Use Optional mainly as return types, not fields or parameters.',
      'Method references (Class::method) shorten simple lambdas.',
      'Full notes for Java 8 will be expanded here.',
    ],
  },
  {
    id: 'java21',
    title: 'Java SE 21 features',
    status: 'Placeholder',
    concept: [
      'Java SE 21 (LTS) brings modern language and runtime features including virtual threads, pattern matching for switch, record patterns, and sequenced collections.',
      'Together with Java 17 LTS features (records, sealed classes, text blocks), Java 21 simplifies concise, concurrent backend code.',
    ],
    whyItMatters:
      'Product companies increasingly ask what changed between Java 8, 17, and 21 — especially virtual threads and records.',
    diagram: {
      title: 'Virtual Threads Model (Placeholder)',
      nodes: ['Many Virtual Threads', 'JVM Scheduler', 'Few Carrier Threads', 'OS'],
      caption: 'Placeholder diagram: replace with carrier-thread mounting SVG later.',
    },
    exampleCode: `public class Java21Demo {
    record Point(int x, int y) {}

    public static String describe(Object obj) {
        return switch (obj) {
            case Point(int x, int y) -> "Point(" + x + ", " + y + ")";
            case String s -> "Text: " + s;
            case null -> "Null value";
            default -> "Other";
        };
    }

    public static void main(String[] args) {
        System.out.println(describe(new Point(3, 4)));
    }
}`,
    output: `Point(3, 4)`,
    outputExplanation:
      'Pattern matching for switch deconstructs the record Point directly into x and y and formats the result.',
    syntaxSummary: [
      { keyword: 'record', rule: 'Compact immutable data carrier generating constructor, accessors, equals, hashCode, toString.' },
      { keyword: 'Thread.startVirtualThread(...)', rule: 'Creates lightweight JVM-managed threads suited for high-concurrency I/O.' },
      { keyword: 'case Point(int x, int y)', rule: 'Record pattern matching inside switch or instanceof.' },
    ],
    commonMistakes: [
      'Using virtual threads for heavy CPU-bound loops (they shine for blocking I/O).',
      'Assuming records can extend another class (they implicitly extend java.lang.Record and are final).',
    ],
    interviewQuestions: [
      {
        question: 'What are virtual threads in Java 21?',
        answer:
          'Placeholder: lightweight threads managed by the JVM that unmount from OS carrier threads during blocking I/O, allowing millions of concurrent tasks.',
      },
      {
        question: 'What is a sequenced collection?',
        answer:
          'Placeholder: an interface family adding getFirst(), getLast(), addFirst(), addLast(), and reversed() to ordered collections.',
      },
      {
        question: 'What does pattern matching for switch enable?',
        answer:
          'Placeholder: matching types, null, guards (when), and record components safely with exhaustiveness checks.',
      },
    ],
    quickRevision: [
      'Java 21 is a Long-Term Support (LTS) release.',
      'Virtual threads scale blocking I/O concurrency cheaply.',
      'Record patterns deconstruct records directly in instanceof and switch.',
      'switch now supports type patterns, null cases, and when guards.',
      'Full notes for Java SE 21 features will be expanded here.',
    ],
  },
  {
    id: 'jdbc',
    title: 'JDBC',
    status: 'Placeholder',
    concept: [
      'JDBC (Java Database Connectivity) is the standard Java API for connecting to relational databases, executing SQL, and processing ResultSets.',
      'Always prefer PreparedStatement over Statement to prevent SQL injection and improve query plan reuse.',
    ],
    whyItMatters:
      'Backend and full-stack placement roles expect familiarity with PreparedStatement, transactions, and closing connections safely.',
    diagram: {
      title: 'JDBC Call Flow (Placeholder)',
      nodes: ['Java App', 'DriverManager', 'Connection', 'PreparedStatement', 'ResultSet'],
      caption: 'Placeholder diagram: replace with DB round-trip SVG later.',
    },
    exampleCode: `import java.sql.*;

public class JdbcDemo {
    public static void main(String[] args) throws SQLException {
        String url = "jdbc:postgresql://localhost:5432/study";
        String sql = "SELECT name FROM students WHERE id = ?";

        try (Connection conn = DriverManager.getConnection(url, "user", "pass");
             PreparedStatement ps = conn.prepareStatement(sql)) {
            ps.setInt(1, 101);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    System.out.println(rs.getString("name"));
                }
            }
        }
    }
}`,
    output: `Alice   (assuming row id=101 has name='Alice' and DB is running)`,
    outputExplanation:
      'PreparedStatement safely binds parameter 1 to 101, runs the query, reads the first row if present, and try-with-resources closes everything automatically.',
    syntaxSummary: [
      { keyword: 'Connection', rule: 'Represents an active database session; supports commit() and rollback().' },
      { keyword: 'PreparedStatement', rule: 'Precompiled parameterized query that blocks SQL injection.' },
      { keyword: 'executeQuery / executeUpdate', rule: 'executeQuery returns ResultSet (SELECT); executeUpdate returns row count (INSERT/UPDATE/DELETE).' },
    ],
    commonMistakes: [
      'Building SQL strings with user input concatenation instead of ? placeholders.',
      'Leaking Connection/Statement/ResultSet handles by omitting try-with-resources.',
    ],
    interviewQuestions: [
      {
        question: 'Statement vs PreparedStatement?',
        answer:
          'Placeholder: PreparedStatement uses bound parameters, prevents SQL injection, and can be precompiled by the DB.',
      },
      {
        question: 'How do you manage transactions in JDBC?',
        answer:
          'Placeholder: setAutoCommit(false), run statements, call commit() on success or rollback() in catch.',
      },
      {
        question: 'Why use a connection pool like HikariCP?',
        answer:
          'Placeholder: opening raw DB connections per request is expensive; pools reuse existing connections.',
      },
    ],
    quickRevision: [
      'Use PreparedStatement to prevent SQL injection.',
      'Always close JDBC resources with try-with-resources.',
      'JDBC indexes for ? parameters and ResultSet columns start at 1.',
      'Turn off auto-commit to group writes in a transaction.',
      'Full notes for JDBC will be expanded here.',
    ],
  },
  {
    id: 'design-patterns',
    title: 'Design Patterns',
    status: 'Placeholder',
    concept: [
      'Design patterns are reusable solutions to common object-oriented design problems.',
      'They fall into three groups: Creational (Singleton, Factory, Builder), Structural (Adapter, Decorator), and Behavioral (Strategy, Observer).',
    ],
    whyItMatters:
      'Interviewers often ask you to implement thread-safe Singleton or pick a pattern for a small design scenario.',
    diagram: {
      title: 'Pattern Categories (Placeholder)',
      showArrows: false,
      nodes: ['Creational', 'Structural', 'Behavioral'],
      caption: 'Placeholder diagram: replace with pattern map SVG later.',
    },
    exampleCode: `public class SingletonDemo {
    private static volatile SingletonDemo instance;

    private SingletonDemo() {}

    public static SingletonDemo getInstance() {
        if (instance == null) {
            synchronized (SingletonDemo.class) {
                if (instance == null) {
                    instance = new SingletonDemo();
                }
            }
        }
        return instance;
    }

    public static void main(String[] args) {
        System.out.println(getInstance() == getInstance());
    }
}`,
    output: `true`,
    outputExplanation:
      'Double-checked locking with volatile ensures only one instance is created across threads, so both calls return the exact same reference.',
    syntaxSummary: [
      { keyword: 'Singleton', rule: 'Ensures one class instance with a global access point.' },
      { keyword: 'Factory', rule: 'Delegates object creation logic to a helper method/class.' },
      { keyword: 'Builder', rule: 'Constructs complex objects step-by-step with readable calls.' },
    ],
    commonMistakes: [
      'Omitting volatile in double-checked locking Singleton (risks partially constructed object visibility).',
      'Overusing patterns where a simple class or function is clearer.',
    ],
    interviewQuestions: [
      {
        question: 'Why is enum a good way to implement Singleton in Java?',
        answer:
          'Placeholder: enum Singletons are concise, thread-safe, and protected against reflection and serialization issues.',
      },
      {
        question: 'Factory vs Builder pattern?',
        answer:
          'Placeholder: Factory picks which subtype to create; Builder constructs one complex object with many optional parameters.',
      },
      {
        question: 'Give a JDK example of a design pattern.',
        answer:
          'Placeholder: Runtime.getRuntime() (Singleton), Collections.sort with Comparator (Strategy), Java I/O streams (Decorator).',
      },
    ],
    quickRevision: [
      'Creational: Singleton, Factory, Builder.',
      'Structural: Adapter, Decorator, Proxy.',
      'Behavioral: Strategy, Observer, Template Method.',
      'In Java, double-checked locking Singleton requires volatile.',
      'Full notes for Design Patterns will be expanded here.',
    ],
  },
];
