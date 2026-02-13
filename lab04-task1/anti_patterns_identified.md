studen Name: Shazia Azimi
Date: 07.022026

This document identifies JavaScript anti-patterns found in the provided legacy code.
The analysis follows Chapter 4, “Anti-Patterns”, from
:contentReference[oaicite:0]{index=0}.

---

 Anti-Pattern 1: Global Namespace Pollution
Code Location: Lines 21–35, 261–265, 321–329

Description:  
Many variables are declared in the global scope (e.g., `userName`, `isLoggedIn`,
`dataCache`, `apiUrl`).

Why it is an anti-pattern:  
Chapter 4 explains that global variables increase the risk of naming conflicts and
uncontrolled dependencies.

Problems Caused:  
- Variables can be overwritten accidentally  
- Hidden dependencies between functions  

Impact on Maintainability and Scalability:
The code becomes difficult to maintain and hard to scale.

---

Anti-Pattern 2: Modifying Object.prototype
Code Location: Lines 41–48

Description:
Functions are added directly to `Object.prototype`.

Why it is an anti-pattern: 
According to Chapter 4, modifying native prototypes affects all objects and may break
existing or future code.

Problems Caused:  
- Unexpected behavior  
- Difficult debugging  

Impact on Maintainability and Scalability:
Changes affect the entire application and reduce stability.

---

 Anti-Pattern 3: Code Duplication
Code Location: Lines 51–91, 201–211, 281–311

Description: 
The same logic is repeated in multiple functions (email validation, formatting, user data).

Why it is an anti-pattern:
Chapter 4 states this violates the DRY (Don’t Repeat Yourself) principle.

Problems Caused:
- More bugs  
- Inconsistent behavior  

Impact on Maintainability and Scalability: 
Updating logic requires changes in many places.

---

 Anti-Pattern 4: Passing Strings to setTimeout / setInterval
Code Location: Lines 135–155, 405–414

Description:  
Strings are passed to `setTimeout()` and `setInterval()`.

Why it is an anti-pattern:  
Chapter 4 explains that this causes implicit `eval()` execution.

Problems Caused:
- Security risks  
- Performance issues  

Impact on Maintainability and Scalability: 
The code becomes unsafe and harder to debug.

---

 Anti-Pattern 5: Tight Coupling
Code Location: Lines 95–131, 171–191

Description:
Functions directly access and modify global variables.

Why it is an anti-pattern: 
Chapter 4 explains tight coupling makes components dependent on each other.

Problems Caused:
- Changes break multiple functions  
- Difficult testing  

Impact on Maintainability and Scalability: 
The application is hard to extend and maintain.
