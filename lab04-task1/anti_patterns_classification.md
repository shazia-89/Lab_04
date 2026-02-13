studen Name: Shazia Azimi
Date: 07.022026
 Global Namespace Pollution
Type: Bad Solution  
Unfavorable Situation: Variable name conflicts and hidden dependencies  

How to Fix: 
Apply the Namespace Pattern (Chapter 11).

---

Modifying Object.prototype
Type: Bad Solution  
Unfavorable Situation:Application-wide side effects  

How to Fix: 
Move shared logic into utility modules.

---

Code Duplication
Type: Bad Solution  
Unfavorable Situation: Repeated logic across functions  

How to Fix: 
Use the Module Pattern (Chapter 7).

---

 String-based setTimeout / setInterval
Type: Bad Solution  
Unfavorable Situation: Implicit eval execution  

How to Fix:  
Pass function references instead of strings.

---

Tight Coupling
Type:Context-Dependent Anti-Pattern  
Unfavorable Situation: Functions depend on global state  

How to Fix: 
Encapsulate logic using the Module Pattern.
