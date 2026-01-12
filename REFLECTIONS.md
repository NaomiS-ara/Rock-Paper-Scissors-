1. Share one aspect of building this project you found challenging and how you overcame it.

The most challenging requirement for this project was structuring the application into multiple modules while keeping responsibilities clearly separated. At first, I had most of my logic inside a single file, which made the code harder to read and reason about. I found it difficult to decide what logic belonged in the menu versus the data layer.

To overcome this, I stepped back and thought about the role of each file. The menu module became responsible only for user interaction and control flow, while the data layer handled all game logic and statistics. Once I clearly defined those boundaries, the code became much easier to organize and debug.

2. Share one technical concept that you gained a deeper understanding of through building this project. Explain that concept in simple terms and explain how it is used in your project.

Breaking the project into smaller functions also helped me test each piece independently. This experience taught me the importance of planning structure before writing code and reinforced how modular design improves maintainability and readability.

One technical concept I gained a deeper understanding of through this project is higher-order array methods, specifically how they simplify working with collections of data. In simple terms, higher-order array methods are functions that operate on arrays and take other functions as arguments.

In this project, I used arrays to store valid moves and randomly select the computer’s choice. Understanding how array length and indexing work together helped me confidently generate random outcomes. While this project uses simple logic, it showed me how methods like `forEach`, `filter`, or `reduce` could be used in larger applications to process data more efficiently.

This project also reinforced how objects can be used to store related data, such as wins, losses, and ties, in a single structure. Combining objects with functions made it easier to update and display statistics consistently throughout the application.
