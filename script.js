
// ═══════════════════════════════════════════════════════
//  QUESTION BANK
// ═══════════════════════════════════════════════════════
const QB = {
  bca: {
    "C Programming": {
      icon: "💻", count: 12,
      questions: [
        { q: "Which of the following is the correct way to declare a pointer in C?", opts: ["int ptr;", "int *ptr;", "ptr int;", "*ptr int;"], ans: 1, exp: "In C, a pointer is declared by putting an asterisk (*) before the variable name, like int *ptr; — this tells the compiler ptr holds a memory address of an integer." },
        { q: "What is the output of: printf(\"%d\", sizeof(char));", opts: ["2", "4", "1", "8"], ans: 2, exp: "sizeof(char) always returns 1 byte in C, as char is the smallest addressable unit of memory." },
        { q: "Which storage class makes a variable retain its value between function calls?", opts: ["auto", "register", "static", "extern"], ans: 2, exp: "The static storage class persists a variable's value across multiple function calls by storing it in the data segment rather than the stack." },
        { q: "What does 'malloc' return when memory allocation fails?", opts: ["0", "NULL", "-1", "undefined"], ans: 1, exp: "On failure, malloc() returns NULL. Always check the return value before using the pointer to avoid segmentation faults." },
        { q: "Which header file is needed for string functions like strlen()?", opts: ["<stdlib.h>", "<string.h>", "<stdio.h>", "<math.h>"], ans: 1, exp: "String manipulation functions such as strlen, strcpy, strcat are declared in <string.h>." },
        { q: "What is a 'dangling pointer' in C?", opts: ["A pointer to NULL", "A pointer that is not initialized", "A pointer to a freed/deallocated memory", "A pointer to a constant"], ans: 2, exp: "A dangling pointer points to memory that has already been freed (via free()) — dereferencing it leads to undefined behavior." },
        { q: "In C, arrays are passed to functions as:", opts: ["Copies of all elements", "Pointer to the first element", "Reference to last element", "By value always"], ans: 1, exp: "When an array is passed to a function, C actually passes a pointer to its first element — changes inside the function affect the original array." },
        { q: "Which operator is used to access members of a structure through a pointer?", opts: [".", "->", "::", "&"], ans: 1, exp: "The arrow operator (->) is used to access structure members via a pointer. ptr->member is equivalent to (*ptr).member." },
        { q: "What is the difference between '==' and '=' in C?", opts: ["No difference", "'==' assigns, '=' compares", "'==' compares, '=' assigns", "Both compare values"], ans: 2, exp: "'==' is the equality comparison operator, while '=' is the assignment operator. A common bug is using '=' in an if-condition." },
        { q: "Recursion in C requires which of the following?", opts: ["A loop", "A base case to terminate", "Global variables", "Multiple return types"], ans: 1, exp: "Every recursive function must have a base case — the condition under which it stops calling itself, preventing infinite recursion." },
        { q: "What does 'printf(\"%p\", &x)' print?", opts: ["Value of x", "Address of x", "Pointer size", "NULL"], ans: 1, exp: "%p format specifier prints the memory address of the variable. &x gives the address of variable x." },
        { q: "Which of these is a valid way to free dynamically allocated memory?", opts: ["delete ptr;", "free(ptr);", "dealloc(ptr);", "remove(ptr);"], ans: 1, exp: "free() is the standard C library function to deallocate memory that was previously allocated by malloc, calloc, or realloc." },
      ]
    },
    "Data Structures": {
      icon: "🗂️", count: 12,
      questions: [
        { q: "What is the time complexity of binary search on a sorted array?", opts: ["O(n)", "O(n²)", "O(log n)", "O(1)"], ans: 2, exp: "Binary search halves the search space with every comparison, giving a time complexity of O(log n) — very efficient for large sorted arrays." },
        { q: "Which data structure uses LIFO (Last In, First Out) order?", opts: ["Queue", "Stack", "Linked List", "Tree"], ans: 1, exp: "A stack follows LIFO — the last element pushed in is the first to be popped out. Think of a pile of plates." },
        { q: "In a complete binary tree with n nodes, what is the height?", opts: ["n", "n/2", "⌊log₂ n⌋", "2n"], ans: 2, exp: "A complete binary tree of n nodes has height ⌊log₂ n⌋. Each level doubles the capacity, so height grows logarithmically." },
        { q: "Which traversal of a BST gives nodes in sorted order?", opts: ["Pre-order", "Post-order", "In-order", "Level-order"], ans: 2, exp: "In-order traversal (Left → Root → Right) of a Binary Search Tree visits all nodes in ascending (sorted) order." },
        { q: "What is the worst-case time complexity of QuickSort?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: 1, exp: "QuickSort's worst case is O(n²), occurring when the pivot is always the smallest or largest element (e.g., already sorted array with naive pivot choice)." },
        { q: "Which data structure is best suited for implementing a priority queue?", opts: ["Array", "Stack", "Heap", "Queue"], ans: 2, exp: "A Heap (min or max) provides O(log n) insertion and O(1) or O(log n) extraction of the minimum/maximum — ideal for priority queues." },
        { q: "What is a hash collision?", opts: ["Two keys with the same hash value", "Memory overflow in a table", "Duplicate data in an array", "A broken hash function"], ans: 0, exp: "A collision occurs when two different keys produce the same hash value and map to the same index. Resolved via chaining or open addressing." },
        { q: "The adjacency matrix of a graph with n vertices has size:", opts: ["n", "n²", "2n", "n log n"], ans: 1, exp: "An adjacency matrix for n vertices is an n×n matrix, so it has n² cells — which can be memory-intensive for sparse graphs." },
        { q: "Dijkstra's algorithm finds:", opts: ["Minimum spanning tree", "Longest path", "Shortest path from a source", "Topological sort"], ans: 2, exp: "Dijkstra's algorithm computes the shortest path from a single source vertex to all other vertices in a weighted graph with non-negative edges." },
        { q: "What does 'amortized' O(1) mean for dynamic arrays?", opts: ["Every operation is O(1)", "Average O(1) per operation over many operations", "Best case O(1)", "Worst case O(1)"], ans: 1, exp: "Amortized O(1) means that while some operations are expensive (e.g., array resizing), the average cost per operation over a sequence is O(1)." },
        { q: "Which sorting algorithm is stable and has O(n log n) average complexity?", opts: ["Selection Sort", "Bubble Sort", "Merge Sort", "Quick Sort"], ans: 2, exp: "Merge Sort is both stable (preserves relative order of equal elements) and guarantees O(n log n) time in all cases." },
        { q: "A doubly linked list node has:", opts: ["One pointer (next)", "Two pointers (prev and next)", "Three pointers", "No pointers"], ans: 1, exp: "Each node in a doubly linked list holds two pointers — one to the next node and one to the previous — enabling traversal in both directions." },
      ]
    },
    "DBMS": {
      icon: "🗃️", count: 10,
      questions: [
        { q: "What does ACID stand for in databases?", opts: ["Atomicity, Consistency, Isolation, Durability", "Availability, Consistency, Isolation, Data", "Atomicity, Concurrency, Integrity, Durability", "Access, Consistency, Index, Data"], ans: 0, exp: "ACID properties ensure reliable transaction processing: Atomicity (all-or-nothing), Consistency (valid state), Isolation (concurrent independence), Durability (committed data persists)." },
        { q: "Which normal form eliminates transitive dependencies?", opts: ["1NF", "2NF", "3NF", "BCNF"], ans: 2, exp: "Third Normal Form (3NF) eliminates transitive dependencies — where a non-key attribute depends on another non-key attribute, not directly on the primary key." },
        { q: "A foreign key in a relational database:", opts: ["Uniquely identifies each row", "References the primary key of another table", "Cannot have NULL values", "Is always indexed automatically"], ans: 1, exp: "A foreign key creates a referential integrity constraint by linking to the primary key of another table, ensuring relational consistency." },
        { q: "What is a deadlock in DBMS?", opts: ["A database crash", "Two or more transactions permanently blocking each other", "Slow query execution", "Index corruption"], ans: 1, exp: "A deadlock occurs when two transactions each hold a resource the other needs, creating a circular wait. DBMS resolves this via detection and rollback." },
        { q: "Which SQL clause filters rows after grouping?", opts: ["WHERE", "GROUP BY", "HAVING", "ORDER BY"], ans: 2, exp: "The HAVING clause filters grouped results (after GROUP BY), whereas WHERE filters individual rows before grouping." },
        { q: "What is the purpose of an index in a database?", opts: ["To ensure uniqueness", "To speed up data retrieval", "To define relationships", "To encrypt data"], ans: 1, exp: "An index is a data structure (typically a B-tree) that allows the database engine to find rows much faster without scanning the entire table." },
        { q: "The 'SELECT DISTINCT' query:", opts: ["Selects all duplicate rows", "Removes duplicate rows from the result", "Selects only NULL values", "Joins two tables"], ans: 1, exp: "DISTINCT eliminates duplicate rows from a query result set, returning only unique combinations of the specified columns." },
        { q: "Which is NOT a type of SQL JOIN?", opts: ["INNER JOIN", "OUTER JOIN", "CROSS JOIN", "CIRCLE JOIN"], ans: 3, exp: "CIRCLE JOIN does not exist in SQL. Standard joins are INNER, LEFT/RIGHT OUTER, FULL OUTER, and CROSS JOIN." },
        { q: "What does the SQL ROLLBACK command do?", opts: ["Commits a transaction", "Undoes a transaction's changes", "Deletes a table", "Reindexes a database"], ans: 1, exp: "ROLLBACK undoes all changes made in the current transaction, restoring the database to its state before the transaction began." },
        { q: "In ER modeling, a 'weak entity':", opts: ["Has a composite key", "Cannot exist without a parent entity", "Has no attributes", "Is a subtype entity"], ans: 1, exp: "A weak entity depends on a strong (parent) entity for its existence and cannot be uniquely identified by its own attributes alone — it needs a partial key combined with its parent's key." },
      ]
    },
    "Networking": {
      icon: "🌐", count: 10,
      questions: [
        { q: "Which layer of the OSI model is responsible for routing?", opts: ["Data Link Layer", "Network Layer", "Transport Layer", "Session Layer"], ans: 1, exp: "The Network Layer (Layer 3) handles logical addressing (IP addresses) and routing packets from source to destination across multiple networks." },
        { q: "What does DNS stand for?", opts: ["Dynamic Network System", "Domain Name System", "Data Node Service", "Distributed Network Stack"], ans: 1, exp: "DNS (Domain Name System) translates human-readable domain names like www.example.com into IP addresses that computers can use." },
        { q: "The maximum segment size (MSS) in TCP is negotiated during:", opts: ["Data transfer", "Connection termination", "Three-way handshake", "ICMP exchange"], ans: 2, exp: "During TCP's three-way handshake (SYN, SYN-ACK, ACK), endpoints exchange options including the Maximum Segment Size (MSS) each side can receive." },
        { q: "What is the range of private IP addresses for Class C networks?", opts: ["10.0.0.0 – 10.255.255.255", "172.16.0.0 – 172.31.255.255", "192.168.0.0 – 192.168.255.255", "169.254.0.0 – 169.254.255.255"], ans: 2, exp: "Class C private range is 192.168.0.0 to 192.168.255.255, commonly used in home and small office networks." },
        { q: "Which protocol is used to assign IP addresses automatically to devices?", opts: ["ARP", "DHCP", "ICMP", "FTP"], ans: 1, exp: "DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses, subnet masks, gateways, and DNS servers to network devices." },
        { q: "What is the purpose of a subnet mask?", opts: ["To encrypt data", "To separate the network and host portions of an IP address", "To identify the MAC address", "To define port numbers"], ans: 1, exp: "A subnet mask distinguishes the network portion from the host portion of an IP address, enabling subnetting and efficient routing." },
        { q: "HTTP operates at which OSI layer?", opts: ["Layer 3", "Layer 4", "Layer 6", "Layer 7"], ans: 3, exp: "HTTP is an application-layer (Layer 7) protocol. It relies on TCP at Layer 4 and IP at Layer 3 for actual data transmission." },
        { q: "What is the difference between TCP and UDP?", opts: ["TCP is faster, UDP is reliable", "TCP is reliable and connection-oriented; UDP is faster but unreliable", "They are the same", "UDP is connection-oriented"], ans: 1, exp: "TCP provides reliability through acknowledgements, sequencing, and flow control. UDP is connectionless and faster but offers no delivery guarantee." },
        { q: "A MAC address consists of how many bits?", opts: ["32 bits", "64 bits", "48 bits", "128 bits"], ans: 2, exp: "A MAC (Media Access Control) address is 48 bits (6 bytes) long, typically written as 6 colon-separated hex pairs like AA:BB:CC:DD:EE:FF." },
        { q: "Which device operates at the Data Link Layer?", opts: ["Router", "Hub", "Switch", "Repeater"], ans: 2, exp: "A switch operates at Layer 2 (Data Link Layer) and uses MAC addresses to forward frames only to the intended recipient port, unlike a hub which broadcasts." },
      ]
    },
    "Web Technology": {
      icon: "🕸️", count: 10,
      questions: [
        { q: "What does HTML stand for?", opts: ["High-Level Text Markup Language", "HyperText Markup Language", "Hyperlink and Text Marking Language", "Home Tool Markup Language"], ans: 1, exp: "HTML stands for HyperText Markup Language — the standard markup language for structuring web pages and their content." },
        { q: "Which CSS property controls the space between the content and its border?", opts: ["margin", "border-spacing", "padding", "gap"], ans: 2, exp: "padding controls space inside an element between its content and border. margin controls space outside the element between it and others." },
        { q: "What is the purpose of the 'async' attribute in a <script> tag?", opts: ["Defers script until page load", "Executes script asynchronously as soon as it downloads", "Blocks page rendering", "Loads script from a CDN"], ans: 1, exp: "async downloads the script asynchronously without blocking HTML parsing, and executes it as soon as it's ready — order of execution is not guaranteed." },
        { q: "REST stands for:", opts: ["Representational State Transfer", "Remote Event State Technology", "Relational Schema Transfer", "Resource Endpoint State Transfer"], ans: 0, exp: "REST (Representational State Transfer) is an architectural style for distributed hypermedia systems, using standard HTTP methods to interact with resources." },
        { q: "In JavaScript, what does 'closure' mean?", opts: ["A function that returns nothing", "A function accessing variables from its outer scope even after outer function returns", "A method that closes connections", "An IIFE pattern"], ans: 1, exp: "A closure is when an inner function retains access to variables from its enclosing scope, even after the outer function has finished executing." },
        { q: "Which HTTP status code indicates 'Not Found'?", opts: ["200", "301", "403", "404"], ans: 3, exp: "HTTP 404 means the requested resource was not found on the server. 200 = OK, 301 = Redirect, 403 = Forbidden." },
        { q: "What is the box model in CSS?", opts: ["A 3D design tool", "Content + Padding + Border + Margin structure of every HTML element", "A JavaScript animation API", "A grid layout system"], ans: 1, exp: "The CSS box model describes every element as a rectangular box: content → padding → border → margin, layered outward." },
        { q: "localStorage in the browser:", opts: ["Stores data for one session only", "Stores data with no expiry, persisting across sessions", "Stores data on the server", "Is encrypted automatically"], ans: 1, exp: "localStorage stores data indefinitely (no expiry) on the client side, persisting even when the browser is closed and reopened." },
        { q: "What does CORS stand for?", opts: ["Cross-Origin Resource Sharing", "Content-Only Request System", "Cross-Object Routing Service", "Cache-Oriented Response Standard"], ans: 0, exp: "CORS (Cross-Origin Resource Sharing) is a browser security mechanism that controls how web pages can request resources from a different domain." },
        { q: "What is the purpose of DOCTYPE declaration in HTML?", opts: ["Defines the page language", "Tells the browser which HTML version to use for rendering", "Links CSS to HTML", "Sets the character encoding"], ans: 1, exp: "DOCTYPE (Document Type Declaration) instructs the browser to render the page in standards mode according to the specified HTML version." },
      ]
    },
    "Operating Systems": {
      icon: "⚙️", count: 10,
      questions: [
        { q: "What is 'thrashing' in OS memory management?", opts: ["CPU running at 100%", "Excessive paging causing low CPU utilization", "Memory leakage", "Too many processes running"], ans: 1, exp: "Thrashing occurs when the OS spends more time swapping pages than executing processes, drastically reducing CPU utilization." },
        { q: "Which scheduling algorithm can lead to starvation?", opts: ["Round Robin", "FCFS", "Priority Scheduling", "SRTF"], ans: 2, exp: "Priority Scheduling can cause starvation — low-priority processes may wait indefinitely if high-priority processes keep arriving. Solved by aging." },
        { q: "What is a semaphore used for?", opts: ["Encrypting data", "Controlling access to shared resources", "Managing file I/O", "Tracking CPU time"], ans: 1, exp: "Semaphores are synchronization primitives that control access to shared resources in concurrent environments, preventing race conditions." },
        { q: "Virtual memory allows:", opts: ["Faster CPU execution", "Programs to use more memory than physically available", "Permanent data storage", "Network communication"], ans: 1, exp: "Virtual memory extends available memory by using disk space (swap) as secondary memory, letting programs use address spaces larger than physical RAM." },
        { q: "In Unix, which system call creates a new process?", opts: ["exec()", "wait()", "fork()", "spawn()"], ans: 2, exp: "fork() creates a new process (child) by duplicating the calling (parent) process. The child gets a copy of the parent's address space." },
        { q: "What is a race condition?", opts: ["A competitive CPU benchmark", "Outcome depends on the sequence of uncontrolled concurrent operations", "Fastest algorithm selection", "Deadlock resolution"], ans: 1, exp: "A race condition occurs when multiple threads/processes access shared data concurrently and the outcome depends on which one runs first — leading to unpredictable bugs." },
        { q: "The page replacement algorithm with lowest page fault rate (theoretically) is:", opts: ["FIFO", "LRU", "OPT (Optimal)", "Clock"], ans: 2, exp: "The Optimal (OPT) algorithm replaces the page not used for the longest time in the future — it's theoretically best but impractical since future is unknown." },
        { q: "Kernel mode vs User mode — what's the key difference?", opts: ["Kernel mode is slower", "Kernel mode has unrestricted hardware access; User mode is restricted", "User mode has more memory", "No real difference in modern OS"], ans: 1, exp: "Kernel mode (ring 0) can execute any CPU instruction and access all hardware. User mode (ring 3) is restricted and must use system calls to request kernel services." },
        { q: "Which file system is default in Linux?", opts: ["NTFS", "FAT32", "ext4", "HFS+"], ans: 2, exp: "ext4 (Fourth Extended Filesystem) is the default and most widely used file system in Linux distributions, offering journaling and large file support." },
        { q: "What does IPC stand for?", opts: ["Internet Protocol Configuration", "Inter-Process Communication", "Internal Processor Cache", "Input/Process Control"], ans: 1, exp: "IPC (Inter-Process Communication) refers to mechanisms like pipes, message queues, shared memory, and sockets that allow processes to exchange data." },
      ]
    },
  },
  mca: {
    "Algorithms": {
      icon: "🧮", count: 10,
      questions: [
        { q: "What is the time complexity of Kruskal's algorithm for a graph with V vertices and E edges?", opts: ["O(V²)", "O(E log E)", "O(V + E)", "O(E²)"], ans: 1, exp: "Kruskal's algorithm sorts all edges in O(E log E) and then uses union-find for E edges — total O(E log E), which dominates." },
        { q: "Which algorithmic paradigm is used by Fibonacci with memoization?", opts: ["Greedy", "Divide & Conquer", "Dynamic Programming", "Backtracking"], ans: 2, exp: "Memoization stores subproblem results to avoid recomputation — this is top-down Dynamic Programming, reducing Fibonacci from O(2ⁿ) to O(n)." },
        { q: "What is the optimal substructure property?", opts: ["A solution uses minimum memory", "An optimal solution contains optimal solutions to subproblems", "All subproblems are equal in size", "Backtracking is always used"], ans: 1, exp: "Optimal substructure means the optimal solution to a problem can be constructed from optimal solutions to its subproblems — a prerequisite for both DP and greedy algorithms." },
        { q: "Which of these is an NP-complete problem?", opts: ["Binary Search", "Merge Sort", "Travelling Salesman (decision)", "Dijkstra's Shortest Path"], ans: 2, exp: "The Travelling Salesman Problem (decision version — is there a tour ≤ k?) is NP-complete. Binary Search and Merge Sort are polynomial-time algorithms." },
        { q: "P vs NP: What does it mean if P = NP?", opts: ["All problems become unsolvable", "Every efficiently verifiable problem would also be efficiently solvable", "Quantum computers are impossible", "Cryptography becomes secure"], ans: 1, exp: "If P = NP, every problem whose solution can be verified quickly (NP) could also be solved quickly (P) — this would break most modern cryptography and transform computing." },
        { q: "The Floyd-Warshall algorithm computes:", opts: ["Single-source shortest paths", "All-pairs shortest paths", "Minimum spanning tree", "Maximum flow"], ans: 1, exp: "Floyd-Warshall computes shortest paths between ALL pairs of vertices in O(V³) time using dynamic programming on intermediate vertices." },
        { q: "What is the amortized time complexity of a splay tree access?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: 1, exp: "Splay trees have O(log n) amortized time per access — recently accessed elements are moved to the root via splaying, giving good locality in practice." },
        { q: "A 'greedy algorithm' makes the choice that:", opts: ["Minimizes future cost perfectly", "Looks the best at each step without reconsidering", "Explores all possibilities", "Divides the problem exactly in half"], ans: 1, exp: "Greedy algorithms make the locally optimal choice at each step, hoping it leads to a globally optimal solution. Works for some problems (Huffman, Kruskal's) but not all." },
        { q: "The master theorem applies to recurrences of the form:", opts: ["T(n) = T(n-1) + f(n)", "T(n) = aT(n/b) + f(n)", "T(n) = T(n/2) * f(n)", "T(n) = n·T(n-1)"], ans: 1, exp: "The Master Theorem provides time complexity solutions for divide-and-conquer recurrences of the form T(n) = aT(n/b) + f(n), comparing f(n) to n^(log_b a)." },
        { q: "Topological sort is applicable on which type of graph?", opts: ["Undirected weighted graph", "Directed Acyclic Graph (DAG)", "Complete bipartite graph", "Any connected graph"], ans: 1, exp: "Topological sort is only valid on DAGs (Directed Acyclic Graphs) — it produces a linear ordering of vertices such that every directed edge u→v has u before v." },
      ]
    },
    "OOP with Java": {
      icon: "☕", count: 10,
      questions: [
        { q: "What is the difference between method overloading and overriding?", opts: ["Both are the same", "Overloading is compile-time polymorphism; overriding is runtime", "Overriding is only for static methods", "Overloading requires inheritance"], ans: 1, exp: "Overloading resolves at compile-time (same name, different parameters). Overriding happens at runtime where a subclass replaces a parent's method — this is runtime polymorphism." },
        { q: "Which keyword prevents a method from being overridden in Java?", opts: ["static", "abstract", "final", "private"], ans: 2, exp: "The final keyword on a method prevents subclasses from overriding it. final on a class prevents inheritance entirely." },
        { q: "What is the purpose of the 'interface' keyword in Java?", opts: ["Creates an abstract class", "Defines a contract with abstract methods a class must implement", "Instantiates objects", "Defines a singleton"], ans: 1, exp: "An interface defines a contract — it declares method signatures (and optionally default implementations in Java 8+) that implementing classes must fulfill." },
        { q: "In Java, all objects inherit from:", opts: ["Runnable", "Serializable", "Object", "Class"], ans: 2, exp: "java.lang.Object is the root of the class hierarchy in Java — every class implicitly extends Object, inheriting methods like toString(), equals(), and hashCode()." },
        { q: "What does 'encapsulation' mean in OOP?", opts: ["Hiding irrelevant implementation details by bundling data and methods", "Multiple inheritance", "Writing one method for multiple types", "Inheriting from multiple classes"], ans: 0, exp: "Encapsulation bundles data (fields) and methods that operate on the data into a single unit (class), hiding internal state and requiring controlled access via getters/setters." },
        { q: "Which design pattern ensures a class has only one instance?", opts: ["Factory", "Observer", "Singleton", "Decorator"], ans: 2, exp: "The Singleton pattern restricts instantiation to exactly one object, providing a global access point — useful for configurations, loggers, and connection pools." },
        { q: "What is the output of: System.out.println(10 + 20 + \"30\");?", opts: ["102030", "3030", "10 + 20 + 30", "Compile error"], ans: 1, exp: "Java evaluates left-to-right: 10 + 20 = 30 (int), then 30 + \"30\" = \"3030\" (string concatenation). Output is 3030." },
        { q: "Which collection allows null keys in Java?", opts: ["TreeMap", "Hashtable", "HashMap", "ConcurrentHashMap"], ans: 2, exp: "HashMap allows one null key and multiple null values. TreeMap does not allow null keys (it uses comparators). Hashtable prohibits null keys entirely." },
        { q: "What is the difference between '==' and '.equals()' in Java?", opts: ["Same thing", "'==' checks reference equality; '.equals()' checks logical equality", "'.equals()' only works on strings", "'==' is slower"], ans: 1, exp: "'==' checks if two references point to the exact same object in memory. .equals() checks logical/value equality (overridden by String, Integer, etc.)." },
        { q: "A checked exception in Java:", opts: ["Extends RuntimeException", "Must be declared or caught at compile time", "Is ignored by the JVM", "Cannot be caught"], ans: 1, exp: "Checked exceptions extend Exception (not RuntimeException) and must be handled via try-catch or declared with throws in the method signature — enforced at compile time." },
      ]
    },
    "Cloud Computing": {
      icon: "☁️", count: 10,
      questions: [
        { q: "What does IaaS stand for?", opts: ["Internet as a Service", "Infrastructure as a Service", "Integration as a Service", "Information and a Service"], ans: 1, exp: "IaaS (Infrastructure as a Service) provides virtualized computing resources — servers, storage, networking — over the internet. Examples: AWS EC2, Azure VMs, Google Compute Engine." },
        { q: "What is horizontal scaling (scale-out)?", opts: ["Increasing CPU/RAM of a single server", "Adding more servers to distribute the load", "Moving to a bigger datacenter", "Migrating from cloud to on-premise"], ans: 1, exp: "Horizontal scaling (scale-out) adds more identical machines to a pool, distributing load across them. Contrasts with vertical scaling (scale-up) which upgrades a single machine." },
        { q: "Which cloud deployment model is exclusively used by a single organization?", opts: ["Public cloud", "Hybrid cloud", "Community cloud", "Private cloud"], ans: 3, exp: "A private cloud is dedicated to a single organization — offering greater control, security, and compliance but at higher cost than public cloud." },
        { q: "What is a CDN (Content Delivery Network) used for?", opts: ["Database sharding", "Storing encryption keys", "Delivering static content from servers close to users", "Running serverless functions"], ans: 2, exp: "A CDN caches static content (images, JS, CSS) on edge servers geographically close to users, reducing latency and load on origin servers." },
        { q: "Serverless computing means:", opts: ["No servers exist anywhere", "Developers don't manage servers; cloud provider scales automatically", "Only client-side code runs", "On-premises only deployment"], ans: 1, exp: "In serverless (like AWS Lambda, Azure Functions), developers write functions without managing infrastructure. The cloud provider auto-scales, and you pay only for execution time." },
        { q: "Docker containers are different from VMs because:", opts: ["Containers include a full OS kernel", "Containers share the host OS kernel and are lighter-weight", "VMs are faster to start", "Containers cannot run on Linux"], ans: 1, exp: "Containers share the host OS kernel and isolate processes — they're much lighter and faster to start than VMs which virtualize an entire hardware stack including OS." },
        { q: "What is 'elasticity' in cloud computing?", opts: ["Data encryption flexibility", "Ability to dynamically scale resources up or down based on demand", "High availability guarantee", "Multi-region redundancy"], ans: 1, exp: "Elasticity is the ability to automatically provision and deprovision resources in response to workload changes — a core cloud benefit that reduces over-provisioning." },
        { q: "In CAP theorem, which two properties can a distributed system guarantee simultaneously (during a network partition)?", opts: ["Consistency + Availability", "Availability + Partition tolerance", "Consistency + Partition tolerance", "All three always"], ans: 2, exp: "During a network partition (P), a system must choose between Consistency (C) or Availability (A). Most cloud DBs choose either CP (e.g., HBase) or AP (e.g., Cassandra)." },
        { q: "SLA in cloud computing stands for:", opts: ["Software Licensing Agreement", "Service Level Agreement", "System Load Allowance", "Scalable Layer Architecture"], ans: 1, exp: "An SLA (Service Level Agreement) is a contract defining the expected uptime, performance, and support commitments between a cloud provider and the customer." },
        { q: "What is a microservices architecture?", opts: ["A monolithic application split into small files", "An application built as a suite of independently deployable small services", "A virtual machine per feature", "Serverless functions only"], ans: 1, exp: "Microservices architecture decomposes an application into small, independently deployable services that communicate via APIs — enabling independent scaling, deployment, and technology choices." },
      ]
    },
    "Software Engineering": {
      icon: "🏗️", count: 10,
      questions: [
        { q: "What does TDD (Test-Driven Development) advocate?", opts: ["Testing after coding", "Writing tests before writing code", "No unit tests needed", "Only integration tests"], ans: 1, exp: "TDD follows a Red-Green-Refactor cycle: write a failing test first (Red), write minimal code to pass it (Green), then refactor — resulting in higher test coverage and better design." },
        { q: "In Agile, a 'sprint' is:", opts: ["A final release", "A time-boxed iteration (typically 1-4 weeks) to deliver a working increment", "A bug-fixing phase", "A design document"], ans: 1, exp: "In Scrum, a sprint is a fixed-length iteration (typically 1-4 weeks) during which a potentially shippable product increment is created." },
        { q: "What is 'technical debt'?", opts: ["Money owed for cloud services", "Accumulated cost of shortcut code that will need future rework", "Outdated hardware costs", "The cost of failed projects"], ans: 1, exp: "Technical debt is the implied cost of future rework caused by choosing a quick (but suboptimal) solution now. Like financial debt, it accrues 'interest' if not paid down." },
        { q: "SOLID principles in OOP — what does 'S' stand for?", opts: ["Security Responsibility Principle", "Single Responsibility Principle", "Substitution Rule Principle", "Shared Resource Pattern"], ans: 1, exp: "S in SOLID = Single Responsibility Principle: a class should have only one reason to change, meaning it should only have one job or responsibility." },
        { q: "What is a UML use case diagram used for?", opts: ["Class hierarchy", "Database schema", "Representing system functionality from user's perspective", "Code flow control"], ans: 2, exp: "Use case diagrams capture functional requirements by showing actors (users/systems) and the use cases (functions) they interact with — helpful for requirements analysis." },
        { q: "Continuous Integration (CI) means:", opts: ["Weekly code merges", "Frequently merging code to shared repo with automated build and tests", "Manual deployment only", "Code review by senior developers"], ans: 1, exp: "CI involves developers integrating code into a shared repository multiple times per day, with automated builds and tests running on each commit to catch issues early." },
        { q: "What is the purpose of a code review?", opts: ["To slow down development", "To find bugs, improve code quality, and share knowledge", "To replace testing", "To document requirements"], ans: 1, exp: "Code reviews catch bugs early, enforce coding standards, improve design, and spread knowledge across the team — one of the highest-ROI software quality practices." },
        { q: "In software testing, a 'mock' object:", opts: ["Is a real database connection", "Simulates a dependency's behavior for isolated unit testing", "Tests the full system end-to-end", "Is only used in manual testing"], ans: 1, exp: "A mock object replaces a real dependency (like a database or API) during unit testing, letting you test a component in isolation with controlled, predictable behavior." },
        { q: "The Waterfall model is characterized by:", opts: ["Iterative cycles", "Sequential, non-overlapping phases", "Continuous delivery", "Daily standups"], ans: 1, exp: "Waterfall is a linear sequential model: Requirements → Design → Implementation → Testing → Deployment. Each phase must complete before the next begins — difficult to backtrack." },
        { q: "What is 'refactoring' in software development?", opts: ["Adding new features", "Improving code structure without changing external behavior", "Deleting old code", "Rewriting from scratch"], ans: 1, exp: "Refactoring improves the internal structure of code (readability, maintainability, simplicity) without altering its observable external behavior." },
      ]
    },
    "AI / ML": {
      icon: "🤖", count: 10,
      questions: [
        { q: "What is overfitting in machine learning?", opts: ["Model performs well on both train and test data", "Model memorizes training data but fails to generalize to new data", "Model is too simple", "Model has no bias"], ans: 1, exp: "Overfitting occurs when a model learns training data noise/specifics too well, performing excellently on training data but poorly on unseen test data." },
        { q: "Which algorithm is used for classification in high-dimensional spaces?", opts: ["Linear Regression", "K-Means", "Support Vector Machine (SVM)", "DBSCAN"], ans: 2, exp: "SVM finds the optimal hyperplane that maximizes the margin between classes and is particularly effective in high-dimensional spaces, even when dimensions exceed samples." },
        { q: "What is the purpose of the activation function in a neural network?", opts: ["To initialize weights", "To introduce non-linearity so the network can learn complex patterns", "To normalize input data", "To set the learning rate"], ans: 1, exp: "Without non-linear activation functions (ReLU, sigmoid, tanh), a neural network would just be a linear transformation regardless of depth — activations enable learning complex, non-linear mappings." },
        { q: "Gradient descent minimizes the loss function by:", opts: ["Moving in the direction of the gradient", "Moving opposite to the gradient (steepest descent)", "Random parameter updates", "Freezing weights"], ans: 1, exp: "Gradient descent updates parameters in the direction opposite to the gradient (which points uphill), iteratively reducing the loss function towards a minimum." },
        { q: "What does CNN stand for, and what is it mainly used for?", opts: ["Classical Neural Network for text", "Convolutional Neural Network for image processing", "Cyclic Node Network for time series", "Causal Network for NLP"], ans: 1, exp: "CNNs (Convolutional Neural Networks) use convolutional filters to detect spatial features like edges and textures — they revolutionized image classification, detection, and segmentation." },
        { q: "K-Means clustering requires specifying:", opts: ["The cluster labels beforehand", "The number of clusters k", "A distance metric only", "No hyperparameters"], ans: 1, exp: "K-Means requires k (the number of clusters) to be specified before training. Choosing the right k is done using techniques like the Elbow Method or Silhouette Score." },
        { q: "What is 'transfer learning'?", opts: ["Moving data between servers", "Using knowledge from a pre-trained model on a new related task", "Training models in parallel", "Transferring weights to a smaller model only"], ans: 1, exp: "Transfer learning reuses a model trained on a large dataset (e.g., ImageNet) as a starting point for a related task, dramatically reducing training time and data requirements." },
        { q: "Which metric is most appropriate for imbalanced classification datasets?", opts: ["Accuracy", "Precision-Recall AUC or F1 Score", "Mean Squared Error", "R² Score"], ans: 1, exp: "On imbalanced datasets, accuracy is misleading (a model predicting only the majority class scores high). F1 Score and AUC-PR account for both precision and recall on the minority class." },
        { q: "What is backpropagation?", opts: ["A data preprocessing technique", "Forward pass only", "Algorithm to compute gradients through a neural network using the chain rule", "A type of regularization"], ans: 2, exp: "Backpropagation efficiently computes gradients of the loss with respect to all network weights by applying the chain rule backwards through the computation graph." },
        { q: "In reinforcement learning, the agent learns by:", opts: ["Labeled training data", "Receiving rewards or penalties from interacting with an environment", "Clustering unlabeled data", "Pre-trained weights only"], ans: 1, exp: "In RL, an agent interacts with an environment, takes actions, and receives reward signals — it learns a policy to maximize cumulative reward over time without explicit supervision." },
      ]
    },
    "Cyber Security": {
      icon: "🔐", count: 10,
      questions: [
        { q: "What is a SQL injection attack?", opts: ["Injecting SQL queries into a database file", "Inserting malicious SQL code into input fields to manipulate a database", "Brute-forcing database passwords", "Encrypting SQL data"], ans: 1, exp: "SQL injection exploits unsanitized user inputs by inserting SQL commands that the database executes — potentially exposing, modifying, or deleting data. Prevented by parameterized queries." },
        { q: "What does XSS (Cross-Site Scripting) allow an attacker to do?", opts: ["Redirect server traffic", "Inject malicious scripts into web pages viewed by other users", "Intercept HTTPS traffic", "Flood a server with requests"], ans: 1, exp: "XSS injects malicious scripts into trusted websites that execute in victims' browsers — used to steal session cookies, credentials, or perform actions on behalf of users." },
        { q: "What is the purpose of a firewall?", opts: ["Encrypt network traffic", "Monitor and filter incoming/outgoing traffic based on security rules", "Store sensitive data securely", "Authenticate users"], ans: 1, exp: "A firewall monitors network traffic and enforces rules to allow or block connections — acting as a barrier between trusted internal networks and untrusted external networks." },
        { q: "Public key cryptography uses:", opts: ["One shared secret key", "A pair of mathematically related keys: public and private", "A one-time pad", "Only symmetric encryption"], ans: 1, exp: "Asymmetric (public key) cryptography uses a public key for encryption (or signature verification) and a private key for decryption (or signing) — they're mathematically linked but the private key cannot be derived from the public key." },
        { q: "What is a DDoS attack?", opts: ["Stealing encrypted data", "Overwhelming a server with traffic from multiple sources to deny service", "Injecting malware into code", "Man-in-the-middle attack"], ans: 1, exp: "DDoS (Distributed Denial of Service) floods a target with massive traffic from a botnet of compromised devices, exhausting resources and making the service unavailable to legitimate users." },
        { q: "What is social engineering in cybersecurity?", opts: ["Network vulnerability scanning", "Manipulating people into revealing confidential information", "Automated password cracking", "Reverse engineering malware"], ans: 1, exp: "Social engineering exploits human psychology rather than technical vulnerabilities — attackers trick people into divulging passwords, granting access, or clicking malicious links (e.g., phishing)." },
        { q: "What does HTTPS provide over HTTP?", opts: ["Faster loading", "Encrypted communication via TLS/SSL", "Better caching", "Database connection"], ans: 1, exp: "HTTPS adds a TLS/SSL layer to HTTP, encrypting data in transit — preventing eavesdropping and man-in-the-middle attacks. Verified by a digital certificate." },
        { q: "What is the purpose of salting a password hash?", opts: ["Making the hash faster", "Adding random data to each password before hashing to prevent rainbow table attacks", "Encrypting the hash", "Compressing stored passwords"], ans: 1, exp: "A salt is random data appended to a password before hashing — ensuring identical passwords produce different hashes, defeating pre-computed rainbow table lookups." },
        { q: "Zero-day vulnerability means:", opts: ["A vulnerability known for years", "A newly discovered flaw with no available patch", "A minor UI bug", "A vulnerability in day 0 of deployment"], ans: 1, exp: "A zero-day is a security vulnerability unknown to the software vendor, giving them 'zero days' to fix it before exploitation. Extremely dangerous as no patch exists yet." },
        { q: "What is the principle of 'least privilege'?", opts: ["Giving admin access to all users", "Granting users only the minimum access rights needed for their role", "Disabling all user accounts by default", "Encrypting all files"], ans: 1, exp: "Least privilege limits damage from breaches, bugs, or insider threats by ensuring users, programs, and systems have only the minimum permissions required to perform their function." },
      ]
    },
  }
};

// ═══════════════════════════════════════════════════════
//  APP STATE
// ═══════════════════════════════════════════════════════
let state = {
  program: null,
  subject: null,
  questions: [],
  currentIndex: 0,
  answers: [], // {selected, correct, skipped, time}
  timerInterval: null,
  timeLeft: 0,
  questionStartTime: 0,
  numQs: 10,
  timePerQ: 30,
};

// ═══════════════════════════════════════════════════════
//  PROGRAM SELECTION
// ═══════════════════════════════════════════════════════
function selectProgram(prog) {
  state.program = prog;
  state.subject = null;

  document.getElementById('card-bca').classList.remove('selected');
  document.getElementById('card-mca').classList.remove('selected');
  document.getElementById('card-' + prog).classList.add('selected');

  const subjects = QB[prog];
  const grid = document.getElementById('subject-grid');
  grid.innerHTML = '';

  Object.entries(subjects).forEach(([name, data]) => {
    const btn = document.createElement('button');
    btn.className = 'subj-btn';
    btn.dataset.subject = name;
    btn.innerHTML = `<span class="subj-icon">${data.icon}</span><span class="subj-name">${name}</span><span class="subj-qs">${data.count} questions</span>`;
    btn.onclick = () => selectSubject(name, btn);
    grid.appendChild(btn);
  });

  const section = document.getElementById('subject-section');
  section.classList.remove('hidden');

  const startBtn = document.getElementById('start-btn');
  startBtn.className = 'btn-primary ' + prog;

  const pill = document.getElementById('quiz-subj-pill');
  pill.className = 'subj-pill ' + prog;

  const fill = document.getElementById('progress-fill');
  fill.className = 'progress-fill ' + prog;

  updateStartBtn();
}

function selectSubject(name, btnEl) {
  state.subject = name;
  document.querySelectorAll('.subj-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  updateStartBtn();
}

function updateStartBtn() {
  const btn = document.getElementById('start-btn');
  const hint = document.getElementById('start-hint');
  if (state.program && state.subject) {
    btn.disabled = false;
    hint.textContent = `${state.subject} — ${QB[state.program][state.subject].count} questions available`;
  } else {
    btn.disabled = true;
    hint.textContent = state.program ? 'Now select a subject' : 'Select a program and subject first';
  }
}

// ═══════════════════════════════════════════════════════
//  START QUIZ
// ═══════════════════════════════════════════════════════
function startQuiz() {
  state.numQs = parseInt(document.getElementById('num-questions').value);
  state.timePerQ = parseInt(document.getElementById('time-per-q').value);

  const allQs = [...QB[state.program][state.subject].questions];
  shuffle(allQs);
  state.questions = allQs.slice(0, Math.min(state.numQs, allQs.length));
  state.currentIndex = 0;
  state.answers = [];

  showScreen('quiz');

  document.getElementById('quiz-subj-pill').textContent = state.subject;
  document.getElementById('q-total').textContent = state.questions.length;

  document.getElementById('next-btn').className = 'btn-primary ' + state.program;
  document.getElementById('retry-btn').className = 'btn-primary ' + state.program;

  renderQuestion();
}

// ═══════════════════════════════════════════════════════
//  RENDER QUESTION
// ═══════════════════════════════════════════════════════
function renderQuestion() {
  clearTimer();
  const q = state.questions[state.currentIndex];
  const idx = state.currentIndex;
  const total = state.questions.length;

  document.getElementById('q-current').textContent = idx + 1;
  document.getElementById('q-number-label').textContent = `Question ${idx + 1}`;
  document.getElementById('q-text').textContent = q.q;
  document.getElementById('progress-fill').style.width = ((idx / total) * 100) + '%';

  const optsList = document.getElementById('options-list');
  optsList.innerHTML = '';
  const keys = ['A', 'B', 'C', 'D'];
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${opt}</span>`;
    btn.onclick = () => selectAnswer(i);
    optsList.appendChild(btn);
  });

  document.getElementById('explanation-box').style.display = 'none';
  document.getElementById('next-btn').disabled = true;

  state.questionStartTime = Date.now();

  if (state.timePerQ > 0) {
    state.timeLeft = state.timePerQ;
    const badge = document.getElementById('timer-badge');
    badge.style.display = 'flex';
    badge.classList.remove('urgent');
    document.getElementById('timer-val').textContent = state.timeLeft;
    state.timerInterval = setInterval(tickTimer, 1000);
  } else {
    document.getElementById('timer-badge').style.display = 'none';
  }
}

function tickTimer() {
  state.timeLeft--;
  document.getElementById('timer-val').textContent = state.timeLeft;
  const badge = document.getElementById('timer-badge');
  if (state.timeLeft <= 10) badge.classList.add('urgent');
  if (state.timeLeft <= 0) {
    clearTimer();
    autoSkip();
  }
}

function clearTimer() {
  if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
}

function autoSkip() {
  const elapsed = (Date.now() - state.questionStartTime) / 1000;
  state.answers.push({ selected: -1, correct: state.questions[state.currentIndex].ans, skipped: true, time: elapsed });
  showAnswerFeedback(-1);
  document.getElementById('next-btn').disabled = false;
}

// ═══════════════════════════════════════════════════════
//  ANSWER SELECTION
// ═══════════════════════════════════════════════════════
function selectAnswer(optIdx) {
  clearTimer();
  const q = state.questions[state.currentIndex];
  const elapsed = (Date.now() - state.questionStartTime) / 1000;
  state.answers.push({ selected: optIdx, correct: q.ans, skipped: false, time: elapsed });

  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);
  btns[optIdx].classList.add(optIdx === q.ans ? 'correct' : 'wrong');
  if (optIdx !== q.ans) btns[q.ans].classList.add('correct');

  showAnswerFeedback(optIdx);
  document.getElementById('next-btn').disabled = false;
}

function showAnswerFeedback(optIdx) {
  const q = state.questions[state.currentIndex];
  const box = document.getElementById('explanation-box');
  const label = document.getElementById('exp-label');
  const text = document.getElementById('exp-text');

  if (optIdx === -1) {
    box.className = 'explanation-box wrong';
    label.textContent = '⏰ Time\'s up!';
    text.textContent = 'Correct answer: ' + q.opts[q.ans] + '. ' + q.exp;
  } else if (optIdx === q.ans) {
    box.className = 'explanation-box correct';
    label.textContent = '✓ Correct!';
    text.textContent = q.exp;
  } else {
    box.className = 'explanation-box wrong';
    label.textContent = '✗ Incorrect';
    text.textContent = 'Correct answer: ' + q.opts[q.ans] + '. ' + q.exp;
  }
  box.style.display = 'block';
}

function skipQuestion() {
  clearTimer();
  const elapsed = (Date.now() - state.questionStartTime) / 1000;
  state.answers.push({ selected: -1, correct: state.questions[state.currentIndex].ans, skipped: true, time: elapsed });
  nextQuestion();
}

// ═══════════════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════════════
function nextQuestion() {
  state.currentIndex++;
  if (state.currentIndex >= state.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

// ═══════════════════════════════════════════════════════
//  RESULTS
// ═══════════════════════════════════════════════════════
function showResults() {
  clearTimer();
  document.getElementById('progress-fill').style.width = '100%';

  const ans = state.answers;
  const total = ans.length;
  const correct = ans.filter(a => !a.skipped && a.selected === a.correct).length;
  const wrong = ans.filter(a => !a.skipped && a.selected !== a.correct).length;
  const skipped = ans.filter(a => a.skipped).length;
  const pct = Math.round((correct / total) * 100);

  const avgTime = ans.length > 0
    ? (ans.reduce((s, a) => s + a.time, 0) / ans.length).toFixed(1)
    : '–';

  // Best streak
  let streak = 0, best = 0;
  ans.forEach(a => {
    if (!a.skipped && a.selected === a.correct) { streak++; best = Math.max(best, streak); }
    else streak = 0;
  });

  // Grade
  let grade, msg;
  if (pct >= 90) { grade = '🏆 Distinction'; msg = 'Exceptional work! You\'ve mastered this subject.'; }
  else if (pct >= 75) { grade = '⭐ First Class'; msg = 'Great performance! Keep polishing the edges.'; }
  else if (pct >= 60) { grade = '✅ Second Class'; msg = 'Solid effort. Review the questions you missed.'; }
  else if (pct >= 40) { grade = '📚 Pass'; msg = 'You passed. More practice will sharpen your skills.'; }
  else { grade = '🔄 Needs Work'; msg = 'Don\'t give up! Review the material and try again.'; }

  showScreen('result');

  document.getElementById('score-num').textContent = correct;
  document.getElementById('score-denom').textContent = '/ ' + total;
  document.getElementById('result-grade').textContent = grade;
  document.getElementById('result-msg').textContent = msg;
  document.getElementById('stat-correct').textContent = correct;
  document.getElementById('stat-wrong').textContent = wrong;
  document.getElementById('stat-skipped').textContent = skipped;
  document.getElementById('stat-pct').textContent = pct + '%';
  document.getElementById('stat-time').textContent = avgTime + 's';
  document.getElementById('stat-streak').textContent = best;

  // Animated ring
  const circumference = 376.99;
  const offset = circumference - (pct / 100) * circumference;
  const ring = document.getElementById('ring-fill');
  const color = pct >= 75 ? '#22d39e' : pct >= 50 ? '#7c6af7' : '#f05a6e';
  ring.style.stroke = color;
  setTimeout(() => { ring.style.strokeDashoffset = offset; }, 100);

  // Review
  const list = document.getElementById('review-list');
  list.innerHTML = '';
  const keys = ['A','B','C','D'];
  state.questions.forEach((q, i) => {
    const a = state.answers[i];
    let cls, ansHtml;
    if (a.skipped) {
      cls = 'r-skipped';
      ansHtml = `<span class="ans-your">Skipped</span> · <span class="ans-correct">Correct: ${keys[a.correct]}. ${q.opts[a.correct]}</span>`;
    } else if (a.selected === a.correct) {
      cls = 'r-correct';
      ansHtml = `<span class="ans-correct">✓ ${keys[a.selected]}. ${q.opts[a.selected]}</span>`;
    } else {
      cls = 'r-wrong';
      ansHtml = `<span class="ans-wrong">✗ Your answer: ${keys[a.selected]}. ${q.opts[a.selected]}</span> · <span class="ans-correct">Correct: ${keys[a.correct]}. ${q.opts[a.correct]}</span>`;
    }
    list.innerHTML += `<div class="review-item ${cls}"><div class="review-q"><strong>Q${i+1}.</strong> ${q.q}</div><div class="review-ans">${ansHtml}</div></div>`;
  });
}

// ═══════════════════════════════════════════════════════
//  NAVIGATION ACTIONS
// ═══════════════════════════════════════════════════════
function retryQuiz() { startQuiz(); }
function backToHome() { showScreen('welcome'); }

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + name);
  el.classList.remove('active');
  void el.offsetWidth; // reflow to trigger animation
  el.classList.add('active');
}

// ═══════════════════════════════════════════════════════
//  UTILS
// ═══════════════════════════════════════════════════════
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

