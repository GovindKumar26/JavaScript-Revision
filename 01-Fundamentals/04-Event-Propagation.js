// ============================================
// EVENT PROPAGATION IN JAVASCRIPT
// ============================================

console.log("=== EVENT PROPAGATION ===\n");

// ============================================
// OVERVIEW
// ============================================
console.log(`
Event propagation has 3 phases:
1. CAPTURING (down): window → document → html → ... → target
2. TARGET: event reaches the target element
3. BUBBLING (up): target → ... → html → document → window

By default, event listeners fire during BUBBLING phase.
`);

// ============================================
// 1. BASIC EVENT BUBBLING
// ============================================
console.log("\n--- Basic Event Bubbling ---");

// Simulating DOM structure
const simulateClickBubbling = () => {
  console.log("\nSimulating: <div id='grandparent'><div id='parent'><button id='child'>Click</button></div></div>");
  console.log("When button is clicked:\n");
  
  // In browser, this would be:
  // document.getElementById('child').addEventListener('click', (e) => {
  //   console.log('Child clicked!');
  // });
  
  console.log("1. CHILD handler fires (target)");
  console.log("2. PARENT handler fires (bubbling)");
  console.log("3. GRANDPARENT handler fires (bubbling)");
  console.log("4. DOCUMENT handler fires (bubbling)");
  console.log("5. WINDOW handler fires (bubbling)");
};

simulateClickBubbling();

// ============================================
// 2. EVENT.TARGET vs EVENT.CURRENTTARGET
// ============================================
console.log("\n--- event.target vs event.currentTarget ---");

const explainTargets = () => {
  console.log(`
event.target: The element that actually triggered the event (clicked element)
event.currentTarget: The element the listener is attached to (this)

Example:
<div id="parent">
  <button id="child">Click</button>
</div>

parent.addEventListener('click', (e) => {
  console.log(e.target);        // <button> (what you clicked)
  console.log(e.currentTarget); // <div> (where listener is attached)
  console.log(this);            // <div> (same as currentTarget)
});

If you click the button:
- e.target = button (actual click target)
- e.currentTarget = div (listener container)
  `);
};

explainTargets();

// ============================================
// 3. CAPTURING PHASE
// ============================================
console.log("\n--- Capturing Phase ---");

const demonstrateCapturing = () => {
  console.log(`
To listen during CAPTURING phase, pass true as 3rd argument:

element.addEventListener('click', handler, true); // Capturing
element.addEventListener('click', handler, false); // Bubbling (default)

When button is clicked with both phases:

CAPTURING (top-down):
1. WINDOW listener (capturing)
2. DOCUMENT listener (capturing)
3. GRANDPARENT listener (capturing)
4. PARENT listener (capturing)

TARGET:
5. CHILD listener fires

BUBBLING (bottom-up):
6. PARENT listener (bubbling)
7. GRANDPARENT listener (bubbling)
8. DOCUMENT listener (bubbling)
9. WINDOW listener (bubbling)
  `);
};

demonstrateCapturing();

// ============================================
// 4. STOPPING PROPAGATION
// ============================================
console.log("\n--- Stopping Propagation ---");

// Example 1: stopPropagation
const stopPropagationExample = () => {
  console.log(`
event.stopPropagation() - Stops event from propagating to next phase

parent.addEventListener('click', (e) => {
  console.log('Parent clicked');
  e.stopPropagation(); // Stops here, won't reach grandparent
});

Result: Only parent handler fires, grandparent doesn't receive event
  `);
  
  console.log("Without stopPropagation:");
  console.log("  Child → Parent → Grandparent");
  console.log("\nWith stopPropagation on Parent:");
  console.log("  Child → Parent ⛔ (stops here)");
};

stopPropagationExample();

// Example 2: stopImmediatePropagation
const stopImmediatePropagationExample = () => {
  console.log(`
event.stopImmediatePropagation() - Stops propagation AND other listeners on same element

button.addEventListener('click', (e) => {
  console.log('Handler 1');
  e.stopImmediatePropagation(); // Stops everything
});

button.addEventListener('click', (e) => {
  console.log('Handler 2'); // Never fires!
});

Result: Only first handler fires, second handler on same element is blocked
  `);
  
  console.log("stopPropagation:");
  console.log("  ✓ Handler 1 → ✓ Handler 2 → ⛔ Parent");
  console.log("\nstopImmediatePropagation:");
  console.log("  ✓ Handler 1 → ⛔ Handler 2");
};

stopImmediatePropagationExample();

// Example 3: preventDefault
const preventDefaultExample = () => {
  console.log(`
event.preventDefault() - Prevents default browser behavior (doesn't stop propagation)

link.addEventListener('click', (e) => {
  e.preventDefault(); // Prevents navigation
  console.log('Link clicked but not navigating');
  // Event still bubbles to parent!
});

Common uses:
- Prevent form submission
- Prevent link navigation
- Prevent right-click context menu
- Prevent default drag behavior

Note: preventDefault() does NOT stop propagation!
  `);
};

preventDefaultExample();

// ============================================
// 5. EVENT DELEGATION
// ============================================
console.log("\n--- Event Delegation ---");

const eventDelegationExample = () => {
  console.log(`
Event delegation: Attach ONE listener to parent, handle children via event.target

❌ Bad approach (many listeners):
items.forEach(item => {
  item.addEventListener('click', () => {
    console.log('Item clicked:', item.textContent);
  });
});

✅ Good approach (one listener):
parent.addEventListener('click', (e) => {
  if (e.target.matches('li')) {
    console.log('Item clicked:', e.target.textContent);
  }
});

Benefits:
1. Performance: 1 listener instead of 100+
2. Dynamic elements: Works for elements added later
3. Memory efficient: Fewer event listeners
4. Simpler code: One place to manage logic
  `);
  
  // Practical example
  console.log("\nPractical Example:");
  console.log(`
<ul id="list">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>

// Add new items dynamically
list.innerHTML += '<li>Item 4</li>'; // Still works with delegation!
  `);
};

eventDelegationExample();

// ============================================
// 6. REAL-WORLD EXAMPLES
// ============================================
console.log("\n--- Real-World Examples ---");

// Example 1: Todo List with Delegation
const todoListExample = () => {
  console.log(`
Example 1: Todo List with Event Delegation

<ul id="todo-list">
  <li><span>Task 1</span> <button class="delete">×</button></li>
  <li><span>Task 2</span> <button class="delete">×</button></li>
</ul>

const list = document.getElementById('todo-list');

list.addEventListener('click', (e) => {
  // Delete button clicked
  if (e.target.classList.contains('delete')) {
    e.target.parentElement.remove();
  }
  
  // Task text clicked (toggle complete)
  if (e.target.tagName === 'SPAN') {
    e.target.classList.toggle('completed');
  }
});

Benefits: Works for tasks added dynamically, only 1 listener
  `);
};

todoListExample();

// Example 2: Modal with Backdrop Click
const modalExample = () => {
  console.log(`
Example 2: Modal with Backdrop Click

<div id="modal">
  <div class="modal-content">
    <h2>Modal Title</h2>
    <p>Content...</p>
  </div>
</div>

const modal = document.getElementById('modal');

modal.addEventListener('click', (e) => {
  // Only close if backdrop clicked (not content)
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// Prevent clicks inside content from closing modal
document.querySelector('.modal-content').addEventListener('click', (e) => {
  e.stopPropagation(); // Stops event from reaching modal
});
  `);
};

modalExample();

// Example 3: Form Validation
const formExample = () => {
  console.log(`
Example 3: Form Validation

<form id="myForm">
  <input type="text" name="email">
  <button type="submit">Submit</button>
</form>

const form = document.getElementById('myForm');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // Stop form submission
  
  const email = form.email.value;
  if (!email.includes('@')) {
    alert('Invalid email');
    return;
  }
  
  // Submit form via AJAX
  submitFormData(form);
});
  `);
};

formExample();

// ============================================
// 7. EVENTS THAT DON'T BUBBLE
// ============================================
console.log("\n--- Events That Don't Bubble ---");

const nonBubblingEvents = () => {
  console.log(`
Some events DON'T bubble:

❌ Don't bubble:
- focus, blur (use focusin/focusout for bubbling alternatives)
- mouseenter, mouseleave (use mouseover/mouseout for bubbling)
- load, unload
- scroll (in most cases)
- resize
- error (on elements)

Example: focus doesn't bubble
input.addEventListener('focus', handler); // Only fires on input

// To capture focus on children, use event delegation with focusin:
form.addEventListener('focusin', (e) => {
  console.log('Input focused:', e.target.name);
});
  `);
};

nonBubblingEvents();

// ============================================
// 8. COMMON PATTERNS AND PITFALLS
// ============================================
console.log("\n--- Common Patterns and Pitfalls ---");

const patternsAndPitfalls = () => {
  console.log(`
✅ GOOD PATTERNS:

1. Event Delegation for Dynamic Content
parent.addEventListener('click', (e) => {
  if (e.target.matches('.item')) {
    // Handle item click
  }
});

2. Stop Propagation When Needed
modalContent.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevent modal close
});

3. Passive Listeners for Scroll/Touch (Performance)
element.addEventListener('scroll', handler, { passive: true });

4. Once Option for One-Time Events
button.addEventListener('click', handler, { once: true });

5. Remove Listeners When Done
element.removeEventListener('click', handler);


❌ COMMON PITFALLS:

1. Forgetting event.target vs event.currentTarget
parent.addEventListener('click', (e) => {
  // e.target = what was clicked
  // e.currentTarget = parent
});

2. Stopping All Propagation Unnecessarily
e.stopPropagation(); // Only use when really needed!

3. Not Using Event Delegation for Lists
// ❌ Bad: 1000 listeners
items.forEach(item => item.addEventListener('click', handler));
// ✅ Good: 1 listener
parent.addEventListener('click', (e) => {...});

4. Arrow Functions Lose 'this' Context
element.addEventListener('click', (e) => {
  console.log(this); // Window, not element!
});
// Use regular function for 'this':
element.addEventListener('click', function(e) {
  console.log(this); // Element
});

5. Not Removing Event Listeners (Memory Leaks)
// Add listener
element.addEventListener('click', handler);
// Remove when done
element.removeEventListener('click', handler);
  `);
};

patternsAndPitfalls();

// ============================================
// INTERVIEW QUESTIONS WITH DETAILED ANSWERS
// ============================================
console.log("\n=== INTERVIEW QUESTIONS WITH DETAILED ANSWERS ===");
console.log(`
Q1: What are the three phases of event propagation?
A:
  1. CAPTURING PHASE (Capture):
     - Event travels DOWN from window to target
     - window → document → html → body → ... → target
     - Rarely used but happens first
     - Enable with addEventListener(event, handler, true)
  
  2. TARGET PHASE:
     - Event reaches the actual target element
     - Both capturing and bubbling listeners fire here
  
  3. BUBBLING PHASE (Bubble):
     - Event travels UP from target to window
     - target → ... → body → html → document → window
     - Default behavior (addEventListener 3rd param = false)
     - Most common phase for event handling

  Example order when clicking button:
  CAPTURING: window → document → div → button (target) → BUBBLING: button → div → document → window

Q2: What's the difference between event.target and event.currentTarget?
A:
  - event.target: The element that TRIGGERED the event (what you clicked)
  - event.currentTarget: The element the LISTENER is attached to (same as 'this')
  
  Example:
    <div id="parent">
      <button id="child">Click</button>
    </div>
    
    parent.addEventListener('click', (e) => {
      console.log(e.target);        // <button> (what was clicked)
      console.log(e.currentTarget); // <div> (where listener is)
      console.log(this);            // <div> (same as currentTarget)
    });
  
  When button is clicked:
    - e.target = button (the actual clicked element)
    - e.currentTarget = div (the element with the listener)
  
  When div is clicked directly:
    - e.target = div
    - e.currentTarget = div (both are same)
  
  This distinction is crucial for event delegation!

Q3: What's the difference between stopPropagation() and preventDefault()?
A:
  - stopPropagation(): STOPS event from propagating (bubbling/capturing)
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      // Event won't reach parent elements
    });
    Use cases:
      - Prevent parent handlers from firing
      - Stop modal backdrop click from closing modal
      - Isolate component events
  
  - preventDefault(): CANCELS default browser behavior (doesn't stop propagation)
    link.addEventListener('click', (e) => {
      e.preventDefault();
      // Link doesn't navigate BUT event still bubbles!
    });
    Use cases:
      - Prevent form submission
      - Prevent link navigation
      - Prevent right-click menu
      - Prevent text selection
  
  Key differences:
    - stopPropagation affects PROPAGATION (next elements)
    - preventDefault affects BEHAVIOR (browser default action)
    - They're independent - can use both together
    - Neither affects other listeners on same element (use stopImmediatePropagation for that)
  
  Example using both:
    form.addEventListener('submit', (e) => {
      e.preventDefault();    // Don't submit form
      e.stopPropagation();   // Don't bubble to document
      // Custom form handling
    });

Q4: What is event delegation and why use it?
A:
  - Event delegation: Attach ONE listener to parent, handle children via event.target
  - Leverages event bubbling to handle events on multiple children
  
  Without delegation (❌ inefficient):
    document.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', (e) => {
        console.log(e.target.textContent);
      });
    });
    Problems: 100 items = 100 listeners, doesn't work for new items
  
  With delegation (✅ efficient):
    document.querySelector('ul').addEventListener('click', (e) => {
      if (e.target.tagName === 'LI') {
        console.log(e.target.textContent);
      }
    });
    Benefits: 1 listener, works for dynamic items
  
  Benefits:
    1. Performance: One listener instead of hundreds/thousands
    2. Memory efficient: Fewer event listeners = less memory
    3. Dynamic elements: Works for elements added AFTER page load
    4. Simpler code: One place to manage event logic
    5. Easier to maintain: Add/remove elements without managing listeners
  
  Real-world use cases:
    - Todo lists (delete buttons, checkboxes)
    - Data tables (row clicks, action buttons)
    - Navigation menus
    - Comment sections
    - Shopping carts
  
  Pattern:
    parent.addEventListener('click', (e) => {
      // Check what was clicked
      if (e.target.matches('.delete-btn')) {
        // Handle delete
      } else if (e.target.matches('.edit-btn')) {
        // Handle edit
      }
    });

Q5: What events don't bubble?
A:
  Events that DON'T bubble:
  
  1. focus / blur
     - Don't bubble, but focusin/focusout do
     input.addEventListener('focus', handler); // Only on input
     form.addEventListener('focusin', handler); // Works on form (bubbles)
  
  2. mouseenter / mouseleave
     - Don't bubble, but mouseover/mouseout do
     - mouseenter = triggered only when entering element
     - mouseover = triggered when entering element or children
  
  3. load / unload
     - Resource loading events
     - Only fire on the specific element (img, script, etc.)
  
  4. scroll
     - Doesn't bubble in most browsers
     - Must attach to specific scrollable element
  
  5. resize
     - Only fires on window
  
  6. error
     - On elements like <img>, doesn't bubble
     - Can use error on window for global error handling
  
  Why don't they bubble?
    - Performance: Scroll/resize fire frequently
    - Logic: Focus is specific to one element
    - Historical: Early design decisions
  
  Workarounds:
    1. Use bubbling alternatives (focusin, mouseover)
    2. Use capturing phase: addEventListener(event, handler, true)
    3. Attach directly to elements that need it

Q6: How do you remove an event listener?
A:
  - Use removeEventListener with EXACT same parameters
  - Function reference must be the same (not anonymous)
  
  ❌ Won't work (anonymous function):
    element.addEventListener('click', () => {
      console.log('Clicked');
    });
    element.removeEventListener('click', () => {
      console.log('Clicked');
    }); // Different function reference!
  
  ✅ Works (named function):
    function handleClick() {
      console.log('Clicked');
    }
    element.addEventListener('click', handleClick);
    element.removeEventListener('click', handleClick); // Same reference
  
  ✅ Works (stored arrow function):
    const handleClick = () => console.log('Clicked');
    element.addEventListener('click', handleClick);
    element.removeEventListener('click', handleClick);
  
  Must match:
    - Same event name
    - Same function reference
    - Same capture phase (true/false)
  
  Example with capture:
    element.addEventListener('click', handler, true);
    element.removeEventListener('click', handler, true); // Must specify true
  
  When to remove:
    - Component unmount/cleanup
    - Preventing memory leaks
    - Dynamic UI elements
    - Temporary event handlers
  
  Modern alternative (once):
    element.addEventListener('click', handler, { once: true });
    // Automatically removed after first trigger

Q7: What's the difference between stopPropagation() and stopImmediatePropagation()?
A:
  - stopPropagation(): Stops event from propagating to PARENT elements
  - stopImmediatePropagation(): Stops propagation AND other listeners on SAME element
  
  Example with stopPropagation():
    button.addEventListener('click', (e) => {
      console.log('Handler 1');
      e.stopPropagation(); // Stops bubbling to parent
    });
    
    button.addEventListener('click', (e) => {
      console.log('Handler 2'); // ✅ Still fires!
    });
    
    parent.addEventListener('click', (e) => {
      console.log('Parent'); // ❌ Won't fire
    });
    
    Result: "Handler 1", "Handler 2"
  
  Example with stopImmediatePropagation():
    button.addEventListener('click', (e) => {
      console.log('Handler 1');
      e.stopImmediatePropagation(); // Stops everything
    });
    
    button.addEventListener('click', (e) => {
      console.log('Handler 2'); // ❌ Won't fire!
    });
    
    parent.addEventListener('click', (e) => {
      console.log('Parent'); // ❌ Won't fire
    });
    
    Result: "Handler 1" only
  
  Use stopPropagation when:
    - You want other handlers on same element to run
    - You just need to prevent parent handlers
  
  Use stopImmediatePropagation when:
    - You want to completely stop all event processing
    - You have multiple handlers and want to prevent all
    - Implementing priority-based event handling

Q8: What is the capturing phase and when would you use it?
A:
  - Capturing phase: Event travels DOWN from window to target (before bubbling)
  - Enabled by passing true as 3rd argument to addEventListener
  
  Syntax:
    element.addEventListener('click', handler, true); // Capturing
    element.addEventListener('click', handler, false); // Bubbling (default)
  
  Event flow:
    CAPTURING (top-down): window → document → html → ... → target
    BUBBLING (bottom-up): target → ... → html → document → window
  
  Example:
    <div id="outer">
      <div id="inner">
        <button id="btn">Click</button>
      </div>
    </div>
    
    outer.addEventListener('click', () => console.log('Outer CAPTURE'), true);
    inner.addEventListener('click', () => console.log('Inner CAPTURE'), true);
    btn.addEventListener('click', () => console.log('Button'));
    inner.addEventListener('click', () => console.log('Inner BUBBLE'));
    outer.addEventListener('click', () => console.log('Outer BUBBLE'));
    
    Click button output:
    1. "Outer CAPTURE"   (capturing down)
    2. "Inner CAPTURE"   (capturing down)
    3. "Button"          (target)
    4. "Inner BUBBLE"    (bubbling up)
    5. "Outer BUBBLE"    (bubbling up)
  
  When to use capturing:
    1. Intercept events before they reach target
    2. Implement event filtering/validation
    3. Global event handling (analytics, logging)
    4. Prevent certain events from reaching children
    5. Implement custom event system
  
  Real-world example:
    // Global analytics - track all clicks before handling
    document.addEventListener('click', (e) => {
      analytics.track('click', e.target);
      // Event continues to target and bubbles
    }, true); // Capturing ensures it fires first
  
  Rarely needed but powerful when required!
`);

console.log("\n=== Summary ===");
console.log(`
Key Takeaways:
1. Events propagate in 3 phases: Capturing → Target → Bubbling
2. Most events bubble (except focus, blur, mouseenter, mouseleave, load, scroll)
3. Use event delegation for performance and dynamic content
4. event.target = what was clicked, event.currentTarget = where listener is
5. stopPropagation() stops propagation, preventDefault() stops default behavior
6. Remove listeners to prevent memory leaks
7. Capturing phase rarely used but fires before bubbling
`);
