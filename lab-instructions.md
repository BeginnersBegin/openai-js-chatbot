::page{title="Creating a Chatbot Using OpenAI and JavaScript"}

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/cc201/images/IDSN-logo.png" alt="cognitiveclass.ai logo" width="250" />  
  

**Estimated time**: 30 minutes

## Learning objectives

After completing this lab, you will be able to:

-   Build a basic chatbot using the free Skills Network-provided OpenAI APIs
-   Converse with the chatbot to ask any questions related to software development and receive the appropriate response
    

## Overview

In this lab, you will get familiar with the process of developing a basic chatbot capable of responding to software development-related questions.

This lab aims to refresh your understanding of the basics of Node.js and Express.js

-   Node.js and Express.js are two technologies commonly used to create web applications.
    
-   Node.js is a runtime environment that allows you to run JavaScript code on the server side, without a browser.
    
-   Express.js is a framework that provides a set of features and tools to simplify the development of web applications with Node.
    

Some of the benefits of using Node.js and Express.js are:

-   They are fast and scalable, as they use an event-driven, non-blocking I/O model that can handle many concurrent requests.
    
-   They are flexible and modular, as they allow you to use various libraries and middleware to customize your application according to your needs.
    
-   They are easy to learn and use, as they are based on JavaScript, which is a popular and widely used programming language.
    
To perform the exercises given in this lab, you'll use the Cloud IDE lab environment. This is where all of your development will take place.

You'll be using OpenAI's API along with Node.js using the Express.js framework to build this interactive chatbot. 

Let's get started!

## About Cloud IDE labs

**Important:**  Cloud IDE lab environments are temporary environments. Your work is not saved when you close the lab. This means that any work that you do not save outside the lab will be lost.

To protect your progress, regularly push your changes to your own GitHub repository so that you can restore your project in a new lab environment if and when needed.

The lab platform is updated often, so what you see on your screen might look slightly different from the screenshots or examples in the instructions.

Also, this environment is shared, To retain your data privacy, do not to store any personal information, usernames, passwords, or access tokens in this environment for any purpose.

> **Note:** 1. If you haven't generated a **GitHub Personal Access Token**, you should do so now. You will need it to push code back to your repository. It should have `repo` and `write` permissions, and be set to expire in `60` days. When Git prompts you for a password in the Cloud IDE environment, use your Personal Access Token instead. 2. The environment may be recreated at any time, so you may find that you have to perform the **Initialize Development Environment** step each time the environment is created. 3. Create a repository from the GitHub template provided for this lab in the next step.

**Notes**: 
- The prompts used in this lab are for reference only. You can create your prompts and generate responses using generative AI. You might receive different responses, although you've used the same prompt from this lab.

- If needed, please review the [Hands-on-Lab: Get familiar with GenAI Classroom](https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/IBMSkillsNetwork-AI0274EN-SkillsNetwork/labs/Module1/Get_familiar_with_GenAI_Classroom.md.html) for reference.**

::page{title="Exercise 1: Verifying the environment and command-line tools"}

Step 1: Open a terminal window by using the menu in the editor: `Terminal > New Terminal`. **Note: If the terminal is already opened, please skip this step.**

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/IBMSkillsNetwork-CC0200EN-Coursera/images/env&cmdlinetools_1.png" alt="Open new terminal" width="980" height="640" />  

Step 2: Terminal will be shown.

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/wcgzCXLXlUkI5lp0pGOqZw/1-terminal.png" width="1026" height="212" />

::page{title="Exercise 2: Creating an application"}

Step 1: Open a terminal window by using the menu in the editor: **Terminal > New Terminal**.

![Terminal window shows terminal menu with New Terminal highlighted](https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/IBMSkillsNetwork-CC0200EN-Coursera/images/new_terminal.png "new terminal")

Step 2: If you are not currently in the project folder, copy and paste the following code to change to your project folder.

```bash
cd /home/project

```

Step 3: Run the following command to clone the Git repository that contains the starter code needed for this project if the Git repository doesn't already exist.

```bash
git clone https://github.com/ibm-developer-skills-network/efclk-Create-a-Chatbot-using-OpenAI-and-Javascript openaijslab

```

Step 4: Change to the directory to start working on the lab.

```bash
cd openaijslab

```

Step 5: List the contents of this directory to see the artifacts for this lab.

```bash
ls

```

::page{title="Exercise 3: Installing tools"}

Step 1: Open a terminal window by using the menu in the editor: **Terminal > New Terminal**.

![Terminal window shows terminal menu with New Terminal highlighted](https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/IBMSkillsNetwork-CC0200EN-Coursera/images/new_terminal.png "new terminal")

Step 2: If you are not currently in the project folder, copy and paste the following code to change to your project folder.

```bash
cd /home/project/openaijslab

```

Step 3: Initialize a node.js project

```bash
npm init -y

```

Step 4: Install express and openai dependencies by executing the following command.

```bash
npm install express openai

```

::page{title="Exercise 3.1: Understanding the project and frontend"}

#### index.html

&nbsp;

::openFile{path="/home/project/openaijslab/public/index.html"}

-   Displays the main webpage file that users see when they visit your chatbot
    
-   Contains the structure of the chat interface: header with logo, chat window, and input box
    
-   Links to your CSS file (for styling) and JavaScript file (for functionality)
    
-   When users click the "Send" button, it triggers the sendMessage() function from main.js
    

#### style.css

&nbsp;

::openFile{path="/home/project/openaijslab/public/style.css"}

-   Contains all the visual styling for your chatbot interface
    
-   Creates the blue gradient header, message bubbles, and input box
    
-   Makes the chat window scrollable and sets its size (80% of screen height)
    
-   Defines how the send button looks and changes color when you hover over it
    

::page{title="Exercise 3.2: Understanding the server and functionality of chatbot"}

#### server.js

&nbsp;

::openFile{path="/home/project/openaijslab/server.js"}

-   This is your backend server built with Express (a Node.js framework)
    
-   It receives messages from users through the /getChatbotResponse endpoint
    
-   Passes those messages to the OpenAI API and sends the response back to the user's browser
    
-   Runs on port 3000 and serves your chat interface to visitors
    

#### main.js

&nbsp;

::openFile{path="/home/project/openaijslab/public/main.js"}

-   This is the frontend JavaScript that runs in the user's browser
-   Handles what happens when users type and send messages
-   Displays both user messages and chatbot responses in the chat window
-   Communicates with your server to get chatbot responses
    

::page{title="Exercise 3.3: Understanding the OpenAI API module"}

#### openai.js

&nbsp;

::openFile{path="/home/project/openaijslab/openai.js"}

-   This file creates a connection to OpenAI's chatbot service.
    
-   The file sends user messages to OpenAI and gets responses back.
    
-  The file includes error handling in case the API doesn't respond properly
    
-   The file also acts as a "bridge" between your app and the OpenAI servers
    

::page{title="Exercise 4: Running the application"}

#### Follow the steps below to run the application

Step 1: Run your Express server by executing the command below in the Terminal

```bash
cd /home/project/openaijslab
node server.js

```

Step 2: Click the **Skills Network** icon on the left panel. It opens the **Skills Network Toolbox** drop-down list.

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/bCNYqCzC5Z5dgduZN21MRg/2-launchliveserver.png" width="271" height="525" />

Step 3: Next, click **Launch Application**. Step 4: In the **Application Port** field, enter 3000. Then, click **Your Application** to launch the server.

<img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/4i8xAn_5zrnlzbGUQzc9MA/portno.png" width="854" height="439" />

Step 5: The resulting screen should display a chat window as shown below: <img src="https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/ixyZwm9hm5JkfjM4R_D3Gw/chat1.png" width="685" height="484" />

::page{title="Step 5: Testing the Application"}

#### Follow these steps to test the application

Prompt the following software development-related questions one at a time to the chatbot by entering them in the **Ask me anything** text box.

Click **Send** to receive a response from the chatbot.
To compare your results, expand the following **Sample output** examples. Your chatbot’s response might differ slightly, but it should be accurate and aligned with the same core concepts.

**Sample question 1: What is Agile methodology?**

<details>
<summary>Click to view the sample output</summary>

Agile is an iterative approach to software development where teams deliver work in small, frequent increments.

Key ideas include:

- Development happens in short cycles called sprints  
- Teams regularly gather feedback from stakeholders  
- Requirements can evolve as the project progresses  
- Collaboration and continuous improvement are central practices

Two widely used Agile frameworks are **Scrum**, which organizes work into structured sprints and defined roles, and **Kanban**, which focuses on visualizing workflow and managing work in progress.

</details>

</div></details> |

**Sample question 2: What is the difference between a stack and a queue?**

<details>
<summary>Click to view the sample output</summary>
<div>
A stack and a queue are both data structures, but they remove items in different orders.<br><br>
<strong>Stack (LIFO: Last In, First Out)</strong>
<ul>
  <li>Think: a stack of plates</li>
  <li>Operations: push (add), pop (remove)</li>
  <li>The most recently added item is removed first</li>
</ul>
<strong>Queue (FIFO: First In, First Out)</strong>
<ul>
  <li>Think: a line at a store</li>
  <li>Operations: enqueue (add), dequeue (remove)</li>
  <li>The earliest added item is removed first</li>
</ul>
</div>
</details>
::page{title="Summary"}

Congratulations! You've successfully completed the **Create a Chatbot Using OpenAI and JavaScript** lab. In this lab, you created a basic chatbot with OpenAI and JavaScript that responds to queries related to software development. The project uses the free Skills Network-provided OpenAI APIs, along with Node.js and the Express.js framework.

## Author(s)

-   [Ramanujam Srinivasan](https://www.linkedin.com/in/ramanujamrs/)

<!--
### Changelog

| Date       | Version | Changed by     | Change Description       |
|------------|---------|----------------|---------------------------|
| 2025-09-30 | 0.1  | Ramanujam Srinivasan    | Initial version created |
| 2026-02-24 | 0.2 | P. Kravitz | Added the change log. Edits lines 46 - 52. Images appear clear. Removed backslash and possessive in exercise 3.3 as the backslash is displaying in the published format. Question about text regarding Generative AI classroom and Cloud IDE. We cannot nest labs within labs and will need to address by moving to another space and determine if we are providing guidance for IDE or for Generative AI classroom. |
| 2026-02-24 | 0.2 | P. Kravitz | Commenting out a reading link that is broken. We will need to add an updated reading. Learner should be able to complete lab within this IDE. Extensive commented notes at lines 56 - 60. |
| 2026-03-03| 0.3 | P. Kravitz | Removed comments. Updated lines 56-59 with lab guidance. |
| 2026-03-03| 0.3 | P. Kravitz | Reverting to this version |
